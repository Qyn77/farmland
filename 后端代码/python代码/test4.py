import imageio
import cv2

# 输入GIF文件路径
gif_path = "C:\\Users\\wusunhao\\Desktop\\yolov5n_tracker_episyrphus_320.gif"
# 输出MP4文件路径
output_path = "output_video2.mp4"

# 读取GIF文件
gif = imageio.get_reader(gif_path)

# 获取元数据
meta_data = gif.get_meta_data()

# 尝试从元数据中获取帧率
fps = meta_data.get('fps', None)  # 如果没有fps键，则返回None

# 如果无法从元数据中获取帧率，可以尝试以下方法
if fps is None:
    # 方法1：假设帧率是固定的，比如10fps
    fps = 10
    print("无法从元数据中获取帧率，使用默认值10fps")

# 获取第一帧的尺寸
first_frame = gif.get_next_data()
height, width, _ = first_frame.shape

# 定义视频编解码器和创建VideoWriter对象
fourcc = cv2.VideoWriter_fourcc(*'mp4v')
out = cv2.VideoWriter(output_path, fourcc, fps, (640, 640))  # 输出视频的分辨率为640x640

# 将GIF的每一帧写入视频
for frame in gif:
    # 调整大小到 640x640
    resized_frame = cv2.resize(frame, (640, 640))  # 确保图像调整到640x640
    # 将图像从RGB转换为BGR格式（OpenCV使用BGR）
    bgr_frame = cv2.cvtColor(resized_frame, cv2.COLOR_RGB2BGR)
    out.write(bgr_frame)

# 释放资源
out.release()

print("视频文件已生成：", output_path)
