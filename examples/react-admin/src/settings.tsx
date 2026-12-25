import {
  Alert, Button, Card, Checkbox, Field, Input, PageHeader, Progress, Select, Switch, Tabs, Textarea, ThemeToggle, toast,
} from "@harbor-mint/react";
import { useState } from "react";

function General() {
  return (
    <div className="grid max-w-2xl gap-5">
      <Card title="Workspace">
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            toast({ title: "Workspace saved", tone: "success" });
          }}
        >
          <Field label="Name" required>
            <Input defaultValue="Harbor Goods" />
          </Field>
          <Field label="Description" hint="Shown on invoices.">
            <Textarea defaultValue="Equipment for people who like the sea." />
          </Field>
          <Field label="Time zone">
            <Select defaultValue="Europe/Berlin">
              <option>Europe/Berlin</option>
              <option>Europe/London</option>
              <option>America/New_York</option>
            </Select>
          </Field>
          <Checkbox label="Show prices including tax" defaultChecked />
          <div>
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </Card>
      <Card title="Appearance" description="Applies to this browser" actions={<ThemeToggle />} />
    </div>
  );
}

function Notifications() {
  return (
    <Card title="Email" description="Changes apply immediately" className="max-w-2xl">
      <div className="grid gap-4">
        <Switch label="New orders" hint="One message per order" />
        <Switch label="Weekly summary" hint="Every Monday morning" defaultChecked />
        <Switch label="Security alerts" hint="Always on for administrators" defaultChecked disabled />
      </div>
    </Card>
  );
}

function Plan() {
  return (
    <div className="grid max-w-2xl gap-5">
      <Alert tone="warning" title="Storage is almost full">
        Uploads stop at 10 GB. Remove old files or change the plan.
      </Alert>
      <Card title="Usage" description="8.7 GB of 10 GB used">
        <Progress label="Storage used in GB" value={8.7} max={10} />
      </Card>
    </div>
  );
}

export function SettingsPage() {
  const [tab, setTab] = useState("general");
  return (
    <>
      <PageHeader title="Settings" />
      <Tabs
        label="Settings sections"
        value={tab}
        onChange={setTab}
        items={[
          { value: "general", label: "General", content: <General /> },
          { value: "notifications", label: "Notifications", content: <Notifications /> },
          { value: "plan", label: "Plan", content: <Plan /> },
        ]}
      />
    </>
  );
}
