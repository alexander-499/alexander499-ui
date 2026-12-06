<script setup lang="ts">
  import { ref } from "vue";
import { ToggleGroup } from "@alexander499/ui";

const myRef = ref([]);
</script>

# Toggle Group

<Demo>
  <ToggleGroup v-model="myRef" :options="'abcdefghijklmnopqrstuvwxyz'.split('')"/>
</Demo>

## API Reference

### Props

| Prop         | Type                   | Default    |
| ------------ | ---------------------- | ---------- |
| `appearance` | `"text" \| "bordered"` | `bordered` |
| `size`       | `"small" \| "medium"`  | `medium`   |
| `disabled`   | `boolean`              | -          |

### CSS Variables

| Variable                     | Type      |
| ---------------------------- | --------- |
| `--toggle-button-color`      | `<color>` |
| `--toggle-button-color-text` | `<color>` |