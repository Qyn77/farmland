<template>
    <view class="personal-info-container">
        <view class="info-section">
            <view class="info-item">
                <text class="label">用户名</text>
                <view v-if="!isEditingUsername" class="value" @tap.stop="startEditing('username')">
                    <text class="value-text">{{ userInfo.username || '未填写' }}</text>
                    <text class="edit-icon">></text>
                </view>
                <input v-else ref="usernameInput" v-model="userInfo.username" class="input" placeholder="请输入用户名"
                    @blur="saveEditing('username')" auto-focus />
            </view>
            <view class="info-item">
                <text class="label">账号</text>
                <view v-if="!isEditingAccount" class="value" @tap.stop="startEditing('account')">
                    <text class="value-text">{{ userInfo.account || '未填写' }}</text>
                    <text class="edit-icon">></text>
                </view>
                <input v-else ref="accountInput" v-model="userInfo.account" class="input" placeholder="请输入账号"
                    @blur="saveEditing('account')" auto-focus />
            </view>
            <view class="info-item">
                <text class="label">性别</text>
                <view v-if="!isEditingGender" class="value" @tap.stop="startEditing('gender')">
                    <text class="value-text">{{ userInfo.gender || '未填写' }}</text>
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
                    <text class="value-text">{{ userInfo.phone || '未填写' }}</text>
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
                <view v-if="!isEditingIntroduction" class="value break-word" @tap.stop="startEditing('introduction')">
                    <text class="value-text">{{ userInfo.introduction || '未填写' }}</text>
                    <text class="edit-icon">></text>
                </view>
                <textarea v-else ref="introductionTextarea" v-model="userInfo.introduction" class="textarea break-word"
                    placeholder="请输入个人简介" @blur="saveEditing('introduction')" auto-focus></textarea>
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
    </view>
</template>

<script>
export default {
    components: {},
    data() {
        return {
            userInfo: {
                username: '',
                account: '',
                gender: '',
                phone: '',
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
            genderOptions: ['男', '女', '其他']
        };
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
        }
    }
};
</script>

<style lang="less" scoped>
.personal-info-container {
    background-color: #f5f5f5;
    min-height: 95vh;
    font-family: 'Roboto', sans-serif;
    color: #333;
}

.info-section {
    background-color: #ffffff;
    border-radius: 8px;
    padding: 20px 60rpx;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.info-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx 0;
    border-bottom: 1px solid #e0e0e0;
    transition: background-color 0.3s;
    margin-bottom: 15px;
}

.info-item:hover {
    background-color: #f9f9f9;
}

.label {
    width: 160rpx;
    font-weight: 600;
    color: #555;
}

.value {
    flex: 2;
    color: #666;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.value-text {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
}

.clickable {
    cursor: pointer;
}

.edit-icon {
    cursor: pointer;
    font-size: 18px;
    color: #9d9d99;
    margin-left: 10px;
}

.input,
.textarea {
    flex: 2;
    border: 0px solid #e0e0e0;
    font-size: 16px;
    background-color: rgba(0, 0, 0, 0);

    &::placeholder {
        font-size: 14px;
        /* 修改提示文字字体大小 */
    }
}

.textarea {
    min-height: 80px;
}

.picker {
    flex: 1;
    font-size: 14px;
    color: #666;
}

button {
    background-color: #66bb6a;
    color: white;
    padding: 6px 12px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    transition: background-color 0.3s ease;
}

button:hover {
    background-color: #4caf50;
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

/* 可以添加这些提高触控区域 */
.value,
.edit-icon {
    padding: 5px 0;
    /* 增加上下padding提升可点击区域 */
}
</style>