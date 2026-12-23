'use client';

import { useCallback, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import type { ScratchCanvasProps } from './ScratchCanvas.types';

const BRUSH_RADIUS = 24;
const SAMPLE_STEP = 10;
const MIN_CLEARED_SAMPLES = 22;

interface Point {
  x: number;
  y: number;
}

function drawGoldCover(context: CanvasRenderingContext2D, width: number, height: number) {
  const gradient = context.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#B89146');
  gradient.addColorStop(0.35, '#D6B978');
  gradient.addColorStop(0.65, '#EAD9B7');
  gradient.addColorStop(1, '#B89146');

  context.globalCompositeOperation = 'source-over';
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  context.strokeStyle = 'rgba(138, 103, 41, 0.22)';
  context.lineWidth = 1;
  for (let x = -height; x < width + height; x += 26) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x + height, height);
    context.stroke();
    context.beginPath();
    context.moveTo(x + height, 0);
    context.lineTo(x, height);
    context.stroke();
  }

  context.strokeStyle = 'rgba(255, 248, 230, 0.55)';
  context.lineWidth = 2;
  context.strokeRect(10, 10, width - 20, height - 20);
}

export function ScratchCanvas({ onThreshold, isFadingOut = false }: ScratchCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastPointRef = useRef<Point | null>(null);
  const hasStartedRef = useRef(false);
  const completedRef = useRef(false);
  const moveCountRef = useRef(0);
  const onThresholdRef = useRef(onThreshold);

  useEffect(() => {
    onThresholdRef.current = onThreshold;
  }, [onThreshold]);

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGoldCover(context, rect.width, rect.height);
  }, []);

  useEffect(() => {
    setupCanvas();
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      if (!hasStartedRef.current) setupCanvas();
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [setupCanvas]);

  const getPoint = (event: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const scratchTo = (point: Point) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !context) return;

    context.globalCompositeOperation = 'destination-out';
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineWidth = BRUSH_RADIUS * 2;

    const previous = lastPointRef.current ?? point;
    context.beginPath();
    context.moveTo(previous.x, previous.y);
    context.lineTo(point.x, point.y);
    context.stroke();
    context.beginPath();
    context.arc(point.x, point.y, BRUSH_RADIUS, 0, Math.PI * 2);
    context.fill();

    lastPointRef.current = point;
    moveCountRef.current += 1;

    if (completedRef.current || moveCountRef.current % 4 !== 0) return;

    const image = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const dpr = canvas.width / Math.max(canvas.getBoundingClientRect().width, 1);
    const step = Math.max(1, Math.round(SAMPLE_STEP * dpr));
    let samples = 0;

    for (let y = 0; y < canvas.height; y += step) {
      for (let x = 0; x < canvas.width; x += step) {
        samples += 1;
        if (image[(y * canvas.width + x) * 4 + 3] < 40) cleared += 1;
      }
    }

    if (cleared >= MIN_CLEARED_SAMPLES || (samples > 0 && cleared / samples >= 0.025)) {
      completedRef.current = true;
      onThresholdRef.current();
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (completedRef.current || isFadingOut) return;
    hasStartedRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    lastPointRef.current = null;
    scratchTo(getPoint(event));
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (completedRef.current || isFadingOut || !hasStartedRef.current) return;
    scratchTo(getPoint(event));
  };

  const handlePointerUp = () => {
    lastPointRef.current = null;
  };

  return (
    <motion.canvas
      ref={canvasRef}
      aria-label="خربشة الغطاء الذهبي لاكتشاف موعد الزفاف"
      role="img"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      initial={false}
      animate={{ opacity: isFadingOut ? 0 : 1 }}
      transition={{ duration: isFadingOut ? 0.6 : 0 }}
      className="absolute inset-0 h-full w-full cursor-crosshair rounded-2xl touch-none"
    />
  );
}
