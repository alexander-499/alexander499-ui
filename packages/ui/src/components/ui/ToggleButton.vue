<script setup lang="ts">
import Button from "@/components/ui/Button.vue";

withDefaults(defineProps<{
  appearance?: "text" | "bordered";
  size?: "small" | "medium";
  disabled?: boolean;
}>(), {
  appearance: "bordered",
  size: "medium"
});

const model = defineModel<boolean>();
</script>

<template>
  <Button class="toggle-button" :appearance="model ? 'filled' : appearance" :size :disabled :data-toggled="model || undefined" @click="model = !model">
    <slot/>
  </Button>
</template>

<style scoped>
.toggle-button {
  --button-color: var(--toggle-button-color-text);

  &[data-toggled] {
    --button-color: var(--toggle-button-color);
  }
}
</style>