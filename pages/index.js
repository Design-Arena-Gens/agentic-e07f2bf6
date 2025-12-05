import { useState } from 'react'
import styles from '../styles/Home.module.css'

export default function Home() {
  const [activeDemo, setActiveDemo] = useState(null)

  const transitions = [
    {
      id: 'morphing-blob',
      name: 'Morphing Blob Transition',
      description: 'Organic, fluid blob shapes that morph between states with SVG filters creating a liquid effect.',
      difficulty: 'Advanced'
    },
    {
      id: 'liquid-distortion',
      name: 'Liquid Distortion Wave',
      description: 'CSS-based wave distortion that creates a rippling liquid effect on hover with backdrop filters.',
      difficulty: 'Intermediate'
    },
    {
      id: 'gooey-menu',
      name: 'Gooey Menu Effect',
      description: 'SVG filter-based gooey effect where elements merge and separate like liquid droplets.',
      difficulty: 'Advanced'
    },
    {
      id: 'liquid-button',
      name: 'Liquid Fill Button',
      description: 'Button with liquid filling animation that flows smoothly using CSS animations and clip-path.',
      difficulty: 'Intermediate'
    },
    {
      id: 'viscous-cursor',
      name: 'Viscous Cursor Trail',
      description: 'Mouse trail with liquid-like viscosity effect using delayed SVG filters.',
      difficulty: 'Advanced'
    },
    {
      id: 'liquid-loader',
      name: 'Liquid Loading Animation',
      description: 'Smooth liquid wave loading animation with gradient and blur effects.',
      difficulty: 'Beginner'
    },
    {
      id: 'elastic-modal',
      name: 'Elastic Modal Transition',
      description: 'Modal with elastic liquid-like entry animation using custom cubic-bezier curves.',
      difficulty: 'Intermediate'
    },
    {
      id: 'liquid-card',
      name: 'Liquid Hover Card',
      description: 'Card with liquid gradient background that shifts smoothly on hover.',
      difficulty: 'Beginner'
    }
  ]

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>
            <span className={styles.liquidText}>Premium Liquid Transitions</span>
          </h1>
          <p className={styles.subtitle}>
            Elite collection of fluid animations that elevate web experiences
          </p>
        </div>
      </header>

      <main className={styles.main}>
        {transitions.map((transition) => (
          <section key={transition.id} className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>{transition.name}</h2>
              <span className={styles.difficulty}>{transition.difficulty}</span>
            </div>
            <p className={styles.description}>{transition.description}</p>

            <div className={styles.demoContainer}>
              <Demo id={transition.id} />
            </div>

            <div className={styles.codeSection}>
              <button
                className={styles.codeToggle}
                onClick={() => setActiveDemo(activeDemo === transition.id ? null : transition.id)}
              >
                {activeDemo === transition.id ? '− Hide Code' : '+ Show Code'}
              </button>
              {activeDemo === transition.id && (
                <CodeBlock id={transition.id} />
              )}
            </div>
          </section>
        ))}
      </main>

      <footer className={styles.footer}>
        <p>Premium Liquid Transitions Collection © 2024</p>
      </footer>
    </div>
  )
}

function Demo({ id }) {
  switch (id) {
    case 'morphing-blob':
      return <MorphingBlobDemo />
    case 'liquid-distortion':
      return <LiquidDistortionDemo />
    case 'gooey-menu':
      return <GooeyMenuDemo />
    case 'liquid-button':
      return <LiquidButtonDemo />
    case 'viscous-cursor':
      return <ViscousCursorDemo />
    case 'liquid-loader':
      return <LiquidLoaderDemo />
    case 'elastic-modal':
      return <ElasticModalDemo />
    case 'liquid-card':
      return <LiquidCardDemo />
    default:
      return null
  }
}

function MorphingBlobDemo() {
  return (
    <div className={styles.morphingBlobDemo}>
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8" result="goo" />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#667eea" />
            <stop offset="100%" stopColor="#764ba2" />
          </linearGradient>
        </defs>
        <g filter="url(#goo)">
          <circle className={styles.blob1} cx="100" cy="100" r="40" fill="url(#gradient1)" />
          <circle className={styles.blob2} cx="100" cy="100" r="35" fill="url(#gradient1)" />
          <circle className={styles.blob3} cx="100" cy="100" r="30" fill="url(#gradient1)" />
        </g>
      </svg>
    </div>
  )
}

function LiquidDistortionDemo() {
  return (
    <div className={styles.liquidDistortionDemo}>
      <div className={styles.liquidBox}>
        <div className={styles.liquidWave}></div>
        <span className={styles.liquidText}>Hover Me</span>
      </div>
    </div>
  )
}

function GooeyMenuDemo() {
  const [active, setActive] = useState(false)

  return (
    <div className={styles.gooeyMenuDemo}>
      <svg style={{ display: 'none' }}>
        <defs>
          <filter id="gooey-menu">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
          </filter>
        </defs>
      </svg>
      <div className={`${styles.gooeyMenu} ${active ? styles.active : ''}`}>
        <div className={styles.menuToggle} onClick={() => setActive(!active)}>
          +
        </div>
        <div className={styles.menuItem} style={{ '--i': 1 }}>1</div>
        <div className={styles.menuItem} style={{ '--i': 2 }}>2</div>
        <div className={styles.menuItem} style={{ '--i': 3 }}>3</div>
        <div className={styles.menuItem} style={{ '--i': 4 }}>4</div>
      </div>
    </div>
  )
}

function LiquidButtonDemo() {
  return (
    <div className={styles.liquidButtonDemo}>
      <button className={styles.liquidBtn}>
        <span className={styles.liquidBtnText}>Click Me</span>
        <div className={styles.liquidFill}></div>
      </button>
    </div>
  )
}

function ViscousCursorDemo() {
  const [dots, setDots] = useState([])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setDots(prev => [...prev.slice(-15), { x, y, id: Date.now() }])
  }

  return (
    <div className={styles.viscousCursorDemo} onMouseMove={handleMouseMove}>
      <svg viewBox="0 0 600 300" className={styles.cursorSvg}>
        <defs>
          <filter id="viscous">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="goo" />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
        <g filter="url(#viscous)">
          {dots.map((dot, i) => (
            <circle
              key={dot.id}
              cx={dot.x}
              cy={dot.y}
              r={20 - i}
              fill="#f093fb"
              opacity={1 - i * 0.05}
            />
          ))}
        </g>
      </svg>
      <p className={styles.cursorText}>Move your cursor here</p>
    </div>
  )
}

function LiquidLoaderDemo() {
  return (
    <div className={styles.liquidLoaderDemo}>
      <div className={styles.liquidLoader}>
        <div className={styles.wave}></div>
      </div>
    </div>
  )
}

function ElasticModalDemo() {
  const [show, setShow] = useState(false)

  return (
    <div className={styles.elasticModalDemo}>
      <button className={styles.openModalBtn} onClick={() => setShow(true)}>
        Open Modal
      </button>
      {show && (
        <div className={styles.modalOverlay} onClick={() => setShow(false)}>
          <div className={styles.elasticModal} onClick={(e) => e.stopPropagation()}>
            <h3>Elastic Modal</h3>
            <p>This modal has a liquid-elastic entry animation</p>
            <button onClick={() => setShow(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  )
}

function LiquidCardDemo() {
  return (
    <div className={styles.liquidCardDemo}>
      <div className={styles.liquidCard}>
        <div className={styles.cardGradient}></div>
        <div className={styles.cardContent}>
          <h3>Liquid Card</h3>
          <p>Hover to see the gradient flow</p>
        </div>
      </div>
    </div>
  )
}

function CodeBlock({ id }) {
  const codeExamples = {
    'morphing-blob': {
      html: `<svg viewBox="0 0 200 200">
  <defs>
    <filter id="goo">
      <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
      <feColorMatrix in="blur" mode="matrix"
        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8" result="goo" />
      <feBlend in="SourceGraphic" in2="goo" />
    </filter>
  </defs>
  <g filter="url(#goo)">
    <circle class="blob1" cx="100" cy="100" r="40" fill="#667eea" />
    <circle class="blob2" cx="100" cy="100" r="35" fill="#667eea" />
    <circle class="blob3" cx="100" cy="100" r="30" fill="#667eea" />
  </g>
</svg>`,
      css: `.blob1 {
  animation: morph1 4s ease-in-out infinite;
}
.blob2 {
  animation: morph2 4s ease-in-out infinite;
}
.blob3 {
  animation: morph3 4s ease-in-out infinite;
}

@keyframes morph1 {
  0%, 100% { cx: 100; cy: 100; r: 40; }
  33% { cx: 130; cy: 90; r: 45; }
  66% { cx: 70; cy: 110; r: 38; }
}
@keyframes morph2 {
  0%, 100% { cx: 100; cy: 100; r: 35; }
  33% { cx: 75; cy: 120; r: 40; }
  66% { cx: 125; cy: 80; r: 33; }
}
@keyframes morph3 {
  0%, 100% { cx: 100; cy: 100; r: 30; }
  33% { cx: 110; cy: 70; r: 35; }
  66% { cx: 90; cy: 130; r: 28; }
}`
    },
    'liquid-distortion': {
      html: `<div class="liquid-box">
  <div class="liquid-wave"></div>
  <span>Hover Me</span>
</div>`,
      css: `.liquid-box {
  position: relative;
  width: 200px;
  height: 200px;
  overflow: hidden;
  border-radius: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.liquid-wave {
  position: absolute;
  inset: -10px;
  background: radial-gradient(circle, rgba(255,255,255,0.3), transparent);
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.liquid-box:hover .liquid-wave {
  transform: scale(1.5) rotate(45deg);
  filter: blur(20px);
}`
    },
    'gooey-menu': {
      html: `<svg style="display: none">
  <defs>
    <filter id="gooey-menu">
      <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
      <feColorMatrix in="blur" mode="matrix"
        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
      <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
    </filter>
  </defs>
</svg>
<div class="gooey-menu">
  <div class="menu-toggle">+</div>
  <div class="menu-item">1</div>
  <div class="menu-item">2</div>
  <div class="menu-item">3</div>
</div>`,
      css: `.gooey-menu {
  filter: url(#gooey-menu);
  position: relative;
}

.menu-toggle {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #667eea;
  transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.menu-item {
  position: absolute;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #764ba2;
  transition: transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  transform: translate(0, 0);
}

.gooey-menu.active .menu-item:nth-child(2) { transform: translate(0, -80px); }
.gooey-menu.active .menu-item:nth-child(3) { transform: translate(60px, -60px); }
.gooey-menu.active .menu-item:nth-child(4) { transform: translate(80px, 0); }`
    },
    'liquid-button': {
      html: `<button class="liquid-btn">
  <span>Click Me</span>
  <div class="liquid-fill"></div>
</button>`,
      css: `.liquid-btn {
  position: relative;
  padding: 15px 40px;
  border: 2px solid #667eea;
  background: transparent;
  overflow: hidden;
  border-radius: 50px;
}

.liquid-fill {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 0;
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
  transition: height 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 50%;
  transform: translateY(50%);
}

.liquid-btn:hover .liquid-fill {
  height: 200%;
}`
    },
    'viscous-cursor': {
      html: `<svg viewBox="0 0 600 300">
  <defs>
    <filter id="viscous">
      <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
      <feColorMatrix in="blur" mode="matrix"
        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="goo" />
      <feBlend in="SourceGraphic" in2="goo" />
    </filter>
  </defs>
  <g filter="url(#viscous)">
    <circle class="cursor-dot" cx="0" cy="0" r="20" fill="#f093fb" />
  </g>
</svg>`,
      css: `let dots = [];
document.addEventListener('mousemove', (e) => {
  dots.push({ x: e.clientX, y: e.clientY });
  dots = dots.slice(-16);

  dots.forEach((dot, i) => {
    const element = document.querySelectorAll('.cursor-dot')[i];
    if (element) {
      element.setAttribute('cx', dot.x);
      element.setAttribute('cy', dot.y);
      element.setAttribute('opacity', 1 - i * 0.06);
    }
  });
});`
    },
    'liquid-loader': {
      html: `<div class="liquid-loader">
  <div class="wave"></div>
</div>`,
      css: `.liquid-loader {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  position: relative;
  background: rgba(102, 126, 234, 0.1);
}

.wave {
  position: absolute;
  width: 200px;
  height: 200px;
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
  border-radius: 40%;
  animation: wave 3s ease-in-out infinite;
}

@keyframes wave {
  0% { transform: translate(-50%, 100%) rotate(0deg); }
  50% { transform: translate(-50%, -50%) rotate(180deg); }
  100% { transform: translate(-50%, 100%) rotate(360deg); }
}`
    },
    'elastic-modal': {
      html: `<div class="modal-overlay">
  <div class="elastic-modal">
    <h3>Elastic Modal</h3>
    <p>Content here</p>
  </div>
</div>`,
      css: `.elastic-modal {
  animation: elasticEntry 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@keyframes elasticEntry {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  50% {
    transform: scale(1.1);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.modal-overlay {
  backdrop-filter: blur(10px);
  animation: fadeIn 0.3s ease;
}`
    },
    'liquid-card': {
      html: `<div class="liquid-card">
  <div class="card-gradient"></div>
  <div class="card-content">
    <h3>Liquid Card</h3>
    <p>Hover to see the gradient flow</p>
  </div>
</div>`,
      css: `.liquid-card {
  position: relative;
  width: 300px;
  height: 200px;
  border-radius: 20px;
  overflow: hidden;
}

.card-gradient {
  position: absolute;
  inset: -50%;
  background: linear-gradient(45deg,
    #667eea, #764ba2, #f093fb, #4facfe, #667eea);
  background-size: 400% 400%;
  animation: liquidGradient 3s ease infinite;
}

@keyframes liquidGradient {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.liquid-card:hover .card-gradient {
  animation-duration: 1.5s;
}`
    }
  }

  const code = codeExamples[id]

  return (
    <div className={styles.codeBlock}>
      {code.html && (
        <div className={styles.codeSection}>
          <div className={styles.codeLabel}>HTML</div>
          <pre className={styles.code}>{code.html}</pre>
        </div>
      )}
      {code.css && (
        <div className={styles.codeSection}>
          <div className={styles.codeLabel}>{code.css.includes('document') ? 'JAVASCRIPT' : 'CSS'}</div>
          <pre className={styles.code}>{code.css}</pre>
        </div>
      )}
    </div>
  )
}
