<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef } from "vue";
import Field from "@/components/ui/fields/Field.vue";
import { when } from "@/utils";

const props = withDefaults(defineProps<{
  length?: number;
  pattern?: RegExp | "alphanumeric" | "numeric" | "alphabetic";
  placeholder?: string;
  disabled?: boolean;
}>(), {
  length: 6
});

defineExpose({ focus });

const model = defineModel<string>({ default: "" });

const otpFieldEl = useTemplateRef("otp-field");

const patterns = {
  numeric: /^\d$/,
  alphabetic: /^[a-z]$/,
  alphanumeric: /^[a-z0-9]$/
} as const;

const pattern = computed(() => {
  if (!props.pattern) return null;
  const regex = typeof props.pattern === "string" ? patterns[props.pattern] : props.pattern;
  return new RegExp(regex.source, regex.flags.replace(/[gy]/g, ""));
});

const matchesPattern = (value: string) => !pattern.value || pattern.value.test(value);

const activeIndex = ref(0);
const tabIndex = computed(() => Math.min(activeIndex.value, model.value.length, props.length - 1));
const getInputs = () => Array.from(otpFieldEl.value?.querySelectorAll<HTMLInputElement>("input") ?? []);
const getIndex = (event: Event) => event.target instanceof HTMLInputElement ? getInputs().indexOf(event.target) : -1;

function focus(index: number = 0) {
  const target = Math.max(0, Math.min(index, model.value.length, props.length - 1));
  const input = getInputs()[target];
  activeIndex.value = target;
  input?.focus();
  input?.select();
}

function handleInteraction(event: Event) {
  const index = getIndex(event);
  if (index >= 0) focus(index);
}

function handleBeforeInput(event: InputEvent) {
  if (!event.inputType.startsWith("insert") || !event.data) return;
  if (!matchesPattern(event.data)) event.preventDefault();
}

function updateModel(index: number, value?: string) {
  if (index < 0 || index > model.value.length) return;
  const character = value?.slice(0, 1).toLowerCase() ?? "";
  if (character && !matchesPattern(character)) return;
  model.value = (model.value.slice(0, index) + character + model.value.slice(index + 1)).slice(0, props.length);
  if (character) void nextTick(() => focus(index + 1));
}

function handleKeydown(event: KeyboardEvent) {
  const index = getIndex(event);

  if (index < 0) return;
  if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey && index === props.length - 1 && model.value.length === props.length && event.key !== model.value[index])
    return event.preventDefault();

  const target = ({
    ArrowLeft: index - 1,
    ArrowRight: index + 1,
    Home: 0,
    ArrowUp: 0,
    End: model.value.length - 1,
    ArrowDown: model.value.length - 1
  } as Record<string, number>)[event.key];

  if (target !== undefined) {
    event.preventDefault();
    focus(target);
    return;
  }

  if (event.key === "Backspace" || event.key === "Delete") {
    event.preventDefault();
    const target = event.key === "Backspace" && !(event.target as HTMLInputElement).value ? index - 1 : index;
    updateModel(target, "");
    void nextTick(() => focus(target));
  }
}

function handlePaste(event: ClipboardEvent) {
  const index = getIndex(event);
  if (index < 0 || index > model.value.length) return;
  const pasted = event.clipboardData?.getData("text").replace(/\s/g, "").toLowerCase().split("").filter(matchesPattern).slice(0, props.length - index).join("");
  if (!pasted) return event.preventDefault();
  event.preventDefault();
  model.value = (model.value.slice(0, index) + pasted + model.value.slice(index + pasted.length)).slice(0, props.length);
  void nextTick(() => focus(index + pasted.length));
}
</script>

<template>
  <div
    ref="otp-field"
    class="otp-field"
    @focusin="handleInteraction"
    @click.capture="handleInteraction"
    @keydown.capture="handleKeydown"
    @beforeinput.capture="handleBeforeInput"
    @paste.capture="handlePaste"
  >
    <Field
      v-for="(_, i) in length"
      :key="i"
      :model-value="model[i] ?? ''"
      @update:model-value="value => updateModel(i, value)"
      :id="when($attrs.id, $attrs.id as string + i)"
      :maxlength="1"
      :placeholder
      :disabled
      :tabindex="i === tabIndex ? 0 : -1"
    />
  </div>
</template>

<style scoped>
.otp-field {
  display: flex;
  gap: 0.25rem;

  .field {
    width: 2rem;
    padding: 0;

    &:deep(input) {
      text-align: center;
    }
  }
}
</style>