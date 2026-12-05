import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import type { offers } from '../data/mock';

export function Scratch({
  source,
  offer,
  saved,
  onReveal,
}: {
  source: string;
  offer: (typeof offers)[number];
  saved: boolean;
  onReveal: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [revealed, setRevealed] = useState(saved);
  const [gone, setGone] = useState(saved);
  useEffect(() => {
    if (!revealed || gone) return;
    const t = window.setTimeout(() => setGone(true), 500);
    return () => clearTimeout(t);
  }, [revealed, gone]);
  const [copied, setCopied] = useState(false);
  const reveal = useCallback(() => {
    if (revealed) return;
    setRevealed(true);
    onReveal();
  }, [revealed, onReveal]);
  useEffect(() => {
    const c = canvas.current;
    if (!c || revealed) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const gradient = ctx.createLinearGradient(0, 0, c.width, c.height);
    gradient.addColorStop(0, '#7A5A2E');
    gradient.addColorStop(0.28, '#E9CF9D');
    gradient.addColorStop(0.48, '#A57E45');
    gradient.addColorStop(0.66, '#F3DDB0');
    gradient.addColorStop(1, '#8C6A3A');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#302310';
    ctx.textAlign = 'center';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('SCRATCH TO REVEAL', c.width / 2, c.height / 2);
  }, [revealed]);
  const scratch = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const c = e.currentTarget,
      rect = c.getBoundingClientRect(),
      ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(
      ((e.clientX - rect.left) * c.width) / rect.width,
      ((e.clientY - rect.top) * c.height) / rect.height,
      23,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    const pixels = ctx.getImageData(0, 0, c.width, c.height).data;
    let clear = 0;
    for (let i = 3; i < pixels.length; i += 16) if (pixels[i] === 0) clear++;
    if (clear / (pixels.length / 16) > 0.48) reveal();
  };
  return (
    <div className="scratch-card">
      <div className="mono">{source} · NEARBY PARTNER</div>
      <div className="scratch-area">
        <div className="scratch-offer">
          <span>{offer.restaurant}</span>
          <strong>{offer.title}</strong>
          <span className={`mono ${revealed && !saved ? 'fp-rise' : ''}`}>{offer.code}</span>
        </div>
        {!gone && (
          <canvas
            className={revealed ? 'fading' : ''}
            ref={canvas}
            width={600}
            height={240}
            aria-label={`Scratch card for ${source}`}
            onPointerDown={(e) => {
              drawing.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratch(e);
            }}
            onPointerMove={scratch}
            onPointerUp={() => {
              drawing.current = false;
            }}
            onPointerCancel={() => {
              drawing.current = false;
            }}
          />
        )}
      </div>
      {!revealed ? (
        <button className="text-button" onClick={reveal}>
          Reveal instantly
        </button>
      ) : (
        <button
          className="text-button"
          onClick={() => {
            navigator.clipboard
              ?.writeText(offer.code)
              .then(() => setCopied(true))
              .catch(() => setCopied(false));
          }}
        >
          {copied ? 'Copied' : 'Copy code'}
        </button>
      )}
    </div>
  );
}
