<template>
    <view class="page-container">
        <view class="personal-info-container">
            <view class="info-section">
                <view class="info-item">
                    <text class="label">用户名</text>
                    <view v-if="!isEditingUsername" class="value" @tap.stop="startEditing('username')">
                        <text class="value-text">{{ userInfo.nickName || '未填写' }}</text>
                        <text class="edit-icon">></text>
                    </view>
                    <input v-else ref="usernameInput" v-model="userInfo.username" class="input" placeholder="请输入用户名"
                        @blur="saveEditing('username')" auto-focus />
                </view>
                <view class="info-item">
                    <text class="label">账号</text>
                    <view v-if="!isEditingAccount" class="value" @tap.stop="startEditing('account')">
                        <text class="value-text">{{ account || '未填写' }}</text>
                        <text class="edit-icon">></text>
                    </view>
                    <input v-else ref="accountInput" v-model="userInfo.account" class="input" placeholder="请输入账号"
                        @blur="saveEditing('account')" auto-focus />
                </view>
                <view class="info-item">
                    <text class="label">性别</text>
                    <view v-if="!isEditingGender" class="value" @tap.stop="startEditing('gender')">
                        <text class="value-text">{{ gender || '未填写' }}</text>
                        <text class="edit-icon">></text>
                    </view>
                    <picker v-else :value="genderOptions.indexOf(userInfo.gender)" :range="genderOptions"
                        @change="handleGenderChange" @blur="saveEditing('gender')">
                        <view class="picker">{{ userInfo.gender || '请选择性别' }}</view>
                    </picker>
                </view>
                <view class="info-item">
                    <text class="label">电话</text>
                    <view v-if="!isEditingPhone" class="value" @tap.stop="startEditing('phone')">
                        <text class="value-text">{{ userInfo.phonenumber || '未填写' }}</text>
                        <text class="edit-icon">></text>
                    </view>
                    <input v-else ref="phoneInput" v-model="userInfo.phone" class="input" placeholder="请输入电话"
                        @blur="saveEditing('phone')" auto-focus />
                </view>
                <view class="info-item">
                    <text class="label">邮箱</text>
                    <view v-if="!isEditingEmail" class="value" @tap.stop="startEditing('email')">
                        <text class="value-text">{{ userInfo.email || '未填写' }}</text>
                        <text class="edit-icon">></text>
                    </view>
                    <input v-else ref="emailInput" v-model="userInfo.email" class="input" placeholder="请输入邮箱"
                        @blur="saveEditing('email')" auto-focus />
                </view>
                <view class="info-item">
                    <text class="label">个人简介</text>
                    <view v-if="!isEditingIntroduction" class="value break-word"
                        @tap.stop="startEditing('introduction')">
                        <text class="value-text">{{ userInfo.introduction || '未填写' }}</text>
                        <text class="edit-icon">></text>
                    </view>
                    <textarea v-else ref="introductionTextarea" v-model="userInfo.introduction"
                        class="textarea break-word" placeholder="请输入个人简介" @blur="saveEditing('introduction')"
                        auto-focus></textarea>
                </view>
                <view class="info-item">
                    <text class="label">个性签名</text>
                    <view v-if="!isEditingSignature" class="value break-word" @tap.stop="startEditing('signature')">
                        <text class="value-text">{{ userInfo.signature || '未填写' }}</text>
                        <text class="edit-icon">></text>
                    </view>
                    <textarea v-else ref="signatureTextarea" v-model="userInfo.signature" class="textarea break-word"
                        placeholder="请输入个性签名" @blur="saveEditing('signature')" auto-focus></textarea>
                </view>
                <view class="info-item">
                    <text class="label">出生日期</text>
                    <view v-if="!isEditingBirthdate" class="value" @tap.stop="startEditing('birthdate')">
                        <text class="value-text">{{ userInfo.birthdate || '未填写' }}</text>
                        <text class="edit-icon">></text>
                    </view>
                    <picker v-else mode="date" :value="userInfo.birthdate" start="1900-01-01" end="2100-12-31"
                        @change="handleBirthdateChange" @blur="saveEditing('birthdate')">
                        <view class="picker">{{ userInfo.birthdate || '请选择出生日期' }}</view>
                    </picker>
                </view>
            </view>
            <view class="action-buttons">
                <button class="save-btn" @tap="saveAllChanges">保存个人信息</button>
            </view>
        </view>
    </view>
</template>

<script>
import { useAccountStore } from '@/stores/account';
import { getUserInfo, updateUserInfo } from '@/api/mine';
export default {
    components: {},
    data() {
        return {
            userInfo: {
                nickName: '',
                sex: '',
                phonenumber: '',
                email: '',
                introduction: '',
                signature: '',
                birthdate: ''
            },
            isEditingUsername: false,
            isEditingAccount: false,
            isEditingGender: false,
            isEditingPhone: false,
            isEditingEmail: false,
            isEditingIntroduction: false,
            isEditingSignature: false,
            isEditingBirthdate: false,
            genderOptions: ['男', '女', '其他'],
            gender: '', // 性别
            account: '' // 账号
        };
    },
    // 获取用户信息
    async onLoad() {
        uni.showLoading({
            title: '加载中...',
            mask: true
        });
        const accountStore = useAccountStore();
        const account = accountStore.getAccount();
        this.account = account;
        try {
            const res = await getUserInfo(account);
            console.log(res);
            this.userInfo = res.data;
            // 设置性别
            if (res.data.sex === "1" || res.data.sex === "男") {
                this.gender = '男';
            } else if (res.data.sex === "0" || res.data.sex === "女") {
                this.gender = '女';
            } else {
                this.gender = '其他';
            }
        } catch (error) {
            console.error('获取用户信息失败:', error);
            uni.showToast({
                title: error.msg || '获取用户信息失败',
                icon: 'none'
            });
        } finally {
            uni.hideLoading();
        }
    },
    methods: {
        startEditing(field) {
            // 先阻止任何可能的冒泡事件
            uni.hideKeyboard(); // 确保先隐藏任何现有键盘

            // 关闭其他字段的编辑状态
            Object.keys(this).forEach(key => {
                if (key.startsWith('isEditing') && key !== `isEditing${field.charAt(0).toUpperCase() + field.slice(1)}`) {
                    this[key] = false;
                }
            });

            // 启动当前字段的编辑状态
            this[`isEditing${field.charAt(0).toUpperCase() + field.slice(1)}`] = true;

            // 使用更激进的聚焦策略
            setTimeout(() => {
                this.focusField(field);
            }, 50); // 短暂延迟确保视图更新开始
        },

        // 新增：分离焦点逻辑为单独方法，便于多次调用
        focusField(field) {
            const inputRef = this.$refs[`${field}Input`] || this.$refs[`${field}Textarea`];
            if (!inputRef) return;

            const applyFocus = () => {
                // 尝试多种聚焦方法
                if (Array.isArray(inputRef)) {
                    inputRef[0]?.focus?.();
                } else {
                    // 1. 直接聚焦
                    inputRef.focus?.();

                    // 2. 通过$el聚焦
                    inputRef.$el?.focus?.();

                    // 3. 使用DOM原生API
                    if (typeof document !== 'undefined') {
                        const domElement = document.querySelector(`#${field}Input`) ||
                            document.querySelector(`#${field}Textarea`);
                        domElement?.focus?.();
                    }

                    // 4. UniApp特有API
                    if (typeof uni !== 'undefined' && uni.showKeyboard) {
                        uni.showKeyboard({
                            defaultValue: this.userInfo[field] || '',
                            success: () => console.log('键盘已显示')
                        });
                    }
                }
            };

            // 立即尝试聚焦
            applyFocus();

            // 50ms后再次尝试聚焦(用于处理某些设备上的延迟渲染)
            setTimeout(applyFocus, 50);

            // 300ms后第三次尝试聚焦(针对较慢设备)
            setTimeout(applyFocus, 300);
        },
        saveEditing(field) {
            this[`isEditing${field.charAt(0).toUpperCase() + field.slice(1)}`] = false;
            // 这里可以添加保存到后端的逻辑，例如调用 API
            console.log(`保存 ${field}:`, this.userInfo[field]);
        },
        handleGenderChange(event) {
            // event.detail.value 是选中的索引
            this.userInfo.gender = this.genderOptions[event.detail.value];
            console.log('选择的性别:', this.userInfo.gender);
            this.isEditingGender = false; // 退出编辑状态
        },
        handleBirthdateChange(event) {
            // event.detail.value 是选中的日期
            this.userInfo.birthdate = event.detail.value;
            console.log('选择的出生日期:', this.userInfo.birthdate);
            this.isEditingBirthdate = false; // 退出编辑状态
        },
        goBack() {
            uni.navigateBack();
        },
        async saveAllChanges() {
            uni.showLoading({
                title: '保存中...',
                mask: true
            });
            const sex = this.gender === '男' ? '1' : '0';
            const data = {
                nickName: this.userInfo.nickName,
                phonenumber: this.userInfo.phonenumber,
                email: this.userInfo.email,
                sex: sex,
            }
            try {
                const res = await updateUserInfo(data);
                if (res.code === 200) {
                    uni.showToast({
                        title: '保存成功',
                        icon: 'success'
                    });
                }
                console.log(res);
            } catch (error) {
                console.error('保存失败:', error);
                uni.showToast({
                    title: error.msg || '保存失败',
                    icon: 'none'
                });
            } finally {
                uni.hideLoading();
            }
        }
    }
};
</script>

<style lang="less" scoped>
.page-container {
    display: flex;
    flex-direction: column;
    height: 100vh;
    background-color: #f5f5f5;
}

.page-title {
    font-size: 18px;
    font-weight: 500;
}

.right-placeholder {
    width: 30px;
}

.personal-info-container {
    background-color: #f5f5f5;
    flex: 1;
    overflow-y: auto;
    font-family: 'Roboto', sans-serif;
    color: #333;
    padding-bottom: 50px;
}

.info-section {
    background-color: #ffffff;
    border-radius: 8px;
    padding: 10px 20px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.info-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid #e0e0e0;
    transition: background-color 0.3s;
    margin-bottom: 5px;
}

.info-item:hover {
    background-color: rgba(76, 175, 80, 0.05);
}

.label {
    width: 80px;
    font-weight: 600;
    color: #424242;
    font-size: 15px;
}

.value {
    flex: 2;
    color: #616161;
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 24px;
}

.value-text {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 15px;
}

.edit-icon {
    color: #4CAF50;
    margin-left: 10px;
    opacity: 0.7;
}

.input,
.textarea {
    flex: 2;
    border: none;
    border-bottom: 1px solid #4CAF50;
    font-size: 16px;
    background-color: transparent;
    padding: 5px 0;

    &::placeholder {
        font-size: 14px;
        color: #9E9E9E;
    }
}

.textarea {
    min-height: 60px;
    padding: 5px;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
}

.picker {
    flex: 1;
    font-size: 14px;
    color: #616161;
}

.action-buttons {
    margin-top: 20px;
    margin-bottom: 15px;
    padding: 0 5px;
}

.save-btn {
    background-color: #4CAF50;
    color: white;
    border-radius: 25px;
    font-size: 16px;
    height: 44px;
    line-height: 34px;
    box-shadow: 0 2px 4px rgba(76, 175, 80, 0.3);
    width: 80%;
}

.save-btn:active {
    background-color: #388E3C;
    transform: translateY(1px);
}

button {
    background-color: #66bb6a;
    color: white;
    padding: 6px 12px;
    border: none;
    border-radius: 4px;
    font-size: 14px;
    transition: background-color 0.3s ease;
}

button:active {
    background-color: #388e3c;
}

.break-word {
    word-wrap: break-word;
    word-break: break-all;
}

uni-picker {
    width: 75%;
}

.value,
.edit-icon {
    padding: 8rpx 0;
}
</style>