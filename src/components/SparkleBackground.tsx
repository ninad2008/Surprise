import { useEffect, useRef } from "react";

interface SparkleBackgroundProps {
  density?: number;
  speedMultiplier?: number;
  enableHearts?: boolean;
  enableLanterns?: boolean;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  fadeSpeed: number;
  type: "star" | "heart" | "lantern";
  color: string;
  angle?: number;
  angleSpeed?: number;
  pulseSpeed?: number;
}

export default function SparkleBackground({
  density = 40,
  speedMultiplier = 1,
  enableHearts = true,
  enableLanterns = false
}: SparkleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Mouse interactive tracking
    let mouseX = -1000;
    let mouseY = -1000;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Create a new particle
    const createParticle = (initBottom: boolean = false): Particle => {
      const x = Math.random() * canvas.width;
      const y = initBottom ? canvas.height + 20 : Math.random() * canvas.height;
      const size = Math.random() * 2 + 1; // Base size for stars
      
      // Determine type of particle based on props
      let type: "star" | "heart" | "lantern" = "star";
      const roll = Math.random() * 100;

      if (enableLanterns && roll < 15) {
        type = "lantern";
      } else if (enableHearts && roll < 35) {
        type = "heart";
      }

      let speedY = -(Math.random() * 0.4 + 0.1) * speedMultiplier;
      let speedX = (Math.random() * 0.3 - 0.15) * speedMultiplier;
      let opacity = Math.random() * 0.6 + 0.2;
      let color = "rgba(255, 255, 255, " + opacity + ")";
      let fadeSpeed = 0;

      if (type === "heart") {
        color = `rgba(${220 + Math.random() * 35}, ${80 + Math.random() * 60}, ${120 + Math.random() * 60}, ${opacity})`;
        speedY = -(Math.random() * 0.6 + 0.2) * speedMultiplier;
        speedX = (Math.random() * 0.4 - 0.2) * speedMultiplier;
      } else if (type === "lantern") {
        color = `rgba(${240 + Math.random() * 15}, ${140 + Math.random() * 60}, ${40 + Math.random() * 30}, ${opacity})`;
        speedY = -(Math.random() * 0.8 + 0.4) * speedMultiplier;
        speedX = (Math.random() * 0.5 - 0.1) * speedMultiplier; // Drift slightly right
      } else {
        // Twinkling stars fade in and out
        fadeSpeed = (Math.random() * 0.01 + 0.005) * (Math.random() > 0.5 ? 1 : -1);
      }

      return {
        x,
        y,
        size: type === "lantern" ? Math.random() * 6 + 4 : type === "heart" ? Math.random() * 4 + 3 : size,
        speedY,
        speedX,
        opacity,
        fadeSpeed,
        type,
        color,
        angle: Math.random() * Math.PI * 2,
        angleSpeed: Math.random() * 0.02 - 0.01,
        pulseSpeed: Math.random() * 0.03 + 0.01
      };
    };

    // Initialize particles
    for (let i = 0; i < density; i++) {
      particles.push(createParticle(false));
    }

    // Helper to draw heart shape on canvas
    const drawHeart = (c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) => {
      c.save();
      c.beginPath();
      c.translate(x, y);
      c.scale(size / 6, size / 6);
      c.moveTo(0, -3);
      c.bezierCurveTo(2, -6, 6, -6, 6, -2);
      c.bezierCurveTo(6, 2, 2, 5, 0, 8);
      c.bezierCurveTo(-2, 5, -6, 2, -6, -2);
      c.bezierCurveTo(-6, -6, -2, -6, 0, -3);
      c.fillStyle = color;
      c.shadowColor = "rgba(236, 72, 153, 0.5)";
      c.shadowBlur = 8;
      c.fill();
      c.restore();
    };

    // Helper to draw glowing warm lantern
    const drawLantern = (c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, opacity: number) => {
      c.save();
      c.beginPath();
      
      // Outer glow
      const grad = c.createRadialGradient(x, y, 1, x, y, size * 2.5);
      grad.addColorStop(0, color);
      grad.addColorStop(0.3, color.replace(/[\d.]+\)$/, `${opacity * 0.7})`));
      grad.addColorStop(0.7, color.replace(/[\d.]+\)$/, `${opacity * 0.2})`));
      grad.addColorStop(1, "rgba(0,0,0,0)");
      
      c.fillStyle = grad;
      c.beginPath();
      c.arc(x, y, size * 2.5, 0, Math.PI * 2);
      c.fill();

      // Inner solid core of lantern (shield shape)
      c.shadowColor = "rgba(251, 191, 36, 0.9)";
      c.shadowBlur = 10;
      c.fillStyle = `rgba(251, 146, 60, ${opacity * 0.9})`;
      c.beginPath();
      c.roundRect(x - size/2, y - size, size, size * 1.5, size * 0.2);
      c.fill();

      // Tiny warm fire core inside
      c.fillStyle = `rgba(255, 253, 240, ${opacity})`;
      c.beginPath();
      c.arc(x, y + size * 0.2, size * 0.3, 0, Math.PI * 2);
      c.fill();

      c.restore();
    };

    // Animation loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        // Physics update
        p.y += p.speedY;
        p.x += p.speedX;

        // Swirling effect
        if (p.angle !== undefined && p.angleSpeed !== undefined) {
          p.angle += p.angleSpeed;
          p.x += Math.sin(p.angle) * 0.15;
        }

        // Star twinkle
        if (p.type === "star") {
          p.opacity += p.fadeSpeed;
          if (p.opacity > 0.9 || p.opacity < 0.1) {
            p.fadeSpeed = -p.fadeSpeed;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.1, Math.min(1, p.opacity))})`;
          
          // Hover interactive attraction - stars push away gently or shimmer when mouse is near
          const dist = Math.hypot(p.x - mouseX, p.y - mouseY);
          if (dist < 120) {
            ctx.shadowColor = "rgba(251, 191, 36, 0.9)";
            ctx.shadowBlur = 8;
            ctx.fillStyle = "rgba(251, 191, 36, 1.0)";
          } else {
            ctx.shadowBlur = 0;
          }
          
          ctx.fill();
        }

        // Heart shape
        else if (p.type === "heart") {
          const pulsate = 1 + Math.sin(Date.now() * 0.003 + index) * 0.1;
          drawHeart(ctx, p.x, p.y, p.size * pulsate, p.color);
        }

        // Lantern shape
        else if (p.type === "lantern") {
          drawLantern(ctx, p.x, p.y, p.size, p.color, p.opacity);
        }

        // Reset if goes off-screen
        if (p.y < -30 || p.x < -30 || p.x > canvas.width + 30) {
          particles[index] = createParticle(true);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [density, speedMultiplier, enableHearts, enableLanterns]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
    />
  );
}
