<template>
  <wd-cell
    :prop="prop"
    :title="title"
    :required="required"
    :title-width="titleWidth"
    custom-value-class="cell-left"
    is-link
  >
    <view class="flex justify-between" @click="showTreeSelect" v-if="name">
      {{ name }}
    </view>
    <view class="flex justify-between c-#bfbfbf" @click="showTreeSelect" v-else>
      {{ '请选择' + title }}
    </view>

    <tki-tree
      :disabled="disabled"
      ref="tkitree"
      :range="list"
      rangeKey="name"
      confirmColor="#4e8af7"
      @confirm="confirm"
    ></tki-tree>
  </wd-cell>
</template>

<script setup>
import tkiTree from '@/components/tki-tree/tki-tree.vue'
const tkitree = ref(null)
const props = defineProps({
  disabledPlaceholder: {
    type: String,
    default: '请选择',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
  name: {
    type: String,
    default: '',
  },
  titleWidth: {
    type: String,
    default: '100px',
  },
  prop: {
    type: String,
    default: '',
  },
  // 选择列表
  list: {
    type: Array,
    default: () => {
      return []
    },
  },
  required: {
    type: Boolean,
    default: false,
  },
  modelValue: {
    type: [String, Number],
    default: null,
  },
  // 关联数据，如果关联数据变更，清空当前数据
  associatedData: {
    type: [String, Number],
    default: null,
  },
})

const showTreeSelect = () => {
  if (props.disabled) {
    uni.showToast({
      title: props.disabledPlaceholder,
      icon: 'none',
    })
  } else {
    tkitree.value._show()
  }
}

const emit = defineEmits(['confirm'])
const confirm = (data) => {
  emit('confirm', data)
}
</script>

<style lang="scss" scoped>
//
</style>
