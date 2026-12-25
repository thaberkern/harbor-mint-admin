# Status and figures

## StatCard

<div class="demo demo--stack vp-raw">
  <HmStatCard label="Revenue" value="$322,300" delta="+23.3%" delta-tone="positive" hint="vs. 2025">
    <HmSparkline :data="[18, 19, 22, 21, 25, 27, 26, 28, 31, 30, 35, 39]" />
  </HmStatCard>
</div>

::: code-group

```tsx [React]
<StatCard label="Revenue" value="$322,300" delta="+23.3%" deltaTone="positive" hint="vs. 2025">
  <Sparkline data={monthly} />
</StatCard>
```

```vue [Vue]
<HmStatCard label="Revenue" value="$322,300" delta="+23.3%" delta-tone="positive" hint="vs. 2025">
  <HmSparkline :data="monthly" />
</HmStatCard>
```

:::

`deltaTone` is separate from the sign, because a falling number can be good news, as with refunds.

## Badge

<div class="demo vp-raw">
  <HmBadge>Draft</HmBadge>
  <HmBadge tone="success">Active</HmBadge>
  <HmBadge tone="info">Invited</HmBadge>
  <HmBadge tone="warning">Pending</HmBadge>
  <HmBadge tone="danger">Suspended</HmBadge>
</div>

::: code-group

```tsx [React]
<Badge tone="success">Active</Badge>
```

```vue [Vue]
<HmBadge tone="success">Active</HmBadge>
```

:::

## Progress

<div class="demo demo--stack vp-raw"><HmProgress label="Storage used in GB" :value="8.7" :max="10" /></div>

::: code-group

```tsx [React]
<Progress label="Storage used in GB" value={8.7} max={10} />
```

```vue [Vue]
<HmProgress label="Storage used in GB" :value="8.7" :max="10" />
```

:::

## Avatar

<div class="demo vp-raw"><HmAvatar name="Mara Lindqvist" /> Mara Lindqvist</div>

Shows initials, or the image given as `src`. It is decorative, so always show the name next to it.
