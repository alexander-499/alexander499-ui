<script setup lang="ts">
import { ToggleButton, Icon } from "@alexander499/ui";
</script>

# Toggle Button

<Demo>
  <ToggleButton appearance="text">Text</ToggleButton>
  <ToggleButton appearance="bordered">Bordered</ToggleButton>
</Demo>

<Demo>
  <ToggleButton appearance="text" disabled>Disabled Text</ToggleButton>
  <ToggleButton appearance="bordered" disabled>Disabled Bordered</ToggleButton>
</Demo>

<Demo>
  <ToggleButton size="small">Small</ToggleButton>
  <ToggleButton size="medium">Medium</ToggleButton>
</Demo>

<Demo>
  <ToggleButton><Icon name="settings"/></ToggleButton>
  <ToggleButton><Icon name="settings"/>Icon</ToggleButton>
</Demo>

## API Reference

### Props

| Prop         | Type                   | Default    |
| ------------ | ---------------------- | ---------- |
| `modelValue` | `boolean`              | -          |
| `appearance` | `"text" \| "bordered"` | `bordered` |
| `size`       | `"small" \| "medium"`  | `medium`   |
| `disabled`   | `boolean`              | -          |

### CSS Variables

| Variable                     | Type      |
| ---------------------------- | --------- |
| `--toggle-button-color`      | `<color>` |
| `--toggle-button-color-text` | `<color>` |