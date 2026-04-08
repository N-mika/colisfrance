<template>
  <div :class="['flex gap-2', noFlexCol ? '' : 'flex-col']">

    <label v-if="label" class="text-card-foreground">
      {{ label }}
    </label>

    <div class="flex">

      <input :type="type" :value="value" @input="handleInput" :readonly="readOnly" :disabled="disabled" :placeholder="label && placeHolder
        ? `${label} (${placeHolder})`
        : placeHolder || label" class="border rounded px-3 py-2 w-full" :required="requierd" />

      <div v-if="checked" class="flex items-center gap-2 ml-2">
        <input type="checkbox" />
        <span>Selectionner</span>
      </div>

    </div>

    <span v-if="error" class="text-red-500 text-sm">
      {{ error }}
    </span>

  </div>
</template>

<script setup lang="ts">
defineProps({
  label: String,
  value: [String, Number],
  type: {
    type: String,
    default: "text"
  },
  readOnly: {
    type: Boolean,
    default: false
  },
  error: String,
  placeHolder: String,
  checked: Boolean,
  noFlexCol: Boolean,
  requierd : {
    type : Boolean,
    default : false
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(["update:value"])

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit("update:value", target.value)
}
</script>
