'use client';

import { type ReactNode } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUp, ArrowUpRight, BookOpen, MessageCircle, Baby, Mic, Code2 } from 'lucide-react';
import { assetPath } from '@/lib/assets';
import AineMotionDemo from '@/components/aine-motion-demo';
import { BabyMotionDemo, MicMotionDemo } from '@/components/app-feature-demos';
import NuWidget, { ThankYouFinale } from '@/components/nu-finale';
import BookMotionDemo from '@/components/book-motion-demo';
import StudioCover, { StudioHeader, Brand } from '@/components/studio-cover';
import SloganTicker from '@/components/slogan-ticker';

const X_URL = 'https://x.com/Yumeko_TEKKEN';
const projects = [
  {
    id: 'bookvoice', number: '01', name: 'BookVoice', category: '本読み上げソフト', english: 'READ IT. HEAR IT.',
    headline: <>読む時間に、<br />聴く選択肢を。</>,
    description: '本の文章を、段落ごとに声へ。地の文と台詞の声を分けながら、読書を耳でも楽しむためのWindowsアプリ。',
    features: ['段落ごとの連続再生', '地の文・台詞の声分け', '読み上げ範囲の指定'],
    status: '開発ベータ', icon: BookOpen, color: 'yellow',
    note: 'PC向けの開発ベータ。iPhone連携は開発・検証中で、長時間再生などの確認が残っています。',
    scenes: ["本の本文を開く。","ページ範囲から1〜3ページを指定する。","声の設定で台詞の話者を選ぶ。"],
    captureNote: 'BookVoiceの実UIを隔離して撮影。BOOK☆WALKERの公開UIを参照し、本・著者・本文は架空にしています。音声生成は行いません。',
    screenRatio: '8 / 5',
  },
  {
    id: 'aine', number: '02', name: 'AINE', category: 'AIメッセンジャー', english: 'A CONVERSATION CONTINUES.',
    headline: <>文字でも、声でも。<br />AIとの会話を。</>,
    description: '相手と会話を選び、メッセージや音声通話でAIと話す。会話を整理したり、途中から別の展開へ分岐させたり。',
    features: ['AIとのメッセージ・音声通話', '会話の整理', '会話の途中から分岐'],
    status: 'Windowsアプリ', icon: MessageCircle, color: 'purple',
    note: '通話中の写真表示は画像ベータ版の画面です。紹介では架空の人物・生成画像を使っています。',
    scenes: ["ソラとの会話を開く。","入力欄に文章を書く。","送信した文章への返答を読む。"],
    captureNote: '実UIのデザイン・操作をもとにした紹介アニメーション。人物・会話・写真はすべて架空で、AIや通話には接続しません。',
    screenRatio: '8 / 5',
  },
  {
    id: 'babylog', number: '03', name: '育児ログ', category: '記録・紙への書き写し', english: 'SMALL RECORDS. EVERY DAY.',
    headline: <>片手で残して、<br />紙へ、すっと。</>,
    description: '授乳、ミルク、睡眠などをスマホで記録。時刻順の紙ビューで、あとから記録表へ書き写しやすくするPWA。',
    features: ['スマホで記録', '保存直後の取り消し', '紙ビュー・印刷'],
    status: 'PWA', icon: Baby, color: 'pink',
    note: '',
    scenes: ["今日の記録を表示する。","ミルクの入力画面で80mLを記録する。","紙ビューで記録を一覧する。"],
    captureNote: '実際の確認用UIで架空の記録を入力しています。家族のデータや本番の保存先は使っていません。',
    screenRatio: '22 / 45',
  },
  {
    id: 'micbridge', number: '04', name: 'IrodoriMicBridge', category: 'マイク・音声変換ブリッジ', english: 'YOUR WORDS, ANOTHER VOICE.',
    headline: <>話した言葉を、<br />別の声へつなぐ。</>,
    description: 'Windowsのマイク音声を文字にし、IrodoriTTSで生成した音声を仮想オーディオ出力へ。別アプリのマイク入力へつなぐ連携ツール。',
    features: ['マイク音声の文字起こし', 'テキストから音声生成', '仮想オーディオ出力'],
    status: '公開ソース', icon: Mic, color: 'yellow',
    note: 'IrodoriTTSとの非公式連携ツール。仮想オーディオドライバーは別途必要です。',
    scenes: ["入出力の操作画面を開く。","文章を入力し、Irodori話者を選ぶ。","出力モードをミュートに切り替える。"],
    captureNote: '実際のUI部品だけを描画しています。音声処理・マイク・外部サービスは動かしていません。',
    screenRatio: '4 / 3',
    source: 'https://github.com/blackbeatbeast/IrodoriMicBridge',
  },
];

function External({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noreferrer" className={className}>{children}<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">（新しいタブで開く）</span></a>;
}

export default function Home() {
  return <>
    <a href="#main" className="skip-link">本文へ移動</a>
    <StudioHeader />
    <main id="main">
      <StudioCover />
      <SloganTicker />

      <section className="works-section section" id="works" aria-labelledby="works-title">
        <div className="section-top works-heading"><div><span className="section-kicker">01　WORKS</span><h2 id="works-title">欲しかったから、<br /><span className="marker">つくってみた。</span></h2></div><p className="side-note">読書、会話、育児の記録、声の変換。<br />4つのアプリを、動くデモで紹介します。</p></div>
        <nav className="work-index" aria-label="作品一覧">{projects.map(p => <a key={p.id} href={`#${p.id}`}><span>{p.number}</span><p.icon size={18} aria-hidden="true" />{p.name}<ArrowDown size={15} aria-hidden="true" /></a>)}</nav>
        <div className="project-list">{projects.map(project => <article key={project.id} id={project.id} className={`project project-${project.color}`} aria-labelledby={`${project.id}-title`}>
          <div className="project-copy"><div className="project-meta"><span className="project-number">{project.number}</span><span>{project.category}</span><span className="project-status">{project.status}</span></div>
            <h3 id={`${project.id}-title`}>{project.name}</h3><span className="project-english">{project.english}</span><h4>{project.headline}</h4><p className="project-description">{project.description}</p>
            <ul className="project-features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            {project.source && <External href={project.source} className="project-source"><Code2 size={17} aria-hidden="true" />公開ソースを見る</External>}
            {project.note && <p className="project-note">{project.note}</p>}
          </div>{project.id === 'aine' ? <AineMotionDemo /> : project.id === 'babylog' ? <BabyMotionDemo /> : project.id === 'micbridge' ? <MicMotionDemo /> : <BookMotionDemo />}
        </article>)}</div>
      </section>

      <section className="journey-section section" id="journey" aria-labelledby="journey-title">
        <div className="section-top"><div><span className="section-kicker">02　MAKING</span><h2 id="journey-title">思いつく。つくる。<br /><span>また、直す。</span></h2></div><p className="side-note">ゆめことAIの制作風景。<br />アプリができるまでの、3つの場面。</p></div>
        <div className="journey-grid">
          {[
            ['sketch', '欲しいものを書き出す。', '本を耳で楽しみたい。育児の記録を紙に写す手間を減らしたい。まずは、使う場面を思い浮かべる。'],
            ['night', 'Codexと形にする。', 'たとえば、本の読み上げ。地の文と台詞で声を変えるには、どんな画面なら設定しやすい？'],
            ['oops', '使って、また直す。', '記録する量を間違えた！　そんなときは、保存した直後に取り消せると助かる。育児ログにはその機能を入れた。'],
          ].map(([picture,title,body],i)=><article key={picture}>
            <Image unoptimized width={1672} height={941} src={assetPath('/studio-'+picture+'.webp')} alt="" loading="lazy"/>
            <span className="journey-number">0{i+1}</span><h3>{title}</h3><p>{body}</p>
          </article>)}
        </div>
      </section>

      <section className="about-section section" id="about" aria-labelledby="about-title">
        <div className="about-portrait"><Image unoptimized src={assetPath('/studio-play.webp')} width={1672} height={941} loading="lazy" alt="アーケードスティックを握り、対戦に夢中のゆめこ" /><span>「ちょっと」が、ちょっとで終わらない。</span></div>
        <div className="about-copy"><span className="section-kicker">03　ABOUT</span><h2 id="about-title">面白そう。<br />まず、触ってみる。</h2><p>ゲームと、新しい技術が好きなゆめこです。<br />目印はピンクの髪と、黄色い「ぬ」。</p><p>この制作室には、日々の「こんなの欲しい」から<br />AIやCodexと一緒につくったアプリを並べています。</p><External href={X_URL} className="about-link">@Yumeko_TEKKEN</External></div>
      </section>
      <footer><div className="footer-top"><span className="section-kicker">NEXT IDEA, PLEASE.</span><h2>次は、<span>なにつくる？</span></h2><div className="footer-links"><a className="button dark-button" href="#works">作品をもう一度 <ArrowUp size={20} aria-hidden="true" /></a><External className="button light-button" href={X_URL}>Xでゆめこに会う</External></div></div><div className="footer-bottom"><Brand/><p>ゆめこ、今日も創作中。<br /><span>AI / Codexとつくる、日常のアプリと制作の記録。</span></p><a className="back-top" href="#top" aria-label="ページの先頭へ"><ArrowUp size={22} /></a></div><ThankYouFinale /></footer>
    </main>
    <NuWidget />
  </>;
}
