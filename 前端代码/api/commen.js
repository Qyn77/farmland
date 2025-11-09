import request from '@/utils/request'

// 上传博客图片
export const uploadImage = (file) => {
  return new Promise((resolve, reject) => {
    const token = uni.getStorageSync('token')
    uni.uploadFile({
      url: 'http://123.249.36.252:8082/common/upload',
      filePath: file.path,
      name: 'file',
      header: {
        'Authorization': token
      },
      success: (uploadFileRes) => {
        const result = JSON.parse(uploadFileRes.data)
        resolve(result)
      },
      fail: (error) => {
        reject(error)
      }
    })
  })
}
// 上传头像
export const uploadAvatar = (file) => {
  return new Promise((resolve, reject) => {
    const token = uni.getStorageSync('token')

    console.log('准备上传文件:', file);

    // 处理H5环境下的blob对象
    // #ifdef H5
    if (file.isH5TempFile && file.blob) {
      console.log('检测到H5环境下的blob对象');
      // 创建formdata
      const formData = new FormData();
      const fileName = file.name || `avatar_${Date.now()}.png`;
      // 创建文件对象
      const fileObj = new File([file.blob], fileName, { type: file.type || 'image/png' });
      formData.append('avatarfile', fileObj);

      // 使用fetch API上传
      fetch('http://123.249.36.252:8082/system/user/profile/avatar', {
        method: 'POST',
        headers: {
          'Authorization': token
        },
        body: formData
      })
        .then(response => response.json())
        .then(result => {
          console.log('H5环境上传结果:', result);
          resolve(result);
        })
        .catch(error => {
          console.error('H5环境上传失败:', error);
          reject(error);
        });

      return;
    }
    // #endif

    // 非H5环境或不是blob对象，使用普通上传
    uni.uploadFile({
      url: 'http://123.249.36.252:8082/system/user/profile/avatar',
      filePath: file.path,
      name: 'avatarfile',
      header: {
        'Authorization': token
      },
      success: (uploadFileRes) => {
        try {
          console.log('上传响应:', uploadFileRes);
          const result = JSON.parse(uploadFileRes.data)
          resolve(result)
        } catch (e) {
          console.error('解析上传响应失败:', e);
          reject(e);
        }
      },
      fail: (error) => {
        console.error('上传请求失败:', error);
        reject(error)
      }
    })
  })
}
