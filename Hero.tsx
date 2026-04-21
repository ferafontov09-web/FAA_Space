@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --space-black: #050508;
    --deep-space: #0A0A12;
    --nebula-purple: #1A1025;
    --nebula-magenta: #2D1B4E;
    --stellar-white: #E8E6F0;
    --star-dim: #6B6880;
    --mission-gold: #C9A84C;
    --mission-gold-dim: #8B7340;
    --atmosphere-blue: #4A7FB5;
    --mars-red: #B54A4A;

    --background: 240 33% 2%;
    --foreground: 252 20% 92%;
    --card: 240 33% 4%;
    --card-foreground: 252 20% 92%;
    --popover: 240 33% 4%;
    --popover-foreground: 252 20% 92%;
    --primary: 43 52% 54%;
    --primary-foreground: 240 33% 2%;
    --secondary: 240 33% 8%;
    --secondary-foreground: 252 20% 92%;
    --muted: 240 10% 15%;
    --muted-foreground: 252 10% 46%;
    --accent: 240 33% 8%;
    --accent-foreground: 252 20% 92%;
    --destructive: 0 40% 50%;
    --destructive-foreground: 252 20% 92%;
    --border: 252 10% 20%;
    --input: 252 10% 20%;
    --ring: 43 52% 54%;
    --radius: 0.75rem;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: 'Inter', sans-serif;
    background-color: var(--space-black);
    color: var(--stellar-white);
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  * {
    @apply border-border;
  }
}

@layer components {
  .font-display {
    font-family: 'Orbitron', sans-serif;
  }

  .font-body {
    font-family: 'Inter', sans-serif;
  }

  .font-accent {
    font-family: 'Cormorant Garamond', serif;
  }
}

@layer utilities {
  .text-glow-gold {
    text-shadow: 0 0 60px rgba(201, 168, 76, 0.3), 0 0 120px rgba(45, 27, 78, 0.5);
  }

  .box-glow-gold {
    box-shadow: 0 0 20px rgba(201, 168, 76, 0.6);
  }
}

@keyframes bounce-chevron {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(8px);
  }
}

@keyframes drift1 {
  0% { transform: translate(0, 0); }
  33% { transform: translate(60px, -40px); }
  66% { transform: translate(-30px, 20px); }
  100% { transform: translate(0, 0); }
}

@keyframes drift2 {
  0% { transform: translate(0, 0); }
  33% { transform: translate(-50px, 30px); }
  66% { transform: translate(40px, -20px); }
  100% { transform: translate(0, 0); }
}

@keyframes drift3 {
  0% { transform: translate(0, 0); }
  33% { transform: translate(40px, 40px); }
  66% { transform: translate(-20px, -30px); }
  100% { transform: translate(0, 0); }
}

.animate-bounce-chevron {
  animation: bounce-chevron 2s ease-in-out infinite;
}

.animate-drift1 {
  animation: drift1 20s ease-in-out infinite alternate;
}

.animate-drift2 {
  animation: drift2 25s ease-in-out infinite alternate;
}

.animate-drift3 {
  animation: drift3 18s ease-in-out infinite alternate;
}

@media (prefers-reduced-motion: reduce) {
  .animate-bounce-chevron,
  .animate-drift1,
  .animate-drift2,
  .animate-drift3 {
    animation: none;
  }
}
