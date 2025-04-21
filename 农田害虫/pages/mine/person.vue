<template>
    <view class="page-container">
        <!-- 顶部栏 -->
        <view class="header">
            <view class="user-avatar">
                <img :src="`http://123.249.36.252:8082${userInfo.avatar}`" alt="">
            </view>
            <view class="header-text">
                <text class="title">个人信息</text>
                <text class="subtitle">完善个人资料，获得更好的体验</text>
            </view>
        </view>

        <!-- 信息列表 -->
        <scroll-view scroll-y class="info-scroll" show-scrollbar="true">
            <view class="info-content">
                <view class="info-section">
                    <!-- 账号 -->
                    <view class="info-item">
                        <text class="label">账号</text>
                        <view class="value readonly">
                            <text class="value-text">{{ account || '未设置' }}</text>
                        </view>
                    </view>

                    <!-- 邮箱 -->
                    <view class="info-item">
                        <text class="label">邮箱</text>
                        <view class="value readonly">
                            <text class="value-text">{{ userInfo.email || '未设置' }}</text>
                        </view>
                    </view>

                    <!-- 用户名 -->
                    <view class="info-item">
                        <text class="label">用户名</text>
                        <view v-if="!isEditingUsername" class="value" @tap="startEditing('username')">
                            <text class="value-text">{{ userInfo.nickName || '未设置' }}</text>
                            <view class="edit-icon">
                                <text class="iconfont icon-edit"></text>
                            </view>
                        </view>
                        <view v-else class="edit-field">
                            <input ref="usernameInput" v-model="userInfo.nickName" class="input" placeholder="请输入用户名"
                                @blur="saveEditing('username')" auto-focus />
                        </view>
                    </view>

                    <!-- 性别 -->
                    <view class="info-item">
                        <text class="label">性别</text>
                        <view v-if="!isEditingGender" class="value" @tap="startEditing('gender')">
                            <text class="value-text">{{ gender || '未设置' }}</text>
                            <view class="edit-icon">
                                <text class="iconfont icon-edit"></text>
                            </view>
                        </view>
                        <view v-else class="edit-field">
                            <picker :value="genderOptions.indexOf(userInfo.gender)" :range="genderOptions"
                                @change="handleGenderChange" @blur="saveEditing('gender')">
                                <view class="picker">{{ userInfo.gender || '请选择性别' }}</view>
                            </picker>
                        </view>
                    </view>

                    <!-- 电话 -->
                    <view class="info-item">
                        <text class="label">电话</text>
                        <view v-if="!isEditingPhone" class="value" @tap="startEditing('phone')">
                            <text class="value-text">{{ userInfo.phonenumber || '未设置' }}</text>
                            <view class="edit-icon">
                                <text class="iconfont icon-edit"></text>
                            </view>
                        </view>
                        <view v-else class="edit-field">
                            <input ref="phoneInput" v-model="userInfo.phonenumber" class="input" placeholder="请输入电话号码"
                                @blur="saveEditing('phone')" auto-focus />
                        </view>
                    </view>

                    <!-- 个人简介 -->
                    <view class="info-item">
                        <text class="label">个人简介</text>
                        <view v-if="!isEditingIntroduction" class="value" @tap="startEditing('introduction')">
                            <text class="value-text multiline">{{ userInfo.introduction || '未设置' }}</text>
                            <view class="edit-icon">
                                <text class="iconfont icon-edit"></text>
                            </view>
                        </view>
                        <view v-else class="edit-field">
                            <textarea ref="introductionTextarea" v-model="userInfo.introduction" class="textarea"
                                placeholder="请输入个人简介" @blur="saveEditing('introduction')" auto-focus></textarea>
                        </view>
                    </view>

                    <!-- 个性签名 -->
                    <view class="info-item">
                        <text class="label">个性签名</text>
                        <view v-if="!isEditingSignature" class="value" @tap="startEditing('signature')">
                            <text class="value-text multiline">{{ userInfo.signature || '未设置' }}</text>
                            <view class="edit-icon">
                                <text class="iconfont icon-edit"></text>
                            </view>
                        </view>
                        <view v-else class="edit-field">
                            <textarea ref="signatureTextarea" v-model="userInfo.signature" class="textarea"
                                placeholder="请输入个性签名" @blur="saveEditing('signature')" auto-focus></textarea>
                        </view>
                    </view>

                    <!-- 出生日期 -->
                    <view class="info-item">
                        <text class="label">出生日期</text>
                        <view v-if="!isEditingBirthdate" class="value" @tap="startEditing('birthdate')">
                            <text class="value-text">{{ userInfo.birthdate || '未设置' }}</text>
                            <view class="edit-icon">
                                <text class="iconfont icon-edit"></text>
                            </view>
                        </view>
                        <view v-else class="edit-field">
                            <picker mode="date" :value="userInfo.birthdate" start="1900-01-01" end="2100-12-31"
                                @change="handleBirthdateChange" @blur="saveEditing('birthdate')">
                                <view class="picker">{{ userInfo.birthdate || '请选择出生日期' }}</view>
                            </picker>
                        </view>
                    </view>
                </view>

                <!-- 保存按钮 -->
                <button class="save-button" @tap="saveAllChanges">保存信息</button>
            </view>
        </scroll-view>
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
                birthdate: '',
                avatar: ''
            },
            isEditingUsername: false,
            isEditingGender: false,
            isEditingPhone: false,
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
    background-color: #f5f7fa;
    box-sizing: border-box;
    width: 100%;
    position: relative;
}

.header {
    background: linear-gradient(120deg, #6DCAA6, #4DB38A);
    padding: 40rpx 30rpx 60rpx;
    display: flex;
    align-items: center;
    color: #fff;
    position: relative;
    width: 100%;
    box-sizing: border-box;

    &::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 40rpx;
        background-color: #f5f7fa;
        border-radius: 40rpx 40rpx 0 0;
    }
}

.user-avatar {
    width: 120rpx;
    height: 120rpx;
    min-width: 120rpx;
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: 60rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 30rpx;
    border: 4rpx solid rgba(255, 255, 255, 0.4);

    img {
        width: 120rpx;
        height: 120rpx;
        border-radius: 50%;
    }
}

.header-text {
    flex: 1;
    min-width: 0;
    /* 防止子元素溢出 */

    .title {
        font-size: 36rpx;
        font-weight: 600;
        margin-bottom: 8rpx;
        display: block;
    }

    .subtitle {
        font-size: 24rpx;
        opacity: 0.8;
    }
}

.info-scroll {
    flex: 1;
    height: calc(100vh - 160rpx);
    /* 减去header高度 */
    box-sizing: border-box;
    margin-top: -20rpx;
}

.info-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-bottom: 120rpx;
    width: 100%;
}

.info-section {
    margin: 0 30rpx 40rpx;
    background-color: #fff;
    border-radius: 20rpx;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    overflow: hidden;
    width: calc(100% - 60rpx);
    box-sizing: border-box;
}

.info-item {
    display: flex;
    align-items: flex-start;
    padding: 30rpx 24rpx;
    position: relative;
    width: 100%;
    box-sizing: border-box;

    &:not(:last-child)::after {
        content: "";
        position: absolute;
        left: 24rpx;
        right: 24rpx;
        bottom: 0;
        height: 1px;
        background-color: #f0f0f0;
    }
}

.label {
    width: 140rpx;
    min-width: 140rpx;
    font-size: 28rpx;
    color: #666;
    padding-top: 4rpx;
}

.value {
    flex: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 44rpx;
    min-width: 0;
    /* 防止子元素溢出 */

    &.readonly {
        color: #999;
    }
}

.value-text {
    font-size: 28rpx;
    color: #333;
    flex: 1;
    word-break: break-all;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
    /* 防止子元素溢出 */

    &.multiline {
        white-space: pre-wrap;
    }
}

.edit-icon {
    width: 50rpx;
    height: 50rpx;
    min-width: 50rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: rgba(109, 202, 166, 0.1);
    border-radius: 25rpx;
    margin-left: 16rpx;

    .iconfont {
        font-size: 28rpx;
        color: #4DB38A;
    }
}

.edit-field {
    flex: 1;
    min-width: 0;
    /* 防止子元素溢出 */
    width: 100%;
}

.input,
.picker {
    background-color: #f5f7fa;
    border-radius: 8rpx;
    height: 70rpx;
    padding: 0 20rpx;
    line-height: 70rpx;
    font-size: 28rpx;
    color: #333;
    width: 100%;
    box-sizing: border-box;
}

.textarea {
    background-color: #f5f7fa;
    border-radius: 8rpx;
    padding: 20rpx;
    min-height: 120rpx;
    width: 100%;
    font-size: 28rpx;
    color: #333;
    box-sizing: border-box;
}

.save-button {
    background: linear-gradient(120deg, #6DCAA6, #4DB38A);
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    border-radius: 45rpx;
    font-size: 32rpx;
    font-weight: 500;
    margin: 40rpx 30rpx 80rpx;
    box-shadow: 0 6rpx 16rpx rgba(109, 202, 166, 0.3);
    border: none;
    position: relative;
    overflow: hidden;
    width: calc(100% - 60rpx);

    &:active {
        transform: translateY(2rpx);
        box-shadow: 0 2rpx 8rpx rgba(109, 202, 166, 0.3);
    }

    &::after {
        content: "";
        position: absolute;
        top: 0;
        left: -100%;
        width: 50%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        animation: shine 2s infinite;
    }
}

@keyframes shine {
    to {
        left: 150%;
    }
}

/* 兼容图标字体类，需要添加相应的图标库 */
.iconfont.icon-edit::before {
    content: '✎';
}
</style>