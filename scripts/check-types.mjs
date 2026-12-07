import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, rename, rm } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import ts from 'typescript';

const root = fileURLToPath(new URL('../', import.meta.url));
const fixture = await mkdtemp(join(root, '.package-check-'));
function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, encoding: 'utf8' });
  if (result.status !== 0) throw new Error(result.stderr || result.stdout || result.error?.message);
  return result.stdout;
}
function check(fileNames, options) {
  const program = ts.createProgram(fileNames, { strict: true, noEmit: true, skipLibCheck: false, target: ts.ScriptTarget.ES2020, ...options });
  const diagnostics = ts.getPreEmitDiagnostics(program);
  if (diagnostics.length) {
    throw new Error(ts.formatDiagnosticsWithColorAndContext(diagnostics, {
      getCurrentDirectory: () => root, getNewLine: () => '\n', getCanonicalFileName: (file) => file,
    }));
  }
  return program;
}

try {
  const packed = JSON.parse(run(process.execPath, [process.env.npm_execpath, 'pack', '--ignore-scripts', '--json', '--cache', join(root, '.npm-cache'), '--pack-destination', fixture]));
  run('tar', ['-xf', join(fixture, packed[0].filename), '-C', fixture]);
  await mkdir(join(fixture, 'node_modules'), { recursive: true });
  const installed = join(fixture, 'node_modules', 'nova-react');
  await rename(join(fixture, 'package'), installed);
  await writeFile(join(fixture, 'package.json'), '{"type":"module"}\n');
  const consumer = await readFile(new URL('../tests/types/consumer.tsx', import.meta.url), 'utf8');
  const esmFile = join(fixture, 'consumer.tsx');
  await writeFile(esmFile, consumer);
  const bundler = check([esmFile], { module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, jsx: ts.JsxEmit.ReactJSX });
  check([esmFile], { module: ts.ModuleKind.NodeNext, moduleResolution: ts.ModuleResolutionKind.NodeNext, jsx: ts.JsxEmit.ReactJSX });
  const cjsFile = join(fixture, 'consumer.cts');
  await writeFile(cjsFile, await readFile(new URL('../tests/types/consumer.cts', import.meta.url), 'utf8'));
  check([cjsFile], { module: ts.ModuleKind.NodeNext, moduleResolution: ts.ModuleResolutionKind.NodeNext });

  // Every shipped runtime export must also exist as a value in the declaration.
  const manifest = JSON.parse(await readFile(join(installed, 'package.json'), 'utf8'));
  const checker = bundler.getTypeChecker();
  for (const [subpath, entry] of Object.entries(manifest.exports)) {
    if (typeof entry === 'string') continue;
    const runtime = await import(pathToFileURL(join(installed, entry.import.default)).href);
    const declarationFile = bundler.getSourceFile(join(installed, entry.import.types));
    assert.ok(declarationFile, `Consumer must import ${subpath}`);
    const symbol = checker.getSymbolAtLocation(declarationFile);
    const exports = new Set(checker.getExportsOfModule(symbol).filter((symbol) => {
      const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
      return target.flags & ts.SymbolFlags.Value;
    }).map((symbol) => symbol.name));
    for (const name of Object.keys(runtime)) assert.ok(exports.has(name), `Missing declaration: ${subpath}.${name}`);
  }
  console.log('Packed consumer types passed: Bundler ESM, NodeNext ESM, NodeNext CommonJS, negative cases and runtime export coverage.');
} finally {
  // Remove only the temporary directory created by this invocation.
  assert.ok(resolve(fixture).startsWith(resolve(root) + sep + '.package-check-'));
  await rm(fixture, { recursive: true, force: true });
}
