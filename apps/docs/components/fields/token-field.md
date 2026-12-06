<script setup lang="ts">
import { TokenField } from "@alexander499/ui";
</script>

# Token Field

A control that displays an editable text interface that can convert text into tokens that are easy to select and manipulate.

<Demo>
  <TokenField :model-value="['Token']" placeholder="Tokens"/>
  <TokenField :model-value="['Token']" placeholder="Tokens" disabled/>
</Demo>

## API Reference

### Props

| Prop           | Type       | Default |
| -------------- | ---------- | ------- |
| `modelValue`   | `string[]` | -       |
| `autocomplete` | `string`   | -       |
| `placeholder`  | `string`   | -       |
| `disabled`     | `boolean`  | -       |