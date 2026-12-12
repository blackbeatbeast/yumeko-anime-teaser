'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Sun,
  Moon,
  Sunset,
} from 'lucide-react';
import { assetPath } from '@/lib/assets';

const skies = [
  {
    file: 'main',
    name: '昼',
    alt: '青空の下、ノートPCを抱えてピースするゆめこ',
    icon: Sun,
  },
  {
    file: 'dusk',
    name: '夕方',
    alt: '夕焼けを背に、ヘッドホンで音を確かめるゆめこ',
    icon: Sunset,
  },
  {
    file: 'moon',
    name: '夜',
    alt: '流れ星の下、小さなロボットと話すゆめこ',
    icon: Moon,
  },
];
const links = [
  ['works', 'つくったもの'],
  ['journey', 'AIとつくる'],
  ['about', 'ゆめこって？'],
];

export function Brand() {
  return (
    <a
      href="#top"
      className="studio-brand"
      aria-label="ゆめこの制作室 トップへ"
    >
      <Image
        unoptimized
        src={assetPath('/yumeko-icon.png')}
        width={46}
        height={46}
        alt=""
      />
      <span>ゆめこの制作室</span>
    </a>
  );
}
export function StudioHeader() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        menu.current?.focus();
      }
    }
    function closeOutside(event: Event) {
      if (menu.current && !event.composedPath().includes(menu.current))
        setOpen(false);
    }
    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('click', closeOutside);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('click', closeOutside);
    };
  }, [open]);
  return (
    <header
      id="top"
      className="studio-header"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <Brand />
      <button
        ref={menu}
        className="mobile-toggle"
        type="button"
        aria-expanded={open}
        aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
        aria-controls="studio-links"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        id="studio-links"
        className={open ? 'expanded' : ''}
        aria-label="メインナビゲーション"
      >
        {links.map(([to, label]) => (
          <a key={to} href={'#' + to}>
            {label}
          </a>
        ))}
      </nav>
      <a
        className="social"
        href="https://x.com/Yumeko_TEKKEN"
        target="_blank"
        rel="noreferrer"
        aria-label="Xでゆめこを見る（新しいタブ）"
      >
        <svg
          viewBox="0 0 24 24"
          width="17"
          height="17"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.9 2H22l-7.3 8.3L23 22h-6.7l-5.2-7L5 22H1.8l7.8-8.9L1.5 2h6.9l4.7 6.3L18.9 2Zm-1.1 18h1.8L7.3 3.9h-2L17.8 20Z" />
        </svg>
        <span>@Yumeko_TEKKEN</span>
        <ArrowUpRight size={16} />
      </a>
    </header>
  );
}
export default function StudioCover() {
  const [index, setIndex] = useState(0);
  const touch = useRef<[number, number] | null>(null);
  const cycle = (dir: number) =>
    setIndex((x) => (x + dir + skies.length) % skies.length);
  return (
    <section
      aria-labelledby="hero-title"
      className={'hero sky sky-' + skies[index].file}
      onTouchStart={(e) => {
        touch.current =
          e.touches.length === 1
            ? [e.touches[0].clientX, e.touches[0].clientY]
            : null;
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const [x, y] = touch.current;
        const dx = e.changedTouches[0].clientX - x;
        if (
          Math.abs(dx) > 55 &&
          Math.abs(dx) > 1.8 * Math.abs(e.changedTouches[0].clientY - y)
        )
          cycle(dx > 0 ? -1 : 1);
        touch.current = null;
      }}
    >
      <div className="skies">
        {skies.map((s, i) => (
          <Image
            unoptimized
            key={s.file}
            className={i === index ? 'active' : ''}
            aria-hidden={i !== index}
            alt={s.alt}
            src={assetPath('/studio-' + s.file + '.webp')}
            width={1672}
            height={941}
            loading="eager"
            fetchPriority={i === 0 ? 'high' : 'low'}
          />
        ))}
      </div>
      <div className="sky-copy">
        <div className="title-art">
          <span className="studio-tag">YUMEKO’S CREATIVE STUDIO</span>
          <h1 id="hero-title" aria-label="ゆめこ、今日も創作中。">
            <span className="title-top" aria-hidden="true">
              <b>ゆ</b>
              <b>め</b>
              <b>こ</b>
              <b>、</b>
            </span>
            <span className="title-base" aria-hidden="true">
              <b>今日も</b>
              <b>創作中</b>
              <b>。</b>
            </span>
          </h1>
          <svg
            className="title-flower"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            {Array.from({ length: 8 }, (_, i) => (
              <ellipse
                key={i}
                cx="50"
                cy="28"
                rx="11"
                ry="22"
                fill="white"
                stroke="currentColor"
                strokeWidth="4"
                transform={'rotate(' + i * 45 + ' 50 50)'}
              />
            ))}
            <circle
              cx="50"
              cy="50"
              r="16"
              stroke="currentColor"
              strokeWidth="4"
              fill="#ffdc38"
            />
          </svg>
        </div>
        <p className="catch">
          <span>「こんなの欲しい。」から、AIとつくる。</span>
        </p>
        <a className="to-works" href="#works">
          つくったものを見る{' '}
          <span>
            <ArrowDown size={20} strokeWidth={3} />
          </span>
        </a>
      </div>
      <fieldset className="sky-select" aria-label="キービジュアルを選ぶ">
        <button
          type="button"
          aria-label="前のイラスト"
          onClick={() => cycle(-1)}
        >
          <ArrowLeft />
        </button>
        <div>
          {skies.map((s, i) => (
            <button
              key={s.file}
              type="button"
              aria-label={s.name + 'のイラスト'}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <s.icon size={19} strokeWidth={2.5} />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="次のイラスト"
          onClick={() => cycle(1)}
        >
          <ArrowRight />
        </button>
        <span className="sr-only" aria-live="polite">
          {skies[index].alt}
        </span>
      </fieldset>
    </section>
  );
}
