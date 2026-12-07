import { createRef } from 'react';
import Button, { ToggleButton, SplitButton } from 'nova-react/button';
import AutoComplete from 'nova-react/autocomplete';
import Calendar, { fromCalendarParts, getLocaleConfig } from 'nova-react/calendar';
import CascadeSelect from 'nova-react/cascadeselect';
import Chart, { type ChartHandle } from 'nova-react/chart';
import DataTable, { Column, Paginator, type DataTableHandle, processTableData } from 'nova-react/datatable';
import Toast, { type ToastHandle } from 'nova-react/toast';
import Workspace, { WorkspaceItem, WorkspacePanel } from 'nova-react/workspace';

interface Country { code: string; name: string }
const countries: Country[] = [{ code: 'IR', name: 'Iran' }];
const input = createRef<HTMLInputElement>();
<AutoComplete options={countries} field="name" inputRef={input} onChange={(event) => {
  const country: Country | null = event.value;
  country?.code.toUpperCase();
}} completeMethod={async ({ query, signal }) => {
  signal.throwIfAborted();
  return countries.filter((country) => country.name.includes(query));
}} />;
<AutoComplete multiple options={countries} onChange={({ value }) => {
  const selected: Country[] = value;
  selected.map((country) => country.code);
}} />;
<AutoComplete options={countries} allowCustomValue onChange={({ value }) => {
  const custom: Country | string | null = value;
  void custom;
}} />;
// @ts-expect-error field must belong to the option object.
<AutoComplete<Country> options={countries} field="missing" />;
// @ts-expect-error multiple selection returns an array.
<AutoComplete<Country, true> multiple options={countries} onChange={({ value }) => { const country: Country = value; }} />;
<Button ref={createRef<HTMLButtonElement>()} variant="outlined" size="xl" label="Save" onClick={(event) => event.currentTarget.focus()} />;
<Button href="https://example.com" ref={createRef<HTMLAnchorElement>()} target="_blank" />;
<ToggleButton onChange={({ pressed }) => { const checked: boolean = pressed; void checked; }} />;
<SplitButton model={[{ label: 'Save', command: ({ item }) => { void item.label; } }]} />;
// @ts-expect-error Anchor refs must match anchor elements.
<Button href="https://example.com" ref={createRef<HTMLButtonElement>()} />;
// @ts-expect-error Invalid variants are rejected.
<Button variant="unknown" />;
<Calendar value={new Date()} onChange={({ value }) => { const date: Date | null = value; void date; }} />;
<Calendar selectionMode="range" value={[new Date()]} onChange={({ value }) => { const dates: Date[] = value; void dates; }} />;
// @ts-expect-error single selection does not accept a date array.
<Calendar value={[new Date()]} />;
const date: Date = fromCalendarParts({ year: 1405, month: 1, day: 1 }, 'jalali');
getLocaleConfig('fa').monthNames.map((name) => name.toUpperCase());
<CascadeSelect<Country, string> options={countries} optionLabel="name" optionValue="code" value="IR" onChange={({ value }) => value.toUpperCase()} />;
const chart = createRef<ChartHandle<'line'>>();
<Chart ref={chart} type="line" data={{ labels: ['Jan'], datasets: [{ data: [4] }] }} onReady={(instance) => instance.update()} />;
// @ts-expect-error Chart.js types reject invalid chart names.
<Chart type="not-a-chart" />;
interface Row { id: number; name: string; price: number }
const rows: Row[] = [{ id: 1, name: 'Book', price: 20 }];
const table = createRef<DataTableHandle<Row>>();
<DataTable ref={table} value={rows} selectionMode="multiple" selection={[]} onSelectionChange={({ value }) => {
  const selected: Row[] = value;
  selected.map((row) => row.price);
}}><Column<Row> field="name" body={(row) => row.name} /><Column<Row> field="price" /></DataTable>;
table.current?.getProcessedRows().map((row) => row.price.toFixed());
processTableData({ value: rows }).rows.map((row) => row.id.toFixed());
<Paginator onRowsChange={({ rows }) => rows.toFixed()} />;
// @ts-expect-error single selection expects a row, not an array.
<DataTable<Row, 'single'> value={rows} selectionMode="single" selection={rows} />;
const toast = createRef<ToastHandle>();
<Toast ref={toast} position="bottom-right" locale="fa" />;
toast.current?.show({ severity: 'success', summary: 'Saved' });
// @ts-expect-error Misspelled severities are rejected.
toast.current?.show({ severity: 'sucess' });
<Workspace<{ path: string }> onSelectionChange={({ selectedItems }) => selectedItems[0]?.data?.path.toUpperCase()}>
  <WorkspaceItem id="file" data={{ path: '/notes' }}>Notes</WorkspaceItem>
</Workspace>;
<WorkspacePanel title="Files" />;
// @ts-expect-error Workspace ids are strings or numbers.
<WorkspaceItem id={{ path: '/notes' }} />;
void date;
