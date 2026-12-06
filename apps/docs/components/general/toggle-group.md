<script setup lang="ts">
import { ToggleGroup } from "@alexander499/ui";
</script>

# Toggle Group

<Demo>
  <ToggleGroup :options="'abcdefghijklmnopqrstuvwxyz'.split('')"/>
</Demo>

<Demo>
  <ToggleGroup :options="'12345'.split('')" disabled/>
</Demo>

## API Reference

### Props

| Prop         | Type                   | Default    |
| ------------ | ---------------------- | ---------- |
| `modelValue` | `string[]`             | -          |
| `options`    | `string[]`             | -          |
| `appearance` | `"text" \| "bordered"` | `bordered` |
| `size`       | `"small" \| "medium"`  | `medium`   |
| `disabled`   | `boolean`              | -          |