// /stores/account.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAccountStore = defineStore('account', () => {
  // 状态定义（空字符串初始值）
  const account = ref(uni.getStorageSync('storedAccount') || '')

  // 设置账号方法
  const setAccount = (newAccount) => {
    account.value = newAccount
    uni.setStorageSync('storedAccount', newAccount) // 持久化存储
  }
  const getAccount = () => {
    return account.value
  }

  // 清除账号方法
  const clearAccount = () => {
    account.value = ''
    uni.removeStorageSync('storedAccount')
  }

  return {
    account,
    setAccount,
    clearAccount,
    getAccount
  }
})