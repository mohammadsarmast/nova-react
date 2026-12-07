# NovaReact

## Runtime and development

React and React DOM 18 or newer are required. Install `chart.js` 4 or newer
when using `nova-react/chart`; the other components do not require Chart.js.
The development and CI toolchain uses Node.js 24.

```bash
npm ci
npm run demo
npm run check
```

`npm run check` runs the tests, builds the library and all demos, and verifies
every ESM/CommonJS entry point and exported stylesheet. Publishing runs this
same check automatically. See the [development guide](./docs/README.md#development)
for the available checks and contribution guidelines.

## TypeScript

All eight component entry points include declarations for ESM and CommonJS.
Options, table rows, selection modes and component refs retain their types:

```tsx
import { createRef } from 'react';
import { AutoComplete } from 'nova-react/autocomplete';
import { DataTable, Column, type DataTableHandle } from 'nova-react/datatable';

interface Country { code: string; name: string }
const countries: Country[] = [{ code: 'IR', name: 'Iran' }];
const table = createRef<DataTableHandle<Country>>();

const example = <>
  <AutoComplete
    options={countries}
    field="name"
    multiple
    onChange={({ value }) => console.log(value.map(country => country.code))}
  />
  <DataTable ref={table} value={countries} dataKey="code">
    <Column<Country> field="name" body={country => country.name} />
  </DataTable>
</>;
```

Use an explicit row type on `Column<Row>` for typed templates: JSX children do
not inherit the parent's generic parameter. For CascadeSelect with `optionValue`,
use `CascadeSelect<Option, Value>` to describe the selected field's value type.
Install React's type declarations in TypeScript consumer projects. Chart types
use the declarations provided by Chart.js.

`npm run test:types` packs the actual npm artifact and checks positive and negative
consumer examples under Bundler ESM, NodeNext ESM and NodeNext CommonJS. It also
checks that every runtime export has a corresponding declaration. After changing
theme keys or aliases, run `npm run types:sync` to update their declarations.

A modular React UI component library — import only what you need.

```bash
npm install nova-react
```

## Live Demos

Try each component online on GitHub Pages:

| Component | Live Demo |
|-----------|-----------|
| **AutoComplete** | [Open Demo](https://mohammadsarmast.github.io/nova-react/autocomplete.html) |
| **CascadeSelect** | [Open Demo](https://mohammadsarmast.github.io/nova-react/cascadeselect.html) |
| **Toast** | [Open Demo](https://mohammadsarmast.github.io/nova-react/toast.html) |
| **Button** | [Open Demo](https://mohammadsarmast.github.io/nova-react/button.html) |
| **Calendar** | [Open Demo](https://mohammadsarmast.github.io/nova-react/calendar.html) |
| **Chart** | [Open Demo](https://mohammadsarmast.github.io/nova-react/chart.html) |
| **DataTable** | [Open Demo](https://mohammadsarmast.github.io/nova-react/datatable.html) |
| **Workspace** | [Open Demo](https://mohammadsarmast.github.io/nova-react/workspace.html) |

[All demos →](https://mohammadsarmast.github.io/nova-react/)

## Components

| Component | Import | Documentation |
|-----------|--------|---------------|
| **AutoComplete** | `nova-react/autocomplete` | [📖 Docs](./docs/autocomplete.md) |
| **CascadeSelect** | `nova-react/cascadeselect` | [📖 Docs](#cascadeselect) |
| **Toast** | `nova-react/toast` | [📖 Docs](#toast) |
| **Button** | `nova-react/button` | [📖 Docs](./docs/button.md) |
| **Calendar** | `nova-react/calendar` | [📖 Docs](#calendar) |
| **Chart** | `nova-react/chart` | [📖 Docs](./docs/chart.md) |
| **DataTable** | `nova-react/datatable` | [📖 Docs](./docs/datatable.md) |
| **Workspace** | `nova-react/workspace` | [📖 Docs](#workspace) |

## AutoComplete

```jsx
import { useState } from 'react';
import { AutoComplete } from 'nova-react/autocomplete';
import 'nova-react/autocomplete/styles.css';

function App() {
  const [value, setValue] = useState('');

  return (
    <AutoComplete
      value={value}
      options={['Germany', 'Iran', 'France']}
      onChange={(e) => setValue(e.value)}
      placeholder="Search..."
    />
  );
}
```

[📖 Full documentation with all props & examples](./docs/autocomplete.md) · [🎮 Live Demo](https://mohammadsarmast.github.io/nova-react/autocomplete.html)

---

## All Usage Modes

### 1. Basic — static options with filter & highlight

```jsx
<AutoComplete
  options={countries}
  value={value}
  onChange={(e) => setValue(e.value)}
  placeholder="Search country..."
  showClear
  highlightMatches
/>
```

---

### 2. Dropdown Button

```jsx
<AutoComplete dropdown options={countries} value={value} onChange={(e) => setValue(e.value)} />
```

---

### 3. Objects with Custom Template

```jsx
<AutoComplete
  field="name"
  options={countryObjects}
  itemTemplate={(c) => (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span>{c.name}</span>
      <span>{c.code} · {c.continent}</span>
    </div>
  )}
  value={value}
  onChange={(e) => setValue(e.value)}
/>
```

---

### 4. Multiple Selection

```jsx
<AutoComplete multiple options={tags} value={value} onChange={(e) => setValue(e.value)} selectionLimit={5} />
```

---

### 5. Grouped Options

```jsx
<AutoComplete
  options={groupedCities}
  optionGroupLabel="label"
  optionGroupChildren="items"
  value={value}
  onChange={(e) => setValue(e.value)}
/>
```

---

### 6. Force Selection

```jsx
<AutoComplete forceSelection options={countries} value={value} onChange={(e) => setValue(e.value)} />
```

---

### 7. Float Label

```jsx
<AutoComplete floatLabel label="Search country" options={countries} value={value} onChange={(e) => setValue(e.value)} />
```

---

### 8. Allow Custom Value

```jsx
<AutoComplete allowCustomValue options={tags} value={value} onChange={(e) => setValue(e.value)} />
```

---

### 9. Virtual Scroll (5000+ items)

```jsx
<AutoComplete
  dropdown
  options={bigList}
  virtualScrollerOptions={{ itemSize: 38 }}
  value={value}
  onChange={(e) => setValue(e.value)}
/>
```

---

### 10. Async Search (API)

```jsx
<AutoComplete
  suggestions={suggestions}
  completeMethod={search}
  value={value}
  onChange={(e) => setValue(e.value)}
  loading={loading}
  minLength={2}
  delay={300}
/>
```

---

### 11. Invalid / Error State

```jsx
<AutoComplete
  label="Required Field"
  options={countries}
  value={value}
  onChange={(e) => setValue(e.value)}
  invalid={!value}
  errorMessage="This field is required"
/>
```

---

### 12. Sizes (sm / md / lg)

```jsx
<AutoComplete size="sm" options={countries} placeholder="Small" />
<AutoComplete size="md" options={countries} placeholder="Medium" />
<AutoComplete size="lg" options={countries} placeholder="Large" />
```

---

### 13. Disabled

```jsx
<AutoComplete disabled options={countries} placeholder="Disabled" />
```

### 14. RTL · 15. Portal · 16. Match Mode · 17. Disabled Options · 18. Creatable

```jsx
<AutoComplete rtl options={['ایران', 'آلمان']} placeholder="جستجو..." />
<AutoComplete appendTo="body" dropdown options={countries} />
<AutoComplete matchMode="startsWith" options={countries} />
<AutoComplete options={[{ name: 'Iran' }, { name: 'Germany', disabled: true }]} field="name" />
<AutoComplete allowCustomValue options={tags} placeholder="Type a new tag..." />
```

---

## CascadeSelect

A [PrimeReact-inspired](https://v9.primereact.org/cascadeselect/) cascade picker for selecting a value from a nested option hierarchy (e.g. Country → State → City).

```jsx
import { useState } from 'react';
import { CascadeSelect } from 'nova-react/cascadeselect';
import 'nova-react/cascadeselect/styles.css';

const countries = [
  {
    name: 'USA',
    states: [
      {
        name: 'California',
        cities: [
          { cname: 'Los Angeles', code: 'LA' },
          { cname: 'San Francisco', code: 'SF' },
        ],
      },
    ],
  },
];

function App() {
  const [city, setCity] = useState(null);

  return (
    <CascadeSelect
      value={city}
      onChange={(e) => setCity(e.value)}
      options={countries}
      optionLabel="cname"
      optionGroupLabel="name"
      optionGroupChildren={['states', 'cities']}
      optionValue="code"
      placeholder="Select a City"
    />
  );
}
```

### Nested options

Use `optionGroupChildren` to define the hierarchy. Order matters — it must match your data structure:

```jsx
<CascadeSelect
  options={countries}
  optionLabel="cname"           // label for leaf options
  optionGroupLabel="name"       // label for group headers
  optionGroupChildren={['states', 'cities']}
  optionValue="code"
/>
```

### Templates, float label & validation

```jsx
<CascadeSelect itemTemplate={(option, { group }) => group ? `🌍 ${option.name}` : `📍 ${option.cname}`} />
<CascadeSelect floatLabel label="City" />
<CascadeSelect invalid />
<CascadeSelect disabled />
```

### Dark mode & custom colors

```jsx
<CascadeSelect theme="dark" />
<CascadeSelect theme="dark" colors={{ primary: '#ec4899', hover: '#fdf2f8' }} />
```

### Persian / RTL locale

```jsx
<CascadeSelect locale="fa" options={persianCountries} />
<CascadeSelect locale="fa" floatLabel label="شهر" />
```

`locale="fa"` (or `locale="ar"`) automatically enables RTL and localized placeholder text.

### Responsive

Use `breakpoint` (default `767px`) so nested panels stack vertically on small screens, matching [PrimeReact CascadeSelect](https://v9.primereact.org/cascadeselect/):

```jsx
<CascadeSelect breakpoint="767px" scrollHeight="300px" style={{ width: '100%' }} />
```

All components inherit the parent `font-family`. Theme tokens can be resolved with `resolveCascadeSelectThemeColors` and `cascadeSelectColorsToCssVars`.

---

## Toast

A [PrimeReact-inspired](https://v9.primereact.org/toast/) overlay notification component. Messages are displayed imperatively via a component ref.

```jsx
import { useRef } from 'react';
import { Toast } from 'nova-react/toast';
import 'nova-react/toast/styles.css';

function App() {
  const toast = useRef(null);

  const notify = () => {
    toast.current?.show({
      severity: 'success',
      summary: 'Success',
      detail: 'Message sent successfully.',
    });
  };

  return (
    <>
      <button type="button" onClick={notify}>Show</button>
      <Toast ref={toast} position="top-right" />
    </>
  );
}
```

### Severity, multiple & sticky

```jsx
toast.current.show({ severity: 'error', summary: 'Error', detail: 'Failed to save.' });
toast.current.show([
  { severity: 'info', summary: 'First' },
  { severity: 'warn', summary: 'Second' },
]);
toast.current.show({ summary: 'Sticky', sticky: true });
toast.current.clear();
```

### Position & template

```jsx
<Toast ref={toastTL} position="top-left" />
<Toast ref={toastBR} position="bottom-right" theme="dark" />

toastBC.current.show({
  content: ({ onClose }) => (
    <div>
      <strong>Confirm action</strong>
      <button type="button" onClick={onClose}>OK</button>
    </div>
  ),
  sticky: true,
});
```

Positions: `top-left`, `top-center`, `top-right`, `center`, `bottom-left`, `bottom-center`, `bottom-right`. Default `life` is `3000ms`.

### Persian / RTL locale

```jsx
<Toast ref={toast} locale="fa" position="top-center" />

toast.current.show({
  severity: 'success',
  summary: 'موفقیت',
  detail: 'عملیات با موفقیت انجام شد.',
});
```

`locale="fa"` enables RTL layout and Persian close button label (`بستن`).

---

## Button

```jsx
import { Button, ButtonGroup, ToggleButton, SplitButton } from 'nova-react/button';
import 'nova-react/button/styles.css';

<Button label="Submit" />
<Button label="Get Started" variant="gradient" raised />
<Button label="Help" tooltip="More info" color="#8b5cf6" />
```

[📖 Full Button documentation](./docs/button.md) · [🎮 Live Demo](https://mohammadsarmast.github.io/nova-react/button.html)

### Basic & Severity

```jsx
<Button label="Submit" />
<Button label="Success" severity="success" />
<Button label="Danger" severity="danger" variant="outlined" />
```

### Gradient & Loading

```jsx
<Button label="Get Started" variant="gradient" raised />
<Button label="Save" loading loadingText="Saving..." />
```

### Badges & Button Group

```jsx
<Button label="Emails" badge="8" />
<ButtonGroup attached>
  <Button label="Save" />
  <Button label="Delete" severity="danger" />
  <Button label="Cancel" severity="secondary" variant="outlined" />
</ButtonGroup>
```

### Toggle, Split, Tooltip, Color & RTL

```jsx
<ToggleButton label="Bold" variant="outlined" pressed={bold} onChange={(e) => setBold(e.pressed)} />

<SplitButton label="Save" model={[{ label: 'Delete', severity: 'danger', command: () => {} }]} />

<Button label="Help" tooltip="More info" tooltipPosition="top" />
<Button label="Brand" color="#8b5cf6" />
<Button label="ثبت" rtl icon={<CheckIcon />} />
```

---

## Chart

```bash
npm install chart.js
```

```jsx
import { Chart } from 'nova-react/chart';
import 'nova-react/chart/styles.css';

<Chart
  type="bar"
  data={{
    labels: ['Jan', 'Feb', 'Mar'],
    datasets: [{ label: 'Sales', data: [12, 19, 14] }],
  }}
  title="Sales Overview"
  showToolbar
  height={320}
/>
```

[📖 Full Chart documentation](./docs/chart.md) · [🎮 Live Demo](https://mohammadsarmast.github.io/nova-react/chart.html)

### Themes, Palettes & Sparkline

```jsx
<Chart type="line" data={data} preset="glass" palette="pastel" title="Users" />
<Chart type="bar" data={data} theme="dark" showToolbar />
<Chart type="line" data={data} sparkline height={56} />
<Chart type="line" data={data} colors={['#14b8a6', '#f97316', '#a855f7']} />
```

### Combo, Radar & RTL

```jsx
<Chart type="radar" data={data} palette="sunset" />
<Chart type="bar" data={comboData} options={{ scales: { y: {}, y1: { position: 'right' } } }} />
<Chart type="bar" data={data} rtl title="نمودار فروش" />
```

---

## DataTable

Full-featured table with **client-side** and **server-side (lazy)** data flows.

```jsx
import { DataTable, Column } from 'nova-react/datatable';
import 'nova-react/datatable/styles.css';

<DataTable value={products} dataKey="id">
  <Column field="code" header="Code" />
  <Column field="name" header="Name" />
  <Column field="category" header="Category" />
</DataTable>
```

[📖 Full DataTable documentation](./docs/datatable.md) · [🎮 Live Demo](https://mohammadsarmast.github.io/nova-react/datatable.html)

### Pagination, Sorting & Search

```jsx
<DataTable value={products} paginator rows={10} rowsPerPageOptions={[5, 10, 25]}>
  <Column field="name" header="Name" sortable />
</DataTable>

<DataTable
  value={products}
  filters={filters}
  onFilter={(e) => setFilters(e.filters)}
  globalFilterFields={['name', 'category', 'code']}
>
  <Column field="name" header="Name" filter filterPlaceholder="Name" />
</DataTable>
```

### Server-side (lazy)

```jsx
<DataTable
  value={rows}
  lazy
  paginator
  rows={rows}
  totalRecords={totalRecords}
  loading={loading}
  onPage={(e) => fetchFromApi(e)}
  onSort={(e) => fetchFromApi(e)}
  onGlobalFilter={(e) => fetchFromApi(e)}
>
  <Column field="name" header="Name" sortable />
</DataTable>
```

---

## Workspace

A desktop-like surface with marquee selection, multi-select, and optional drag. Place items in any layout — absolute `x`/`y` (free), flex, CSS grid, or your own wrapper.

```jsx
import { Workspace, WorkspaceItem, WorkspacePanel } from 'nova-react/workspace';
import 'nova-react/workspace/styles.css';

function App() {
  const [selection, setSelection] = useState([]);

  return (
    <Workspace
      selection={selection}
      onSelectionChange={(e) => setSelection(e.value)}
      height={460}
    >
      <WorkspaceItem id="docs" layout="free" x={36} y={42} width={112} height={96} data={{ label: 'Documents' }}>
        📁 Documents
      </WorkspaceItem>
    </Workspace>
  );
}
```

[🎮 Live Demo](https://mohammadsarmast.github.io/nova-react/workspace.html)

### Selection behavior

- Click + drag on empty space to draw a **marquee** and select multiple items.
- Hold **Shift** and click to add an unselected item to the selection.
- Hold **Alt** and click a selected item to remove it from the selection.
- `onSelectionChange` returns both `value` (ids) and `selectedItems` (full item data + layout).

### Layouts, drag lock & panel

```jsx
{/* Free layout — draggable via x/y */}
<WorkspaceItem id="a" layout="free" x={20} y={20} data={{ label: 'A' }}>A</WorkspaceItem>

{/* Flow layout — inside your own flex/grid wrapper (not draggable) */}
<div style={{ display: 'flex', gap: 16 }}>
  <WorkspaceItem id="b" layout="flow" data={{ label: 'B' }}>B</WorkspaceItem>
</div>

{/* Drag is locked by default; show the lock toggle only when you allow re-arranging */}
<Workspace showLayoutLockButton height={460}>{/* ...items... */}</Workspace>

{/* Optional window-style panel wrapper */}
<WorkspacePanel open={open} onClose={() => setOpen(false)} title="Workspace" footer="Selected: none">
  <Workspace>{/* ...items... */}</Workspace>
</WorkspacePanel>
```

---

## Calendar

A PrimeReact-inspired date picker supporting **Gregorian**, **Jalali** (Persian / شمسی), and **Hijri** (Islamic / قمری) calendars, with date, time, datetime, month, and year modes.

```jsx
import { useState } from 'react';
import { Calendar } from 'nova-react/calendar';
import 'nova-react/calendar/styles.css';

function App() {
  const [date, setDate] = useState(new Date());

  return (
    <Calendar
      value={date}
      onChange={(e) => setDate(e.value)}
      dateFormat="dd/mm/yyyy"
      showIcon
      showButtonBar
    />
  );
}
```

[🎮 Live Demo](https://mohammadsarmast.github.io/nova-react/calendar.html)

### Calendar systems & locales

```jsx
{/* Gregorian (English) */}
<Calendar value={date} onChange={(e) => setDate(e.value)} calendarSystem="gregorian" locale="en" />

{/* Jalali / Shamsi (Persian, RTL, Persian digits) */}
<Calendar value={date} onChange={(e) => setDate(e.value)} calendarSystem="jalali" locale="fa" rtl />

{/* Hijri / Qamari (Arabic, RTL) */}
<Calendar value={date} onChange={(e) => setDate(e.value)} calendarSystem="hijri" locale="ar" rtl />
```

> `calendarSystem` defaults from `locale` (`fa` → jalali, `ar` → hijri, otherwise gregorian).

### Modes: date · time · datetime · month · year

```jsx
<Calendar value={value} onChange={(e) => setValue(e.value)} mode="datetime" hourFormat="24" showIcon />
<Calendar value={value} onChange={(e) => setValue(e.value)} mode="time" hourFormat="12" showIcon />
<Calendar value={value} onChange={(e) => setValue(e.value)} mode="month" showIcon />
<Calendar value={value} onChange={(e) => setValue(e.value)} mode="year" showIcon />
```

### Range, inline & bounds

```jsx
<Calendar value={range} onChange={(e) => setRange(e.value)} selectionMode="range" showButtonBar readOnlyInput />
<Calendar value={date} onChange={(e) => setDate(e.value)} inline numberOfMonths={2} showWeek />
<Calendar value={date} onChange={(e) => setDate(e.value)} minDate={min} maxDate={max} />
```

**Format tokens:** `d`/`dd` day · `m`/`mm` month (numeric) · `M`/`MM` short/long month name · `yy`/`yyyy` year. Time is appended automatically in `datetime`/`time` modes based on `hourFormat` and `showSeconds`.

---

## Development

```bash
npm install
npm run demo          # run all demos locally (autocomplete, button, calendar, chart, datatable, workspace)
npm run demo:build    # build static demos for GitHub Pages
npm run test          # run unit tests
npm run build         # build library for npm publish
```

## License

[MIT](./LICENSE)
