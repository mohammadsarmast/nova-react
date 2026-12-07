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
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(result.stderr || result.stdout || `${command} exited with status ${result.status}`);
  }
  return result.stdout;
}

function checkTypes(fileNames, options) {
  const program = ts.createProgram(fileNames, {
    strict: true,
    noEmit: true,
    skipLibCheck: false,
    target: ts.ScriptTarget.ES2020,
    ...options,
  });
  const diagnostics = ts.getPreEmitDiagnostics(program);
  if (diagnostics.length) {
    throw new Error(ts.formatDiagnosticsWithColorAndContext(diagnostics, {
      getCurrentDirectory: () => root,
      getNewLine: () => '\n',
      getCanonicalFileName: (file) => file,
    }));
  }
  return program;
}

async function copyConsumer(fileName) {
  const source = new URL(`../tests/types/${fileName}`, import.meta.url);
  const destination = join(fixture, fileName);
  await writeFile(destination, await readFile(source));
  return destination;
}

async function checkExportDeclarations(installed, program) {
  const manifest = JSON.parse(await readFile(join(installed, 'package.json'), 'utf8'));
  const checker = program.getTypeChecker();

  for (const [subpath, entry] of Object.entries(manifest.exports)) {
    if (typeof entry === 'string') continue;
    const runtime = await import(pathToFileURL(join(installed, entry.import.default)).href);
    const declarationFile = program.getSourceFile(join(installed, entry.import.types));
    assert.ok(declarationFile, `Consumer must import ${subpath}`);
    const symbol = checker.getSymbolAtLocation(declarationFile);
    const declaredValues = checker.getExportsOfModule(symbol).filter((symbol) => {
      const target = symbol.flags & ts.SymbolFlags.Alias
        ? checker.getAliasedSymbol(symbol)
        : symbol;
      return target.flags & ts.SymbolFlags.Value;
    });
    const declaredNames = new Set(declaredValues.map((symbol) => symbol.name));
    for (const name of Object.keys(runtime)) {
      assert.ok(declaredNames.has(name), `Missing declaration: ${subpath}.${name}`);
    }
  }
}

try {
  const packed = JSON.parse(run(process.execPath, [
    process.env.npm_execpath, 'pack', '--ignore-scripts', '--json',
    '--cache', join(root, '.npm-cache'), '--pack-destination', fixture,
  ]));
  run('tar', ['-xf', join(fixture, packed[0].filename), '-C', fixture]);
  await mkdir(join(fixture, 'node_modules'), { recursive: true });
  const installed = join(fixture, 'node_modules', 'nova-react');
  await rename(join(fixture, 'package'), installed);
  await writeFile(join(fixture, 'package.json'), '{"type":"module"}\n');

  const esmFile = await copyConsumer('consumer.tsx');
  const cjsFile = await copyConsumer('consumer.cts');
  const bundler = checkTypes([esmFile], {
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
  });
  checkTypes([esmFile], {
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    jsx: ts.JsxEmit.ReactJSX,
  });
  checkTypes([cjsFile], {
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
  });
  await checkExportDeclarations(installed, bundler);
  console.log('Packed consumer types passed: Bundler ESM, NodeNext ESM, NodeNext CommonJS, negative cases and runtime export coverage.');
} finally {
  // Remove only the temporary directory created by this invocation.
  assert.ok(resolve(fixture).startsWith(resolve(root) + sep + '.package-check-'));
  await rm(fixture, { recursive: true, force: true });
}
