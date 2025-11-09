from selenium import webdriver
from selenium.webdriver.edge.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time
import sys
import io

# 设置输出编码为 UTF-8
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

# 设置 Edge 浏览器的无头模式
edge_options = Options()
edge_options.add_argument("--headless=new")  # 启用无头模式
edge_options.add_argument("--disable-gpu")   # 禁用 GPU 加速（无头模式下需要）
edge_options.add_argument("--window-size=1920x1080")  # 设置窗口大小

# 启动 Edge 浏览器
driver = webdriver.Edge(options=edge_options)

# 访问网页
driver.get("http://www.nongye.cnki.net/index.aspx")

text = []  # 用于存储链接

# 打印页面标题
print(driver.title)

# 等待元素出现在 DOM 中
try:
    # 使用显式等待查找元素
    element = WebDriverWait(driver, 10).until(
        EC.presence_of_element_located((By.CSS_SELECTOR, "ul.list_l.newsList"))
    )
    print(element)  # 打印整个 ul 元素

    # 获取 ul 元素下的所有 li 子元素
    li_elements = element.find_elements(By.TAG_NAME, "li")
    array = []  # 用于存储链接
    for li in li_elements:
        a_element = li.find_element(By.TAG_NAME, "a")
        href_value = a_element.get_attribute("href")
        array.append(href_value)
        print(href_value)
        print(li.text)

except Exception as e:
    print(f"Error: {e}")

# 等待几秒
time.sleep(3)

# 关闭第一个浏览器实例
driver.quit()

# 遍历数组中的链接并访问每个链接
for url in array:
    # 启动新的浏览器实例
    driver2 = webdriver.Edge(options=edge_options)
    driver2.get(url)

    try:
        # 使用显式等待查找 div 元素
        div_element = WebDriverWait(driver2, 10).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "div.txt"))
        )
        text.append(div_element.text)
        # 打印 div 元素的 HTML 内容
        print(div_element.get_attribute("innerHTML"))

    except Exception as e:
        print(f"Error: {e}")

    # 等待几秒
    time.sleep(3)

    # 关闭当前浏览器实例
    driver2.quit()

print("Script completed successfully")
exit(0)