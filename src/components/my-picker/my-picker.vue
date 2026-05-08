<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-09 15:30:51
 * @LastEditors: wangchen wc19881101@qq.com
 * @LastEditTime: 2024-08-29 10:24:52
 * @FilePath: \stec-yxjpt-app\src\components\my-picker\my-picker.vue
 * @Description: 
 * 
-->
<template>
  <wd-picker
    :label="label"
    :placeholder="placeholder || '请选择' + label"
    :label-width="labelWidth"
    :prop="prop"
    v-model="localValue"
    :columns="list"
    :disabled="disabled"
    :readonly="readonly"
    :required="required"
    :value-key="valueKey"
    :label-key="labelKey"
    @confirm="confirm"
  />
</template>

<script setup>
import { useDictionary } from '@/store'

const list = ref([])
const dictStore = useDictionary()
const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  labelWidth: {
    type: String,
    default: '100px',
  },
  prop: {
    type: String,
    default: '',
  },
  // 字典表code
  distCode: {
    type: String,
    default: '',
  },
  columns: {
    type: Array,
    default: () => {
      return []
    },
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  readonly: {
    type: Boolean,
    default: false,
  },
  required: {
    type: Boolean,
    default: false,
  },
  modelValue: {
    type: [String, Number],
    default: null,
  },
  valueKey: {
    type: String,
    default: 'code',
  },
  labelKey: {
    type: String,
    default: 'name',
  },
  // 关联数据，如果关联数据变更，清空当前数据
  associatedData: {
    type: [String, Number],
    default: null,
  },
})

const localValue = ref('')

const emit = defineEmits(['update:modelValue', 'confirm'])
const confirm = (data) => {
  emit('confirm', data)
}

// 如果传了distCode，则从字典表中取值，没传就用props.columns
watchEffect(() => {
  list.value = []
  if (props.distCode) {
    const dictList = dictStore.dictMap[props.distCode]
    if (dictList.length) {
      list.value = dictList
      // dictList.forEach((item) => {
      //   list.value.push({
      //     label: item.name,
      //     value: item.code,
      //   })
      // })
    }
  } else if (props.columns.length > 0) {
    list.value = props.columns
    // props.columns.forEach((item) => {
    //   list.value.push({
    //     label: item.name,
    //     value: item.id,
    //   })
    // })
  }
})

watch(
  () => localValue,
  (newValue) => {
    emit('update:modelValue', localValue.value || '')
  },
  {
    deep: true,
    immediate: true,
  },
)

watch(
  () => props.modelValue,
  (newValue) => {
    localValue.value = newValue
  },
  {
    deep: true,
    // immediate: true,
  },
)

watch(
  () => props.associatedData,
  (newValue) => {
    // localValue.value = ''
    list.value = []
    emit('update:modelValue', '')
  },
  {
    deep: true,
    // immediate: true,
  },
)
</script>

<style lang="scss" scoped>
//
</style>
