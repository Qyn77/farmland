import React, { useState, useEffect, useRef } from 'react';
import styles from './index.module.css';

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.1);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);
  const [isVolumeExpanded, setIsVolumeExpanded] = useState(false); // 新增展开状态
  const [isCollapsed, setIsCollapsed] = useState(false); // 新增折叠状态
  // 新增展开/收起切换逻辑
  const toggleVolumeExpand = () => {
    setIsVolumeExpanded(!isVolumeExpanded);
  };
  // 新增折叠/展开切换
  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
    if (isCollapsed) setIsVolumeExpanded(false); // 展开时保持音量控制收起
  };
  // 初始化音频
  useEffect(() => {
    audioRef.current = new Audio('/music.mp3');
    audioRef.current.volume = volume;
    audioRef.current.loop = true;

    // 尝试自动播放
    const tryAutoPlay = async () => {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (err) {
        console.log('自动播放被阻止，需要用户交互');
      }
    };
    tryAutoPlay();

    return () => {
      audioRef.current.pause();
      audioRef.current = null;
    };
  }, []);

  // 播放/暂停切换
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();

    }
    setIsPlaying(!isPlaying);
  };

  // 音量调节
  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
    if (isMuted) setIsMuted(false);
  };

  // 静音切换
  const toggleMute = () => {
    if (isMuted) {
      audioRef.current.volume = volume;
    } else {
      audioRef.current.volume = 0;
    }
    setIsMuted(!isMuted);
  };

  // 渲染音符动画
  const renderNotes = () => {
    return Array.from({ length: 3 }).map((_, index) => (
      <span
        key={index}
        className={`${styles.note} ${isPlaying ? styles.animate : ''}`}
        style={{ '--i': index }}
      />
    ));
  };

  return (
    <div className={`${styles.container} ${isCollapsed ? styles.collapsed : ''}`}>
      {/* 新增折叠箭头 */}
      <div
        className={`${styles.collapseArrow} ${isCollapsed ? styles.rotateArrow : ''}`}
        onClick={toggleCollapse}
      >
        <svg t="1742470822745" className={styles.icon} viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7883" width="32" height="32"><path d="M817.664 512l-264.832-264.832-60.330667 60.330667L697.002667 512l-204.501334 204.501333 60.330667 60.330667L817.664 512z m-241.066667 0L311.765333 247.168 251.434667 307.498667 455.936 512l-204.501333 204.501333 60.330666 60.330667L576.597333 512z" fill="#000000" p-id="7884"></path></svg>
      </div>
      {/* 音符动画 */}
      <div className={styles.notes}>{renderNotes()}</div>

      {/* 播放控制按钮 */}
      <div className={styles.controls}>
        <div
          className={`${styles.playButton} ${isPlaying ? styles.pause : ''}`}
          onClick={togglePlay}
        >
          <svg className={styles.icon} viewBox="0 0 24 24">
            {isPlaying ? (
              <>
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </>
            ) : (
              <path d="M5 3l14 9-14 9V3z" />
            )}
          </svg>
        </div>

        {/* 音量控制 */}
        {/* 修改后的音量控制区域 */}
        <div className={styles.volumeContainer}>
          <div className={styles.volumeToggleGroup}>
            <button
              className={styles.muteButton}
              onClick={toggleVolumeExpand}
              aria-label={isMuted ? "取消静音" : "静音"}
            >
              {isMuted ? '🔇' : volume > 0.5 ? '🔊' : '🔉'}
            </button>
          </div>

          <div className={`${styles.volumeSliderWrapper} ${isVolumeExpanded ? styles.visible : ''}`}>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className={styles.volumeSlider}
              aria-labelledby="volume-control"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;