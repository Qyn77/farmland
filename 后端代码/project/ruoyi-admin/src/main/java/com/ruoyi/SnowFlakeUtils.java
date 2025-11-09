package com.ruoyi;

/**
 * 雪花算法生成类
 */
public class SnowFlakeUtils {
    // 定义雪花ID的各部分位数
    private static final long timeStampBits = 41L;
    private static final long idBits = 10L;
    private static final long sequenceBits = 12L;
    // 定义起始时间戳
    private static final long start = 1288834974657L;
    // 定义最大取值范围
    private static final long maxId = (1L << idBits) - 1;
    private static final long maxSequence = (1L << sequenceBits) - 1;
    // 定义偏移量
    private static final long timeStampShift = idBits + sequenceBits;
    private static final long idShift = sequenceBits;
    private final long nodeId;
    private long lastTimestamp = -1L;
    private long sequence = 0L;

    public SnowFlakeUtils(long nodeId) {
        if (nodeId < 0 || nodeId > maxId) {
            throw new IllegalArgumentException("Invalid node id");
        }
        this.nodeId = nodeId;
    }

    public synchronized long generateId() {
        long currentTimestamp = timestamp();
        if (currentTimestamp < lastTimestamp) {
            throw new IllegalStateException("Clock moved backwards");
        }
        if (currentTimestamp == lastTimestamp) {
            sequence = (sequence + 1) & maxSequence;
            if (sequence == 0) {
                currentTimestamp = untilNextMillis(lastTimestamp);
            }
        } else {
            sequence = 0L;
        }
        lastTimestamp = currentTimestamp;
        return ((currentTimestamp - start) << timeStampShift) | (nodeId << idShift) | sequence;
    }

    private long timestamp() {
        return System.currentTimeMillis();
    }


    private long untilNextMillis(long lastTimestamp) {
        long currentTimestamp = timestamp();
        while (currentTimestamp <= lastTimestamp) {
            currentTimestamp = timestamp();
        }
        return currentTimestamp;
    }
}
