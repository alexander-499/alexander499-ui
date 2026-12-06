<script setup lang="ts">
import ToggleButton from "@/components/ui/ToggleButton.vue";
import { capitalize } from "vue";

withDefaults(defineProps<{
  options: string[];
  appearance?: "text" | "bordered";
  size?: "small" | "medium";
  disabled?: boolean;
}>(), {
  appearance: "bordered",
  size: "small"
});

const model = defineModel<string[]>({ default: () => [] });

function toggleOption(option: string, active?: boolean) {
  const current = model.value;
  model.value = active ? [...current, option] : current.filter(v => v !== option);
}
</script>

<template>
  <div class="toggle-group">
    <ToggleButton
      v-for="option in options"
      :key="option"
      :model-value="model.includes(option)"
      @update:model-value="(active) => toggleOption(option, active)"
      :appearance
      :size
      :disabled
    >{{ capitalize(option) }}</ToggleButton>
  </div>
</template>

<style scoped>
.toggle-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}
</style>