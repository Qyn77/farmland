from selenium import webdriver
from selenium.webdriver.edge.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time
import sys
import json

# 设置标准输出编码为 UTF-8
sys.stdout = open(sys.stdout.fileno(), mode='w', encoding='utf8', buffering=1)

# 设置 Edge 浏览器的无头模式
edge_options = Options()
edge_options.add_argument("--headless=new")  # 启用无头模式
edge_options.add_argument("--disable-gpu")   # 禁用 GPU 加速（无头模式下需要）
edge_options.add_argument("--window-size=1920x1080")  # 设置窗口大小

# 启动 Edge 浏览器
driver = webdriver.Edge(options=edge_options)

# 访问网页
driver.get("http://www.nongye.cnki.net/index.aspx")

# 用于存储文章内容和标题
articles = []

# 等待元素出现在 DOM 中
try:
    # 使用显式等待查找元素
    element = WebDriverWait(driver, 10).until(
        EC.presence_of_element_located((By.CSS_SELECTOR, "ul.list_l.newsList"))
    )

    # 获取 ul 元素下的所有 li 子元素
    li_elements = element.find_elements(By.TAG_NAME, "li")
    for li in li_elements:
        a_element = li.find_element(By.TAG_NAME, "a")
        href_value = a_element.get_attribute("href")
        title_value = a_element.text
        articles.append({"title": title_value, "url": href_value})

except Exception as e:
    # 如果出错，返回空的 JSON 数组
    print(json.dumps([], ensure_ascii=False, indent=4))
    driver.quit()
    exit(1)

# 关闭第一个浏览器实例
driver.quit()

# 遍历数组中的链接并访问每个链接
for article in articles:
    url = article["url"]
    # 启动新的浏览器实例
    driver2 = webdriver.Edge(options=edge_options)
    driver2.get(url)

    try:
        # 使用显式等待查找 div 元素
        div_element = WebDriverWait(driver2, 10).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "div.txt"))
        )
        article["content"] = div_element.text

    except Exception as e:
        # 如果出错，将内容设置为空字符串
        article["content"] = ""

    # 关闭当前浏览器实例
    driver2.quit()

# 将爬取的内容转换为 JSON 格式并输出
print(json.dumps(articles, ensure_ascii=False, indent=4))

# 正常退出
exit(0)