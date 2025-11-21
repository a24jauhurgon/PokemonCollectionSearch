<template>
  <div class="search-input-wrapper">
    <slot name="label">
      <h1>{{ label }}</h1>
    </slot>
    <div class="input-container">
      <slot name="icon">
        <span class="search-icon">🔍</span>
      </slot>
      <input 
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        :placeholder="placeholder"
        :type="type"
      />
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'Cercar...'
  },
  label: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  }
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
h1 {
  text-align: center;
  margin-bottom: 1rem;
}

.input-container {
  position: relative;
  width: 100%;
  max-width: 500px;
  margin: 0 auto 2rem;
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.2rem;
  pointer-events: none;
}

input {
  width: 100%;
  padding: 0.75rem 0.75rem 0.75rem 3rem;
  font-size: 1rem;
  border: 2px solid #ddd;
  border-radius: 8px;
  display: block;
  box-sizing: border-box;
}

input:focus {
  outline: none;
  border-color: #42b983;
}
</style>
