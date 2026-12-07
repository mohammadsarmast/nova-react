import { afterEach, describe, expect, it, vi } from 'vitest';
import { createCsv, exportDataAsCsv } from '../utils/exportCsv.js';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

const columns = [{ field: 'name', header: 'Name' }, { field: 'amount', header: 'Amount' }];

describe('CSV export', () => {
  it('escapes commas, quotes and carriage returns and preserves Unicode', () => {
    expect(createCsv({ columns, data: [{ name: 'سلام,"test"\rnext', amount: -42 }] }))
      .toBe('Name,Amount\r\n"سلام,""test""\rnext",-42');
  });

  it.each(['=1+1', '+cmd', '-cmd', '@SUM(A1)', '  =1', '\tformula', '\rformula'])('neutralizes spreadsheet formulas: %j', (name) => {
    const csv = createCsv({ columns: [{ field: 'name' }], data: [{ name }] });
    expect(csv).toContain(`'${name}`);
  });

  it('respects nested fields, custom exporters and excluded columns', () => {
    expect(createCsv({
      columns: [{ field: 'user.name' }, { header: 'Double', exportValue: (row) => row.n * 2 }, { field: 'secret', exportable: false }],
      data: [{ user: { name: 'Ali' }, n: 3, secret: 'private' }],
    })).toBe('user.name,Double\r\nAli,6');
  });

  it('downloads Unicode CSV and releases resources after the click', () => {
    vi.useFakeTimers();
    const createObjectURL = vi.fn(() => 'blob:csv');
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL });
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    exportDataAsCsv({ columns, data: [] });
    expect(createObjectURL.mock.calls[0][0]).toBeInstanceOf(Blob);
    expect(click).toHaveBeenCalledOnce();
    expect(document.querySelector('a[download]')).toBeNull();
    expect(revokeObjectURL).not.toHaveBeenCalled();
    vi.runAllTimers();
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:csv');
  });
});
