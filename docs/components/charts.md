<script setup>
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const revenue = [
  { name: "2026", data: [18, 19, 22, 21, 25, 27, 26, 28, 31, 30, 35, 39] },
  { name: "2025", data: [15, 16, 18, 19, 19, 21, 23, 22, 25, 26, 27, 30] },
];
const channels = [
  { name: "Online", data: [262, 280, 331, 318] },
  { name: "In store", data: [150, 151, 167, 153] },
];
</script>

# Charts

Small SVG charts without a dependency, for dashboards that need lines and bars. For zooming, live data or thousands of points, use a chart library and take the colors from the `--hm-series-*` tokens.

## LineChart

<div class="demo demo--stack vp-raw">
  <HmCard><HmLineChart area label="Revenue per month in thousand dollars" :labels="months" :series="revenue" :format-value="(v) => `$${v}K`" /></HmCard>
</div>

::: code-group

```tsx [React]
<LineChart
  area
  label="Revenue per month"
  labels={["Jan", "Feb", "Mar"]}
  series={[{ name: "2026", data: [18, 19, 22] }, { name: "2025", data: [15, 16, 18] }]}
  formatValue={(value) => `$${value}K`}
/>
```

```vue [Vue]
<HmLineChart
  area
  label="Revenue per month"
  :labels="['Jan', 'Feb', 'Mar']"
  :series="[{ name: '2026', data: [18, 19, 22] }, { name: '2025', data: [15, 16, 18] }]"
  :format-value="(value) => `$${value}K`"
/>
```

:::

## BarChart

<div class="demo demo--stack vp-raw">
  <HmCard><HmBarChart label="Orders per quarter by channel" :labels="['Q1', 'Q2', 'Q3', 'Q4']" :series="channels" /></HmCard>
</div>

Takes the same props, without `area`.

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | required, describes the chart |
| `labels` | `string[]` | required, one per data point |
| `series` | `{ name, data, color? }[]` | required |
| `area` | `boolean` | `false`, fills below the first line |
| `height` | `number` | `260` |
| `formatValue` | `(value: number) => string` | English number format |
| `tableLabel` | `string` | `"Show data as table"` |

The value axis always includes zero. There are three series colors. A fourth series needs its own `color`; usually a second chart or an "Other" group reads better.

## Sparkline

Trend without axes, for use next to a number. See [StatCard](./data-display#statcard).
