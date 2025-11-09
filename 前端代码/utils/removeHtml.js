/**
 * 去除HTML标签，只保留文本内容，并在标签之间添加换行符
 * @param {String} html - 包含HTML标签的字符串
 * @param {Number} maxLength - 可选参数，限制返回文本的最大长度
 * @returns {String} - 处理后的纯文本
 */
export function removeHtmlTags(html, maxLength) {
  if (!html) return '';

  // 替换HTML实体
  let text = html.replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");

  // 替换常见的闭合标签（如<p>、<div>、<h1>-<h6>等）为换行符
  text = text.replace(/<\/(p|div|h1|h2|h3|h4|h5|h6|li|tr|table|br|section|article)>/gi, '\n');

  // 移除所有剩余的HTML标签，保留其中的文本内容
  text = text.replace(/<[^>]*>/g, '');

  // 处理连续的换行符，将多个换行符替换为一个
  text = text.replace(/\n\s*\n/g, '\n');

  // 移除前后空白
  text = text.trim();

  // 如果指定了最大长度，则截取文本
  if (maxLength && text.length > maxLength) {
    text = text.substring(0, maxLength) + '...';
  }

  return text;
}

/**
 * 提取HTML中的纯文本，用于生成摘要
 * @param {String} html - 包含HTML标签的字符串
 * @param {Number} length - 需要的摘要长度
 * @returns {String} - 处理后的摘要文本
 */
export function generateSummary(html, length = 100) {
  return removeHtmlTags(html, length);
}

/**
 * 计算纯文本的阅读时间（估算）
 * @param {String} html - 包含HTML标签的字符串
 * @param {Number} wordsPerMinute - 每分钟阅读的字数，默认为300
 * @returns {Number} - 估计的阅读时间（分钟）
 */
export function calculateReadingTime(html, wordsPerMinute = 300) {
  const text = removeHtmlTags(html);
  const wordCount = text.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / wordsPerMinute);
  return readingTime || 1; // 至少返回1分钟
}

/**
 * 删除所有HTML标签，不添加任何换行符
 * @param {String} html - 包含HTML标签的字符串
 * @returns {String} - 处理后的纯文本，无任何HTML标签
 */
export function stripAllHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '');
}
