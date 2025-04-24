import { BrowserRouter as Router, Routes, useLocation } from 'react-router-dom';
import { Route } from 'react-router-dom'
import './App.css'
import Home from './views/home/index.jsx';
import Time from './views/time/index.jsx';
import Works from './views/works/index.jsx';
import Experiment from './views/experiment/index.jsx';
import Effect from './views/effect/index.jsx';
import Visualization from './views/visualization/index.jsx';
import Welcome from './components/welcome';
import AiIndex from './components/ai/aiIndex';
import Music from '@/components/music/index.jsx';
import NavIndex from './components/nav/navIndex';
import { useTransition, animated } from '@react-spring/web';



const AnimatedRoutes = () => {
  const location = useLocation();

  const getTransitionProps = (path) => {
    switch (path) {
      case '/':
        return {
          from: { opacity: 0, transform: 'scale(0.9)' },
          enter: { opacity: 1, transform: 'scale(1)' },
          leave: { opacity: 0, transform: 'scale(1.1)' }
        };
      case '/home':
        return {
          from: { opacity: 0, transform: 'translateY(100px)' },
          enter: { opacity: 1, transform: 'translateY(0)' },
          leave: { opacity: 0, transform: 'translateY(-100px)' }
        };
      case '/time':
        return {
          from: { opacity: 0, transform: 'translateX(100px)' },
          enter: { opacity: 1, transform: 'translateX(0)' },
          leave: { opacity: 0, transform: 'translateX(-100px)' }
        };
      case '/works':
        return {
          from: { opacity: 0, transform: 'rotate(10deg)' },
          enter: { opacity: 1, transform: 'rotate(0deg)' },
          leave: { opacity: 0, transform: 'rotate(-10deg)' }
        };
      case '/experiment':
        return {
          from: { opacity: 0, transform: 'scale(1.1)' },
          enter: { opacity: 1, transform: 'scale(1)' },
          leave: { opacity: 0, transform: 'scale(0.9)' }
        };
      case '/effect':
        return {
          from: { opacity: 0, transform: 'translateY(-100px)' },
          enter: { opacity: 1, transform: 'translateY(0)' },
          leave: { opacity: 0, transform: 'translateY(100px)' }
        };
      case '/visualization':
        return {
          from: { opacity: 0, transform: 'translateX(-100px)' },
          enter: { opacity: 1, transform: 'translateX(0)' },
          leave: { opacity: 0, transform: 'translateX(100px)' }
        };
      default:
        return {
          from: { opacity: 0 },
          enter: { opacity: 1 },
          leave: { opacity: 0 }
        };
    }
  };

  const transitions = useTransition(location, {
    keys: location.pathname,
    ...getTransitionProps(location.pathname)
  });

  return transitions((style, item) => (
    <animated.div style={style}>
      <Routes location={item}>
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/time" element={<Time />} />
        <Route path="/works" element={<Works />} />
        <Route path="/experiment" element={<Experiment />} />
        <Route path="/effect" element={<Effect />} />
        <Route path="/visualization" element={<Visualization />} />
      </Routes>
    </animated.div>
  ));
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const location = useLocation();

  return (
    <>
      {location.pathname !== '/' && location.pathname !== '/visualization' && <NavIndex />}
      <AnimatedRoutes />
      {location.pathname !== '/' && <AiIndex />}
      {location.pathname !== '/' && <Music />}
    </>
  );
}

export default App
