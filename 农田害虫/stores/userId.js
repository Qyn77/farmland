import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUserIdStore = defineStore('userId', () => {
	const userId = ref(uni.getStorageSync('userId') || '');

  // 获取useId
  const getUserId = () => {
    return userId.value;
  };

  // 设置useId
  const setUserId = (id) => {
    userId.value = id;
  };

  // 清除useId
  const clearUserId = () => {
    userId.value = '';
  };

	return {
		userId,
    getUserId,
    setUserId,
    clearUserId,
	};
});
