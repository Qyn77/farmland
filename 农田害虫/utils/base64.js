export const base64ToTempFile = async (base64, filename = "image.png") => {
  // 1. 提取MIME类型和纯Base64数据
  const matches = base64.match(/^data:(image\/\w+);base64,(.+)$/);
  if (!matches) throw new Error('Invalid Base64 format');

  const mimeType = matches[1];
  const base64Data = matches[2];
  const fileType = mimeType.split('/')[1] || 'png';

  // 2. 根据平台生成不同格式
  if (process.env.UNI_PLATFORM === 'h5') {
    // H5环境：返回标准File对象
    const blob = base64ToBlob(base64Data, mimeType);
    return new File([blob], filename, {
      type: mimeType,
      lastModified: Date.now()
    });
  } else {
    // 小程序/App环境：生成临时文件路径
    const tempFilePath = await saveBase64ToTempFile(base64Data, fileType);
    return {
      path: tempFilePath,
      size: Math.floor(base64Data.length * 0.75), // Base64大小估算
      type: 'image',
      name: filename
    };
  }
}

// 辅助函数：Base64转Blob（H5用）
export const base64ToBlob = (base64Data, mimeType) => {
  const byteCharacters = atob(base64Data);
  const byteArrays = [];
  for (let offset = 0; offset < byteCharacters.length; offset += 512) {
    const slice = byteCharacters.slice(offset, offset + 512);
    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }
    byteArrays.push(new Uint8Array(byteNumbers));
  }
  return new Blob(byteArrays, { type: mimeType });
}

// 辅助函数：保存Base64为临时文件（小程序/App用）
export const saveBase64ToTempFile = (base64Data, fileType) => {
  return new Promise((resolve, reject) => {
    // 小程序
    if (typeof wx !== 'undefined' && wx.saveFile) {
      const fs = wx.getFileSystemManager();
      const tempPath = `${wx.env.USER_DATA_PATH}/${Date.now()}.${fileType}`;
      fs.writeFile({
        filePath: tempPath,
        data: base64Data,
        encoding: 'base64',
        success: () => resolve(tempPath),
        fail: reject
      });
    }
    // App
    else if (typeof plus !== 'undefined') {
      const tempPath = `_doc/${Date.now()}.${fileType}`;
      plus.io.resolveLocalFileSystemURL('_doc', (dirEntry) => {
        dirEntry.getFile(tempPath, { create: true }, (fileEntry) => {
          fileEntry.createWriter((writer) => {
            writer.onwrite = () => resolve(`_doc/${tempPath}`);
            writer.write(base64Data);
          }, reject);
        }, reject);
      }, reject);
    }
    else {
      reject(new Error('Unsupported platform'));
    }
  });
}