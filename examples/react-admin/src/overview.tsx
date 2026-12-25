import {
  Badge, BarChart, Card, DataTable, LineChart, PageHeader, SegmentedControl, Sparkline, StatCard, type Column,
} from "@harbor-mint/react";
import { useState } from "react";
import { formatAxisMoney, formatMoney, overview, ranges, recentOrders, statusTone, type Order, type Range } from "../../shared/data";

const orderColumns: Column<Order>[] = [
  { key: "id", header: "Order" },
  { key: "customer", header: "Customer", sortable: true },
  { key: "status", header: "Status", render: (order) => <Badge tone={statusTone[order.status]}>{order.status}</Badge> },
  { key: "total", header: "Total", align: "end", sortable: true, render: (order) => formatMoney(order.total) },
];

export function Overview() {
  const [range, setRange] = useState<Range>("12m");
  const data = overview(range);
  return (
    <>
      <PageHeader
        title="Overview"
        subtitle="Sales across all channels in 2026"
        actions={<SegmentedControl label="Time range" options={ranges} value={range} onChange={setRange} />}
      />
      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Revenue" value={data.totals.revenue} delta={data.totals.revenueChange} deltaTone="positive" hint="vs. 2025">
            <Sparkline data={data.revenue} />
          </StatCard>
          <StatCard label="Orders" value={data.totals.orders} hint="Online and in store">
            <Sparkline data={data.orders} />
          </StatCard>
          <StatCard label="Average order" value={data.totals.average} hint="Revenue per order" />
          <StatCard label="Refund rate" value={data.totals.refundRate} hint="Share of all orders" />
        </div>
        <div className="grid gap-5 xl:grid-cols-2">
          <Card title="Revenue" description="Per month, compared with the previous year">
            <LineChart
              area
              label="Revenue per month in 2026 and 2025"
              labels={data.labels}
              series={[{ name: "2026", data: data.revenue }, { name: "2025", data: data.previous }]}
              formatValue={formatAxisMoney}
            />
          </Card>
          <Card title="Orders by channel" description="Per month">
            <BarChart
              label="Orders per month by channel"
              labels={data.labels}
              series={[{ name: "Online", data: data.online }, { name: "In store", data: data.store }]}
            />
          </Card>
        </div>
        <section>
          <h2 className="mb-3 font-semibold">Recent orders</h2>
          <DataTable label="Recent orders" columns={orderColumns} rows={recentOrders} rowKey={(order) => order.id} />
        </section>
      </div>
    </>
  );
}
