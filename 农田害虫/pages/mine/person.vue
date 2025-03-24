<template>
    <view class="personal-info-container">
        <view class="info-section">
            <view class="info-item">
                <text class="label">用户名</text>
                <view v-if="!isEditingUsername" class="value clickable" @click="startEditing('username')">
                    {{ userInfo.username || '未填写' }}
                </view>
                <input v-if="isEditingUsername" ref="usernameInput" v-model="userInfo.username" class="input" placeholder="请输入用户名"
                    @blur="saveEditing('username')" />
                <text v-if="!isEditingUsername" class="edit-icon" @click="startEditing('username')">></text>
            </view>
            <view class="info-item">
                <text class="label">账号</text>
                <view v-if="!isEditingAccount" class="value clickable" @click="startEditing('account')">
                    {{ userInfo.account || '未填写' }}
                </view>
                <input v-if="isEditingAccount" ref="accountInput" v-model="userInfo.account" class="input" placeholder="请输入账号"
                    @blur="saveEditing('account')" />
                <text v-if="!isEditingAccount" class="edit-icon" @click="startEditing('account')">></text>
            </view>
            <view class="info-item">
                <text class="label">性别</text>
                <view v-if="!isEditingGender" class="value clickable" @click="startEditing('gender')">
                    {{ userInfo.gender || '未填写' }}
                </view>
                <picker v-if="isEditingGender" :value="genderOptions.indexOf(userInfo.gender)" :range="genderOptions"
                    @change="handleGenderChange" @blur="saveEditing('gender')">
                    <view class="picker">{{ userInfo.gender || '请选择性别' }}</view>
                </picker>
                <text v-if="!isEditingGender" class="edit-icon" @click="startEditing('gender')">></text>
            </view>
            <view class="info-item">
                <text class="label">电话</text>
                <view v-if="!isEditingPhone" class="value clickable" @click="startEditing('phone')">
                    {{ userInfo.phone || '未填写' }}
                </view>
                <input v-if="isEditingPhone" ref="phoneInput" v-model="userInfo.phone" class="input" placeholder="请输入电话"
                    @blur="saveEditing('phone')" />
                <text v-if="!isEditingPhone" class="edit-icon" @click="startEditing('phone')">></text>
            </view>
            <view class="info-item">
                <text class="label">邮箱</text>
                <view v-if="!isEditingEmail" class="value clickable" @click="startEditing('email')">
                    {{ userInfo.email || '未填写' }}
                </view>
                <input v-if="isEditingEmail" ref="emailInput" v-model="userInfo.email" class="input" placeholder="请输入邮箱"
                    @blur="saveEditing('email')" />
                <text v-if="!isEditingEmail" class="edit-icon" @click="startEditing('email')">></text>
            </view>
            <view class="info-item">
                <text class="label">个人简介</text>
                <view v-if="!isEditingIntroduction" class="value break-word clickable"
                    @click="startEditing('introduction')">
                    {{ userInfo.introduction || '未填写' }}
                </view>
                <textarea v-if="isEditingIntroduction" ref="introductionTextarea" v-model="userInfo.introduction" class="textarea break-word"
                    placeholder="请输入个人简介" @blur="saveEditing('introduction')"></textarea>
                <text v-if="!isEditingIntroduction" class="edit-icon" @click="startEditing('introduction')">></text>
            </view>
            <view class="info-item">
                <text class="label">个性签名</text>
                <view v-if="!isEditingSignature" class="value break-word clickable" @click="startEditing('signature')">
                    {{ userInfo.signature || '未填写' }}
                </view>
                <textarea v-if="isEditingSignature" ref="signatureTextarea" v-model="userInfo.signature" class="textarea break-word"
                    placeholder="请输入个性签名" @blur="saveEditing('signature')"></textarea>
                <text v-if="!isEditingSignature" class="edit-icon" @click="startEditing('signature')">></text>
            </view>
            <view class="info-item">
                <text class="label">出生日期</text>
                <view v-if="!isEditingBirthdate" class="value clickable" @click="startEditing('birthdate')">
                    {{ userInfo.birthdate || '未填写' }}
                </view>
                <picker v-if="isEditingBirthdate" mode="date" :value="userInfo.birthdate" start="1900-01-01" end="2100-12-31"
                    @change="handleBirthdateChange" @blur="saveEditing('birthdate')">
                    <view class="picker">{{ userInfo.birthdate || '请选择出生日期' }}</view>
                </picker>
                <text v-if="!isEditingBirthdate" class="edit-icon" @click="startEditing('birthdate')">></text>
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
            // 关闭其他字段的编辑状态
            Object.keys(this).forEach(key => {
                if (key.startsWith('isEditing') && key !== `isEditing${field.charAt(0).toUpperCase() + field.slice(1)}`) {
                    this[key] = false;
                }
            });

            // 启动当前字段的编辑状态
            this[`isEditing${field.charAt(0).toUpperCase() + field.slice(1)}`] = true;

            // 确保 DOM 更新后延迟聚焦
            this.$nextTick(() => {
                setTimeout(() => {
                    const inputRef = this.$refs[`${field}Input`] || this.$refs[`${field}Textarea`];
                    if (inputRef && typeof inputRef.focus === 'function') {
                        inputRef.focus();
                    }
                }, 300); // 调整为 300ms 以使元素确实就绪
            });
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
	}

	.clickable {
		cursor: pointer;
	}

	.edit-icon {
		padding-right: 20rpx;
		cursor: pointer;
		font-size: 18px;
		color: #9d9d99;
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
	uni-picker{
		width:75%;
	}
</style>