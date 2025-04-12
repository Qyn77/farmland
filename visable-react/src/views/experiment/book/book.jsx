import { useState } from 'react';
import { DndContext, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove } from '@dnd-kit/sortable';
import './book.module.css';

// 解题步骤组件
function SortableStep( id, text ) {
  // 实现拖拽逻辑（此处需配合@dnd-kit组件）
  return <div className="step-card">{text}</div>;
}

// 可视化组件
function Visualization( days) {
  return (
    <svg width="400" height="100">
      <line x1="0" y1="50" x2="400" y2="50" stroke="#999" />
      <circle cx={400 * (1 - days / 9)} cy="50" r="8" fill="#f40" /> {/* 雁 */}
      <circle cx={400 * (days / 7)} cy="50" r="8" fill="#08f" /> {/* 凫 */}
    </svg>
  );
}

export default function NineChapterSolver() {
  // 拖拽步骤管理
  const [steps, setSteps] = useState([
    { id: '1', text: '设总路程为公分母', correctPos: 0 },
    { id: '2', text: '计算凫雁速度', correctPos: 1 },
    { id: '3', text: '计算相遇时间', correctPos: 2 }
  ]);

  // 填空答案管理
  const [answers, setAnswers] = useState({
    distance: '',
    speed1: '',
    speed2: '',
    days: ''
  });

  // 反馈信息
  const [feedback, setFeedback] = useState('');

  // 验证步骤顺序
  const validateSteps = () => {
    const correct = steps.every((step, index) => step.correctPos === index);
    setFeedback(correct ? "步骤正确！请继续计算" : "步骤顺序有误，请再试试");
  };

  // 处理拖拽结束
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setSteps((items) => {
        const oldIndex = items.findIndex(i => i.id === active.id);
        const newIndex = items.findIndex(i => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
    validateSteps();
  };

  // 验证数值答案
  const validateAnswer = () => {
    const { distance, speed1, speed2, days } = answers;
    const expectedDays = 63 / 16; // 63/16 = 3.9375

    const isValid =
      distance === '1' &&
      speed1 === '1/7' &&
      speed2 === '1/9' &&
      (parseFloat(days) === expectedDays || days === '63/16');

    setFeedback(isValid ? "🎉 答案正确！" : "❌ 答案有误，请再检查");
  };

  return (
    <div className="solver-container">
      <h2>凫雁相逢问题解法</h2>
      <p>今有凫起南海七日至北海，雁起北海九日至南海，今凫雁俱起，问何日相逢？</p>

      <div className="interactive-section">
        <DndContext onDragEnd={handleDragEnd}>
          <SortableContext items={steps}>
            {steps.map((step) => (
              <SortableStep key={step.id} id={step.id} text={step.text} />
            ))}
          </SortableContext>
        </DndContext>

        <div className="calculation-form">
          <label>总路程 = <input
            value={answers.distance}
            onChange={(e) => setAnswers({ ...answers, distance: e.target.value })}
          /></label>

          <label>凫日行 = <input
            value={answers.speed1}
            onChange={(e) => setAnswers({ ...answers, speed1: e.target.value })}
          /></label>

          <label>雁日行 = <input
            value={answers.speed2}
            onChange={(e) => setAnswers({ ...answers, speed2: e.target.value })}
          /></label>

          <label>相遇时间 = <input
            value={answers.days}
            onChange={(e) => setAnswers({ ...answers, days: e.target.value })}
          /></label>

          <button onClick={validateAnswer}>验证答案</button>
        </div>

        <Visualization days={parseFloat(answers.days) || 0} />
      </div>

      {feedback && <div className="feedback">{feedback}</div>}
    </div>
  );
}