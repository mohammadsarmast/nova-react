import Buttons = require('nova-react/button');
import Autocompletes = require('nova-react/autocomplete');
import Calendars = require('nova-react/calendar');
import Cascades = require('nova-react/cascadeselect');
import Charts = require('nova-react/chart');
import Tables = require('nova-react/datatable');
import Toasts = require('nova-react/toast');
import Workspaces = require('nova-react/workspace');
const { Button } = Buttons;
const { AutoComplete } = Autocompletes;
const { Calendar } = Calendars;
const { CascadeSelect } = Cascades;
const { Chart } = Charts;
const { DataTable } = Tables;
const { Toast } = Toasts;
const { Workspace } = Workspaces;

Button({ label: 'Save' });
AutoComplete({ options: ['Iran'] });
Calendar({ value: new Date() });
CascadeSelect({ options: ['Iran'] });
Chart({ type: 'line', data: { datasets: [{ data: [1, 2] }] } });
DataTable({ value: [{ id: 1 }] });
Toast satisfies import('react').ComponentType<import('nova-react/toast').ToastProps>;
Workspace({ selection: ['file'] });
// @ts-expect-error Invalid public variant must fail in CommonJS too.
Button({ variant: 'invalid' });
