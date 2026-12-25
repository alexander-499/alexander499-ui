<script setup lang="ts">
import { OTPField } from "@alexander499/ui";
</script>

# OTP Field

A control that displays an editable text interface optimized for entering a sequence of digits or letters.

<Demo column>
  <OTPField pattern="alphanumeric" placeholder="X"/>
  <OTPField placeholder="X" disabled/>
</Demo>

## API Reference

### Props

| Prop          | Type                                                    | Default |
| ------------- | ------------------------------------------------------- | ------- |
| `modelValue`  | `string`                                                | -       |
| `length`      | `number`                                                | `6`     |
| `pattern`     | `RegExp \| "alphanumeric" \| "numeric" \| "alphabetic"` | -       |
| `placeholder` | `string`                                                | -       |
| `disabled`    | `boolean`                                               | -       |