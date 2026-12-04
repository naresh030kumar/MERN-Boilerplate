
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

type Particle = {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  opacity: number;
};

function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const createParticle = (): Particle => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5 + 0.7,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      opacity: Math.random() * 0.55 + 0.25,
    });

    const drawStar = (particle: Particle) => {
      ctx.save();

      ctx.translate(particle.x, particle.y);
      ctx.rotate(Math.atan2(particle.vy, particle.vx));

      const size = particle.radius;

      ctx.beginPath();
      ctx.moveTo(0, -size * 2.5);
      ctx.quadraticCurveTo(
        size * 0.25,
        -size * 0.25,
        size * 2.5,
        0
      );
      ctx.quadraticCurveTo(
        size * 0.25,
        size * 0.25,
        0,
        size * 2.5
      );
      ctx.quadraticCurveTo(
        -size * 0.25,
        size * 0.25,
        -size * 2.5,
        0
      );
      ctx.quadraticCurveTo(
        -size * 0.25,
        -size * 0.25,
        0,
        -size * 2.5
      );

      ctx.closePath();

      ctx.shadowBlur = 8;
      ctx.shadowColor = `rgba(255, 255, 255, ${particle.opacity})`;
      ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;

      ctx.fill();
      ctx.restore();
    };

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = window.innerWidth * pixelRatio;
      canvas.height = window.innerHeight * pixelRatio;

      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const particleCount = Math.min(
        90,
        Math.max(35, Math.floor((window.innerWidth * window.innerHeight) / 18000))
      );

      particles = Array.from(
        { length: particleCount },
        createParticle
      );

      if (prefersReducedMotion) {
        drawParticles();
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      particles.forEach((particle) => {
        drawStar(particle);
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      particles.forEach((particle) => {
        // Natural floating movement
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Mouse interaction
        if (mouse.active) {
          const dx = mouse.x - particle.x;
          const dy = mouse.y - particle.y;

          const distance = Math.sqrt(dx * dx + dy * dy);
          const interactionRadius = 200;

          if (distance < interactionRadius && distance > 0) {
            const force =
              (1 - distance / interactionRadius) * 0.025;

            particle.vx += (dx / distance) * force;
            particle.vy += (dy / distance) * force;
          }
        }

        // Damping to keep movement smooth
        particle.vx *= 0.99;
        particle.vy *= 0.99;

        // Limit maximum speed
        const maxSpeed = 1.2;
        const speed = Math.sqrt(
          particle.vx * particle.vx +
          particle.vy * particle.vy
        );

        if (speed > maxSpeed) {
          particle.vx = (particle.vx / speed) * maxSpeed;
          particle.vy = (particle.vy / speed) * maxSpeed;
        }

        // Keep particles inside the screen
        if (particle.x < 0) particle.x = window.innerWidth;
        if (particle.x > window.innerWidth) particle.x = 0;
        if (particle.y < 0) particle.y = window.innerHeight;
        if (particle.y > window.innerHeight) particle.y = 0;

        // Draw glowing star
        drawStar(particle);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    resizeCanvas();

    if (!prefersReducedMotion) {
      animate();
    }

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseout", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);

      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseout", handleMouseLeave);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">

      {/* Interactive Star Background */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />

      {/* Navigation */}
      <nav className="relative z-10 border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <h1 className="text-xl font-bold text-blue-400">
            MERN BOILERPLATE
          </h1>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-200 transition hover:text-blue-400"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center sm:py-32">
        <span className="mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
          Reusable MERN Boilerplate
        </span>

        <h2 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          Builtin Templates for MERN Stack Applications 
          <span className="block text-blue-400">
            Faster and Smarter
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
         Admin-only software for finance/loan and chit fund operations.
Payment recording is manual. WhatsApp/SMS are used for reminders only.
No payment gateway and no customer login.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            to="/register"
            className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
          >
            Create Account
          </Link>

          <Link
            to="/login"
            className="rounded-lg border border-slate-700 px-8 py-3 font-semibold text-slate-200 transition hover:border-blue-500 hover:text-blue-400"
          >
            Sign In
          </Link>
        </div>

        {/* Features */}
        <div className="mt-24 grid w-full max-w-5xl grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-lg font-bold text-blue-400">
              Authentication
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Secure registration, login, JWT authentication,
              and protected routes.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-lg font-bold text-blue-400">
              Modern Frontend
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              React, TypeScript, Vite, Redux Toolkit,
              and Tailwind CSS.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-lg font-bold text-blue-400">
              Scalable Backend
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Express, MongoDB, Mongoose, and
              organized backend architecture.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 px-6 py-6 text-center text-sm text-slate-500">
        MERN Production Boilerplate
      </footer>
    </div>
  );
}

export default Home;
