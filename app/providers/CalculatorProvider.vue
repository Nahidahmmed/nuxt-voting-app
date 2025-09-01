<script setup lang="ts">
import { ref, provide } from 'vue'

// Shared state
const operator = ref<'+' | '-' | '*' | '/'>('+')
const result = ref(0)

// Setter function for child to update result
function setResult(val: number) {
  result.value = val
}

// Provide values to children
provide('operator', operator)
provide('result', result)
provide('setResult', setResult)
</script>

<template>
  <!-- Slot will render Parent here -->
  <slot />
</template>
