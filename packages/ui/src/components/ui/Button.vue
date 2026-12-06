<script setup lang="ts">
import { Fragment, h, Text, useSlots, type AnchorHTMLAttributes, type FunctionalComponent } from "vue";
import { RouterLink, type RouteLocationRaw } from "vue-router";
import { when } from "@/utils";

withDefaults(defineProps<{
  to?: RouteLocationRaw;
  href?: string;
  target?: AnchorHTMLAttributes["target"];
  appearance?: "text" | "bordered" | "filled";
  size?: "small" | "medium";
  disabled?: boolean;
}>(), {
  appearance: "bordered",
  size: "medium"
});

const slots = useSlots();

const Slot: FunctionalComponent = () => (slots.default?.() ?? [])
  .flatMap(node => node.type === Fragment && Array.isArray(node.children) ? node.children : node)
  .map((node: any) =>
    node.type === Text
    && typeof node.children === "string"
    && node.children.trim() ? h("span", null, node.children) : node
  );
</script>

<template>
  <component
    :is="to ? RouterLink : href ? 'a' : 'button'"
    class="button"
    type="button"
    :to="to!"
    :href
    :target="when(href, target)"
    :disabled="when(!to && !href, disabled)"
    :data-appearance="appearance"
    :data-size="size"
  >
    <Slot/>
  </component>
</template>

<style scoped>
.button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  color: var(--color-text-secondary);
  font-size: 1rem;
  font-family: var(--font-family-base);
  text-decoration: none;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--border-radius-round);
  cursor: pointer;  
  user-select: none;
  transition: color 200ms, background-color 200ms, scale 200ms;

  &:active:not(:disabled) { scale: 0.9; }
  &:not([data-appearance="bordered"]) { border-color: transparent; }
  &:not([data-appearance="filled"]) { color: var(--button-color, var(--color-text-secondary)); }

  &:disabled {
    color: var(--color-text-tertiary);
    cursor: not-allowed;
  }

  &[data-appearance="text"] { background-color: transparent; }

  &[data-appearance="bordered"] {
    background-color: var(--color-control);

    &:hover:not(:disabled) { background-color: var(--color-control-hover); }

    &:disabled {
      background-color: --color-disabled(var(--color-control));
      border-color: --color-disabled(var(--color-border-subtle));
    }
  }

  &[data-appearance="filled"] {
    color: var(--color-text-primary);
    background-color: var(--button-color, var(--color-accent-blue));

    &:disabled {
      color: var(--color-text-tertiary);
      background-color: --color-disabled(var(--button-color, var(--color-accent-blue)));
    }
  }

  &[data-size="small"] {
    padding: 0.25rem 0.625rem;
    height: 2rem;

    &:deep(.icon:first-child), &:deep(img:first-child) { margin-left: calc(-0.375rem - 1px); }
    &:deep(.icon:last-child), &:deep(img:last-child) { margin-right: calc(-0.375rem - 1px); }
  }

  &[data-size="medium"] {
    padding: 0.375rem 0.75rem;
    height: 2.5rem;

    &:deep(.icon:first-child), &:deep(img:first-child) { margin-left: calc(-0.25rem - 1px); }
    &:deep(.icon:last-child), &:deep(img:last-child) { margin-right: calc(-0.25rem - 1px); }
  }

  &:deep(img) { height: 1.5rem; }
}
</style>