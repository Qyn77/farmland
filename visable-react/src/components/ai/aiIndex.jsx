import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import styles from './aiIndex.module.less';

const AiIndex = () => {
  // 状态管理
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "你好！我是小墨，有什么可以帮您的？", sender: "ai" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(false);
  const chatBodyRef = useRef(null);
  const inputRef = useRef(null);

  // 处理发送消息
  const handleSendMessage = async () => {
    if (inputValue.trim() === '') return;

    // 添加用户消息
    const newUserMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user"
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // 调用OpenRouter API获取AI回复
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": "Bearer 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",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          "model": "google/gemma-3-27b-it:free",
          "messages": [
            // 将历史消息格式化为API所需格式
            ...messages.map(msg => ({
              "role": msg.sender === "user" ? "user" : "assistant",
              "content": msg.text
            })),
            {
              "role": "user",
              "content": inputValue
            }
          ]
        })
      });

      if (!response.ok) {
        throw new Error(`API请求失败: ${response.status}`);
      }

      const data = await response.json();
      console.log("API Response:", data);

      // 添加AI回复消息
      const aiResponse = data.choices[0].message.content;
      const newAiMessage = {
        id: messages.length + 2,
        text: aiResponse,
        sender: "ai"
      };

      setMessages(prev => [...prev, newAiMessage]);
    } catch (error) {
      console.error("Error:", error);
      // 添加错误提示
      const errorMessage = {
        id: messages.length + 2,
        text: `抱歉，请求出错: ${error.message}`,
        sender: "ai"
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // 处理按键事件（Enter发送）
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // 处理对话框拖动
  const handleDragStart = () => {
    if (!isDragging) setIsDragging(true);
  };

  const handleDragEnd = (event, info) => {
    setIsDragging(false);
    // 更新位置，确保不会超出屏幕边界
    const newX = Math.max(0, Math.min(window.innerWidth - 400, position.x + info.offset.x));
    const newY = Math.max(0, Math.min(window.innerHeight - 500, position.y + info.offset.y));
    setPosition({ x: newX, y: newY });
  };

  // 聊天区域滚动到底部
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages]);

  // 打开对话框时自动聚焦输入框
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // 自定义Markdown组件样式
  const MarkdownComponents = {
    // 自定义代码块样式
    code({ node, inline, className, children, ...props }) {
      const customClassName = inline ? styles.inlineCode : styles.codeBlock;
      return (
        <code className={`${styles.markdownCode} ${customClassName}`} {...props}>
          {children}
        </code>
      );
    },
    // 自定义表格样式
    table({ node, className, children, ...props }) {
      return (
        <div className={styles.tableContainer}>
          <table className={styles.markdownTable} {...props}>
            {children}
          </table>
        </div>
      );
    },
    // 自定义链接样式
    a({ node, className, children, ...props }) {
      return (
        <a className={styles.markdownLink} target="_blank" rel="noopener noreferrer" {...props}>
          {children}
        </a>
      );
    }
  };

  return (
    <div className={styles.aiAssistant}>
      {/* 悬浮按钮 */}
      <motion.button
        className={styles.floatingButton}
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          boxShadow: isOpen
            ? "0px 0px 0px rgba(101, 67, 33, 0)"
            : ["0px 0px 0px rgba(101, 67, 33, 0.2)", "0px 0px 20px rgba(101, 67, 33, 0.4)", "0px 0px 0px rgba(101, 67, 33, 0.2)"]
        }}
        transition={{
          boxShadow: {
            repeat: Infinity,
            duration: 2,
          }
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 13.5997 2.37562 15.1116 3.04346 16.4525C3.22094 16.8088 3.28001 17.2161 3.17712 17.6006L2.58151 19.8267C2.32295 20.793 3.20701 21.677 4.17335 21.4185L6.39939 20.8229C6.78393 20.72 7.19121 20.7791 7.54753 20.9565C8.88837 21.6244 10.4003 22 12 22Z" stroke="#F5F5DC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 12H8.01" stroke="#F5F5DC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 12H12.01" stroke="#F5F5DC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 12H16.01" stroke="#F5F5DC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.button>

      {/* 对话框 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.chatContainer}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            drag
            dragMomentum={false}
            dragConstraints={{
              left: -window.innerWidth * 0.7,
              right: window.innerWidth * 0,
              top: -window.innerHeight * 0.22,
              bottom: window.innerHeight * 0.14
            }}
            dragElastic={0.1}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            style={{ x: position.x, y: position.y }}
          >
            {/* 标题栏 */}
            <div
              className={styles.chatHeader}
              onMouseDown={handleDragStart}
            >
              <h3>智慧墨客</h3>
              <button
                className={styles.closeButton}
                onClick={() => setIsOpen(false)}
              >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            {/* 消息区域 */}
            <div className={styles.chatBody} ref={chatBodyRef}>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`${styles.message} ${styles[message.sender]}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {message.sender === 'ai' && (
                    <div className={styles.avatarContainer}>
                      <div className={styles.avatar}>墨</div>
                    </div>
                  )}
                  <div className={styles.messageContent}>
                    {message.sender === 'ai' ? (
                      <div className={styles.markdown}>
                        <ReactMarkdown
                          rehypePlugins={[rehypeRaw]}
                          remarkPlugins={[remarkGfm]}
                          components={MarkdownComponents}
                        >
                          {message.text}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <p>{message.text}</p>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* 加载指示器 */}
              {isLoading && (
                <motion.div
                  className={`${styles.message} ${styles.ai}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={styles.avatarContainer}>
                    <div className={styles.avatar}>墨</div>
                  </div>
                  <div className={styles.messageContent}>
                    <div className={styles.typingIndicator}>
                      思索中
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* 输入区域 */}
            <div className={styles.chatFooter}>
              <div className={styles.chatInputContainer}>
                <textarea
                  placeholder="请阐述您的疑问..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  ref={inputRef}
                  className={styles.chatInput}
                  disabled={isLoading}>
                </textarea>
              </div>


              <button
                className={styles.sendButton}
                onClick={handleSendMessage}
                disabled={inputValue.trim() === '' || isLoading}
              >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AiIndex;
