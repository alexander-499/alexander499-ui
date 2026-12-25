<script setup lang="ts" generic="T extends string | number | boolean">
import { useId } from "vue";
import type { Option } from "@/types";

defineProps<{
  options: Option<T>[];
  disabled?: boolean;
}>();

const model = defineModel<T>();

const id = useId();
</script>

<template>
  <div class="radio-group" role="radiogroup">
    <label v-for="option in options" :key="option.value.toString()" :for="id + option.value">
      <span class="input">
        <input
          :id="id + option.value"
          type="radio"
          :value="option.value"
          :checked="model === option.value"
          :disabled
          @change="model = option.value"
        >
        <span><span/></span>
      </span>
      <span>{{ option.label }}</span>
    </label>
  </div>
</template>

<style scoped>
.radio-group {
  display: flex;
  flex-direction: column;

  label {
    height: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    user-select: none;

    &:hover .input input:not(:is(:checked, :disabled)) + span { background-color: var(--color-control-hover); }
    &:active .input:has(input:not(:disabled)) span { scale: 0.9; }

    &:has(input:disabled) {
      color: var(--color-text-tertiary);
      cursor: not-allowed;

      .input input:checked + span { background-color: --color-disabled(var(--radio-group-color, var(--color-accent-blue))); }
    }

    .input {
      height: 1.25rem;
      width: 1.25rem;
      border-radius: var(--border-radius-round);

      &:has(input:focus-visible) {
        outline: var(--focus-outline);
        outline-offset: var(--focus-outline-offset);
      }

      input {
        position: absolute;
        opacity: 0;
        pointer-events: none;

        &:focus-visible { outline: none; }
        &:not(:checked) + span span { opacity: 0; }
        &:checked + span { background-color: var(--radio-group-color, var(--color-accent-blue)); }
      }

      > span {
        height: 100%;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: var(--color-control);
        border-radius: inherit;
        pointer-events: none;
        transition: background-color 200ms, scale 200ms;

        span {
          height: 0.375rem;
          width: 0.375rem;
          background-color: currentColor;
          border-radius: var(--border-radius-round);
          transition: opacity 200ms;
        }
      }
    }
  }
}
</style>