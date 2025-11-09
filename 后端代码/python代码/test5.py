import cv2
import os
from PIL import Image
import numpy as np

# 设置图片和视频的路径
image_folder = r'D:\压缩包\Insect_Detect_detection.v5-insect_detect_raw_4k.yolov5pytorch\test\images'  # 存放图片的文件夹路径
video_name = 'output_video3.mp4'  # 输出视频的文件名

# 检查图片文件夹是否存在
if not os.path.exists(image_folder):
    print(f"图片文件夹不存在：{image_folder}")
    exit()

# 获取图片列表并按顺序排序
images = [img for img in os.listdir(image_folder) if img.endswith(".png") or img.endswith(".jpg")]
images.sort()  # 确保图片按顺序排列

if not images:
    print("图片文件夹中没有找到任何图片")
    exit()

# 读取第一张图片以获取帧的大小
first_image_path = os.path.join(image_folder, images[0])
first_image_path = first_image_path.replace('/', '\\')  # 确保路径使用反斜杠

# 检查文件是否存在
if not os.path.exists(first_image_path):
    print(f"第一张图片不存在：{first_image_path}")
    exit()

# 尝试使用 PIL 读取图片
try:
    pil_image = Image.open(first_image_path)
    pil_image.verify()  # 验证图片是否可读
    pil_image = Image.open(first_image_path)
    frame = np.array(pil_image)
    frame = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)
except Exception as e:
    print(f"无法读取第一张图片：{first_image_path}")
    print(f"错误信息：{e}")
    exit()

# 调整帧大小为 640x640
frame = cv2.resize(frame, (640, 640), interpolation=cv2.INTER_AREA)
# 归一化到 [0, 1]
frame = frame.astype(np.float32) / 255.0
# 调整维度顺序为 [C, H, W]
frame = np.transpose(frame, (2, 0, 1))
# 添加批处理维度
frame = np.expand_dims(frame, axis=0)

# 定义视频编码格式和帧率
fourcc = cv2.VideoWriter_fourcc(*'mp4v')  # MP4格式的编码
video = cv2.VideoWriter(video_name, fourcc, 20, (640, 640))  # 帧率为20，大小为640x640

# 将每张图片写入视频
for image in images:
    img_path = os.path.join(image_folder, image)
    img_path = img_path.replace('/', '\\')  # 确保路径使用反斜杠

    # 检查文件是否存在
    if not os.path.exists(img_path):
        print(f"图片不存在：{img_path}")
        continue

    # 尝试使用 PIL 读取图片
    try:
        pil_image = Image.open(img_path)
        pil_image.verify()  # 验证图片是否可读
        pil_image = Image.open(img_path)
        frame = np.array(pil_image)
        frame = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)
    except Exception as e:
        print(f"无法读取图片：{img_path}")
        print(f"错误信息：{e}")
        continue

    # 调整帧大小为 640x640
    frame = cv2.resize(frame, (640, 640), interpolation=cv2.INTER_AREA)
    # 归一化到 [0, 1]
    frame = frame.astype(np.float32) / 255.0
    # 调整维度顺序为 [C, H, W]
    frame = np.transpose(frame, (2, 0, 1))
    # 添加批处理维度
    frame = np.expand_dims(frame, axis=0)

    # 写入视频
    video.write((frame.squeeze(0).transpose(1, 2, 0) * 255).astype(np.uint8))

# 释放视频对象
video.release()

print("视频创建完成！")