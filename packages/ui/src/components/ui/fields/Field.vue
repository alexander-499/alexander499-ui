<script setup lang="ts" generic="T extends string | number">
import { useId, useTemplateRef } from "vue";

withDefaults(defineProps<{
  type?: "text" | "email" | "password" | "tel" | "url" | "number" | "search";
  maxlength?: number;
  min?: number;
  max?: number;
  step?: number;
  autocomplete?: string;
  placeholder?: string;
  disabled?: boolean;
  tabindex?: number;
}>(), {
  type: "text",
  autocomplete: "off"
});

const emit = defineEmits<{
  keydown: [event: KeyboardEvent];
  blur: [event: FocusEvent];
}>();

const model = defineModel<T>();
const id = useId();

const inputEl = useTemplateRef("input");
</script>

<template>
  <div class="field" @mousedown.self.prevent="inputEl?.focus()">
    <div v-if="$slots.start" class="start">
      <slot name="start"/>
    </div>
    <slot/>
    <input
      v-model="model"
      ref="input"
      :id="$attrs.id as string ?? id"
      :type
      :maxlength
      :min
      :max
      :step
      :autocomplete
      :placeholder
      :disabled
      :tabindex
      @keydown="emit('keydown', $event)"
      @blur="emit('blur', $event)"
    >
    <div v-if="$slots.end" class="end">
      <slot name="end"/>
    </div>
  </div>
</template>

<style scoped>
.field {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: var(--color-text-secondary);
  background-color: var(--color-control);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--border-radius-round);
  padding: 0 0.75rem;

  &:has(input:disabled) {
    background-color: --color-disabled(var(--color-control));
    border-color: --color-disabled(var(--color-border-subtle));

    input::placeholder { color: var(--color-text-quaternary); }
    :is(.start, .end):deep(> .icon) { color: var(--color-text-tertiary); }
  }

  &:has(input:focus-visible) {
    outline: var(--focus-outline);
    outline-offset: var(--focus-outline-offset);
  }

  input {
    height: 2.5rem;
    width: 100%;
    flex: 1;
    background-color: transparent;
    font-size: 1rem;
    border: none;
    user-select: none;

    &:disabled { cursor: not-allowed; }
    &:focus-visible { outline: none; }
    &::placeholder { color: var(--color-text-tertiary); }
    &::-webkit-inner-spin-button,
    &::-webkit-search-cancel-button { appearance: none; }
  }

  .start, .end {
    display: flex;
    align-items: center;
    gap: 0.25rem;

    &.start { margin-left: -0.5rem; }
    &.end { margin-right: -0.5rem; }
    &.start:deep(> .icon:first-of-type) { margin-left: 0.25rem; }
    &.end:deep(> .icon:last-of-type) { margin-right: 0.25rem; }
    &.start:deep(> .button[data-appearance="text"]:last-of-type) { margin-right: -0.25rem; }
    &.end:deep(> .button[data-appearance="text"]:first-of-type) { margin-left: -0.25rem; }
  }
}
</style>