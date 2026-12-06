<script setup lang="ts">
import { RadioGroup } from "@alexander499/ui";
</script>

# Radio Group

<Demo column>
  <RadioGroup model-value="radio" :options="[
    { value: 'radio', label: 'Radio' },
    { value: 'group', label: 'Group' }
  ]"/>
  <RadioGroup model-value="radio" :options="[
    { value: 'radio', label: 'Radio' },
    { value: 'group', label: 'Group' }
  ]" disabled/>
</Demo>

## API Reference

### Props

| Prop         | Type                                                       | Default |
| ------------ | ---------------------------------------------------------- | ------- |
| `modelValue` | `string \| number \| boolean`                              | -       |
| `options`    | `{ value: string \| number \| boolean; label: string; }[]` | -       |
| `disabled`   | `boolean`                                                  | -       |

### CSS Variables

| Variable              | Type      |
| --------------------- | --------- |
| `--radio-group-color` | `<color>` |