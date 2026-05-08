<template>
  <wd-button @click="handleClose" :disabled="number > 0">
    <view v-if="number > 0">{{ number }}秒</view>
    <view v-else>确认</view>
  </wd-button>
</template>

<script setup>
const number = ref(10)
const timer = ref(null)
const emits = defineEmits(['handleClose'])

onMounted(() => {
  timer.value = setInterval(() => {
    console.log('number.value', number.value)
    number.value--
  }, 1000)
})

onUnmounted(() => {
  timer.value && clearInterval(timer.value)
})

watch(
  () => number.value,
  () => {
    if (number.value === 0) {
      clearInterval(timer.value)
    }
  },
)

function handleClose() {
  emits('handleClose')
}
</script>

<style lang="scss" scoped>
//
</style>
