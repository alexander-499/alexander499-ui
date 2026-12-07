<script setup lang="ts">
import { ref } from "vue";
import Icon from "@/components/ui/Icon.vue";
import Field from "@/components/ui/fields/Field.vue";
import { capitalize } from "@/utils";

defineProps<{
  autocomplete?: string;
  placeholder?: string;
  disabled?: boolean;
}>();

const model = defineModel<string[]>();
const inputValue = ref("");

function addToken() {
  const token = inputValue.value.trim().toLowerCase();
  const currentTokens = model.value ?? [];
  if (!token || currentTokens.map(t => t.toLowerCase()).includes(token)) return;
  model.value = [...currentTokens, capitalize(token)];
  inputValue.value = "";
}

function removeToken(index: number) {
  if (!model.value) return;
  model.value = model.value.filter((_, i) => i !== index);
};

function handleBackspace() {
  if (model.value && inputValue.value === "" && model.value.length > 0) removeToken(model.value.length - 1);
}
</script>

<template>
  <Field
    v-model="inputValue"
    class="token-field"
    :autocomplete
    :placeholder
    :disabled
    @keydown.enter.prevent="addToken"
    @keydown.backspace="handleBackspace"
    @blur="addToken"
  >
    <template v-if="$slots.start" #start>
      <slot name="start"/>
    </template>
    <template v-if="model" #default>
      <span v-for="(token, index) in model" :key="token" class="token">
        {{ token }}
        <button :disabled @click.stop="removeToken(index)"><Icon name="x"/></button>
      </span>
    </template>
    <template v-if="$slots.end" #end>
      <slot name="end"/>
    </template>
  </Field>
</template>

<style scoped>
.token-field {
  min-height: 2.625rem;
  flex-wrap: wrap;
  border-radius: 21px;
  padding: 0.5rem;

  .token {
    display: flex;
    align-items: center;
    background-color: var(--color-control);
    border-radius: var(--border-radius-round);
    padding: 0 0.5rem;
    user-select: none;

    &:has(button:disabled) {
      color: var(--color-text-tertiary);
      background-color: --color-disabled(var(--color-control));
    }

    button {
      display: flex;
      background-color: transparent;
      border: none;
      cursor: pointer;
      --icon-size: 1rem;

      &:disabled { cursor: not-allowed; }
    }
  }

  &:deep(input) {
    height: 1.25rem;
    width: 8rem;
    margin: 0 0.25rem;
  }
}
</style>