import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import KokopelliLogo from './components/KokopelliLogo';
import PixelEvents from './components/PixelEvents';
import MemberRegistration from './components/MemberRegistration';
import { SINGLE_PRICE, SHIPPING, BUNDLE_2_PRICE, BUNDLE_6_PRICE, SUBSCRIPTION_PRICE, formatYen } from '@/lib/prices';

const origin = 'https://kokopelli-ec.vercel.app';
const title = 'ココペリ公式ストア｜犬・猫用の水溶性ケイ素 30mL';
const desc = '犬・猫用の動物用栄養補助食品、ココペリ。原材料は水とケイ素。内容量30mL。1本は送料・税込4,000円で、定期契約なし。使い方・成分・お届け条件をご確認いただけます。';
const trialTotal = SINGLE_PRICE + SHIPPING;
const trialHref = '/checkout?plan=trial';
const lineHref = 'https://line.me/R/ti/p/@636yyubo';
const edge = 'mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12';
const buy = 'inline-flex min-h-[52px] items-center justify-center gap-6 rounded-full bg-[#1c3d31] px-6 py-3.5 text-center font-bold text-white transition-colors hover:bg-[#2d5443] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c3d31]';
const soft = 'inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#9aa89a] px-5 py-3 text-sm font-bold text-[#1c3d31] transition-colors hover:bg-[#e8eee5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c3d31]';
const label = 'text-xs font-bold tracking-[0.22em] text-[#426653]';

export const metadata: Metadata = {
  title: { absolute: title },
  description: desc,
  alternates: { canonical: origin + '/' },
  robots: { index: true, follow: true },
  openGraph: { title, description: desc, url: origin + '/', siteName: 'ココペリ公式ストア', type: 'website', locale: 'ja_JP', images: [{ url: origin + '/images/pet-dog-owner.jpg', alt: '犬と飼い主のイメージ' }] },
  twitter: { card: 'summary_large_image', title, description: desc, images: [origin + '/images/pet-dog-owner.jpg'] },
};

const alternatives = [
  { id: 'set', name: '2本セット', amount: BUNDLE_2_PRICE, detail: '30mL × 2本' },
  { id: 'bulk', name: '6本セット', amount: BUNDLE_6_PRICE, detail: '30mL × 6本' },
  { id: 'subscription', name: '2本の定期便', amount: SUBSCRIPTION_PRICE, detail: '毎月 30mL × 2本' },
] as const;
const questions = [
  ['犬と猫の両方に使えますか？', '犬・猫用の動物用栄養補助食品です。与える量や方法は、商品パッケージの表示をご確認ください。'],
  ['1本だけでも買えますか？', 'はい。お試し1本は一度きりのお買い物です。定期便に切り替わることはありません。'],
  ['送料と発送時期は？', '1本は送料520円で、商品代と合わせて税込4,000円です。2本・6本セットと定期便は送料無料です。ご注文確認後、3〜5営業日以内に発送します。'],
  ['支払いと返品は？', '支払いはStripeの決済画面で行います。商品到着後30日以内の返金申請方法や条件は、特定商取引法に基づく表記をご確認ください。'],
] as const;

const product = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  '@id': origin + '/#product',
  name: 'ココペリ 犬・猫用動物用栄養補助食品 30mL',
  image: [origin + '/images/image-4.webp', origin + '/images/image-11.webp'],
  description: '原材料は水とケイ素。犬・猫用の動物用栄養補助食品。内容量30mL。',
  brand: { '@type': 'Brand', name: 'ココペリ' },
  offers: {
    '@type': 'Offer', url: origin + '/', priceCurrency: 'JPY', price: SINGLE_PRICE,
    itemCondition: 'https://schema.org/NewCondition',
    seller: { '@type': 'Organization', name: 'カムトゥル（Come true）' },
    shippingDetails: { '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: SHIPPING, currency: 'JPY' }, shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'JP' } },
  },
};

export default function Home() {
  return (
    <div className="bg-[#f8f7f0] text-[#193028] selection:bg-[#d7e7ce]">
      <PixelEvents />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product).replace(/</g, '\\u003c') }} />
      <a href="#main" className="sr-only z-50 bg-white p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">本文へ移動</a>
      <header className="border-b border-[#d7dcd0]">
        <div className={edge + ' flex min-h-[72px] items-center justify-between gap-4'}>
          <Link href="/" aria-label="ココペリ公式ストア トップ" className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4">
            <KokopelliLogo size={34} />
            <span className="text-sm font-bold tracking-wide">ココペリ <span className="hidden text-[10px] font-semibold text-[#426653] sm:inline">公式ストア</span></span>
          </Link>
          <nav aria-label="メインメニュー" className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="#product" className="hover:underline">商品について</a>
            <a href="#buy" className="hover:underline">商品を選ぶ</a>
            <a href="#faq" className="hover:underline">よくある質問</a>
            <Link href="/blog" className="hover:underline">読みもの</Link>
          </nav>
          <Link href={trialHref} className={soft + ' min-h-[44px] px-4 py-2'}>単品を買う <span aria-hidden="true" className="ml-2">↗</span></Link>
        </div>
      </header>
      <div id="main">
        <section aria-labelledby="hero-title" className={edge + ' grid gap-7 py-9 sm:py-14 lg:grid-cols-[0.93fr_1.07fr] lg:items-center lg:gap-14 lg:py-20'}>
          <div>
            <p className={label}>犬・猫用の栄養補助食品</p>
            <h1 id="hero-title" className="mt-4 text-[clamp(2.15rem,5.1vw,4.15rem)] font-bold leading-[1.12] tracking-[-0.065em]">
              犬と猫のための<br />水溶性ケイ素<span className="text-[#52775b]">。</span>
            </h1>
            <p className="mt-5 max-w-[31rem] text-[15px] leading-7 text-[#44564b] sm:text-base">ココペリは、水とケイ素を原材料とした犬・猫用の動物用栄養補助食品です。まずは30mLを1本から。</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-3xl font-bold tabular-nums">{formatYen(trialTotal)}</span>
              <span className="text-xs font-semibold text-[#44564b]">1本・税込・送料込み</span>
            </div>
            <p className="mt-1 text-xs leading-6 text-[#536358]">商品代 {formatYen(SINGLE_PRICE)} ＋ 送料 {formatYen(SHIPPING)}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href={trialHref} className={buy + ' w-full sm:w-auto'}>1本だけ購入する <span aria-hidden="true">↗</span></Link>
              <a href="#buy" className="text-sm font-bold underline decoration-[#7d8e7c] underline-offset-4">セット・定期便を見る</a>
            </div>
            <p className="mt-4 text-xs leading-6 text-[#536358]">単品は1回のみ。定期購入にはなりません。</p>
          </div>
          <figure className="relative isolate overflow-hidden rounded-[2rem] bg-[#dce8d7]">
            <div className="relative aspect-[1.25] sm:aspect-[1.38] lg:aspect-[1.17]">
              <Image src="/images/pet-dog-owner.jpg" alt="" fill priority sizes="(min-width: 1024px) 550px, (min-width: 640px) 90vw, 100vw" className="object-cover object-center" />
            </div>
            <div className="absolute right-3 bottom-3 flex w-[44%] max-w-[13rem] items-center gap-2 rounded-2xl bg-[#fffef7] p-2.5 shadow-[0_8px_32px_#1b30284d] sm:right-5 sm:bottom-5 sm:gap-3 sm:p-3">
              <div className="relative h-16 w-10 shrink-0 sm:h-[88px] sm:w-14">
                <Image src="/images/image-4.webp" alt="ココペリの30mLパッケージ" fill sizes="56px" className="object-contain" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-wide text-[#426653]">KOKOPELLI</p>
                <p className="text-[13px] font-bold leading-tight sm:text-base">ココペリ</p>
                <p className="mt-1 text-[10px] text-[#536358] sm:text-xs">30mL ／ 犬・猫用</p>
              </div>
            </div>
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-[#193028] px-2.5 py-1 text-[10px] text-white sm:bottom-5 sm:left-5">犬と飼い主のイメージ</figcaption>
          </figure>
        </section>
        <aside aria-label="お届けと返品のご案内" className={edge + ' pb-9 sm:pb-12'}>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-[#d7dcd0] bg-[#d7dcd0] sm:grid-cols-3">
            <div className="bg-[#fffef7] px-5 py-3.5"><p className="text-xs text-[#426653]">製造</p><p className="mt-1 text-sm font-bold">宮崎県都城市で製造</p></div>
            <div className="bg-[#fffef7] px-5 py-3.5"><p className="text-xs text-[#426653]">日本国内へのお届け</p><p className="mt-1 text-sm font-bold">ご注文確認後、3〜5営業日以内に発送</p></div>
            <div className="bg-[#fffef7] px-5 py-3.5"><p className="text-xs text-[#426653]">返品・返金</p><Link href="/tokushoho" className="mt-1 inline-flex min-h-[24px] items-center text-sm font-bold underline underline-offset-4">到着後30日以内・条件を確認</Link></div>
          </div>
        </aside>
        <section id="product" aria-labelledby="product-title" className="scroll-mt-8 border-y border-[#d7dcd0] bg-[#ecf0e6]">
          <div className={edge + ' grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[1.1fr_.9fr] lg:gap-16'}>
            <div>
              <p className={label}>01　商品について</p>
              <h2 id="product-title" className="mt-3 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">ココペリの商品情報</h2>
              <dl className="mt-6 divide-y divide-[#cbd5c7] border-y border-[#cbd5c7] text-sm leading-6">
                {[
                  ['対象', '犬・猫'],
                  ['名称', '動物用栄養補助食品'],
                  ['原材料', '水、ケイ素'],
                  ['内容量', '1本 30mL'],
                  ['使い方', '商品パッケージの給与量と使用方法を守って与えてください。'],
                  ['製造元', '株式会社シリカラボ（宮崎県都城市）'],
                ].map(([key, value]) => (
                  <div key={key} className="grid grid-cols-[6rem_1fr] gap-3 py-3">
                    <dt className="font-bold">{key}</dt><dd className="text-[#44564b]">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-6 text-[#44564b]">本品は医薬品ではありません。療養中や投薬中の場合は、使用前にかかりつけの獣医師にご相談ください。</p>
            </div>
            <figure className="rounded-[1.8rem] border border-[#d7dcd0] bg-[#fffef7] p-5 sm:p-8">
              <a href="/images/image-11.webp" className="relative block h-56 overflow-hidden rounded-xl bg-white focus-visible:outline-2 focus-visible:outline-offset-4 sm:h-64" aria-label="原材料と給与方法のパッケージ画像を拡大">
                <Image src="/images/image-11.webp" alt="ココペリの外箱に記載された原材料・給与方法" fill sizes="(min-width: 1024px) 470px, 90vw" className="object-contain" />
              </a>
              <figcaption className="mt-4 text-center text-xs font-semibold text-[#44564b]">外箱の成分・給与方法を見る（画像を押すと拡大）</figcaption>
            </figure>
          </div>
        </section>
        <section id="buy" aria-labelledby="buy-title" className={edge + ' scroll-mt-8 py-14 sm:py-20'}>
          <p className={label}>02　ご注文</p>
          <h2 id="buy-title" className="mt-3 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">セット・定期便も選べます</h2>
          <div className="mt-7 rounded-[1.8rem] bg-[#19382c] px-6 py-6 text-white sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#c6ddc8]">1回のみ・定期契約なし</p>
              <h3 className="mt-2 text-2xl font-bold">お試し1本 <span className="text-base font-normal text-[#d7e7ce]">30mL</span></h3>
              <p className="mt-2 text-sm leading-6 text-[#e4eee2]">商品代 {formatYen(SINGLE_PRICE)} ＋ 送料 {formatYen(SHIPPING)} ＝ <strong>{formatYen(trialTotal)}（税込）</strong></p>
            </div>
            <Link href={trialHref} className="mt-5 flex min-h-[52px] items-center justify-center gap-6 rounded-full bg-[#f4f6e7] px-6 py-3.5 text-center font-bold text-[#19382c] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-0 sm:shrink-0">1本だけ購入する <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {alternatives.map((o) => (
              <article key={o.id} className="rounded-[1.35rem] border border-[#d7dcd0] bg-[#fffef7] p-5">
                <h3 className="text-lg font-bold">{o.name}</h3>
                <p className="mt-1 text-xs text-[#44564b]">{o.detail} ／ 送料無料</p>
                <p className="mt-3 text-2xl font-bold tabular-nums">{formatYen(o.amount)}{o.id === 'subscription' ? <span className="text-sm"> / 月</span> : null}<span className="ml-2 text-xs font-normal text-[#44564b]">税込</span></p>
                <Link href={'/checkout?plan=' + o.id} className={soft + ' mt-4 w-full'}>{o.name}を選ぶ <span aria-hidden="true" className="ml-2">↗</span></Link>
              </article>
            ))}
          </div>
          <p className="mt-5 max-w-[52rem] text-xs leading-6 text-[#44564b]">決済はStripeへ移動します。配送・返品の条件や定期便の解約については、<Link href="/tokushoho" className="font-bold underline underline-offset-4">特定商取引法に基づく表記</Link>をご購入前にご確認ください。</p>
        </section>
        <section id="faq" aria-labelledby="faq-title" className="scroll-mt-8 border-y border-[#d7dcd0] bg-[#ecf0e6]">
          <div className={edge + ' grid gap-7 py-12 sm:py-16 lg:grid-cols-[.62fr_1fr] lg:gap-14'}>
            <div><p className={label}>03　ご購入前に</p><h2 id="faq-title" className="mt-3 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">よくある質問</h2><a href={lineHref} className="mt-5 inline-flex min-h-[44px] items-center text-sm font-bold underline underline-offset-4">公式LINEで問い合わせる</a></div>
            <div className="space-y-3">
              {questions.map(([q, answer]) => (
                <details key={q} className="rounded-xl border border-[#d7dcd0] bg-[#fffef7] px-4 py-1 sm:px-5">
                  <summary className="min-h-[44px] cursor-pointer py-3 text-sm leading-6 font-bold focus-visible:outline-2 focus-visible:outline-offset-2">{q}</summary>
                  <p className="pb-4 pt-1 text-sm leading-7 text-[#44564b]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="help-title" className={edge + ' py-10 sm:py-14'}>
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[#d7dcd0] p-6">
            <div><h2 id="help-title" className="text-xl font-bold">購入済みのお客様へ</h2><p className="mt-1 text-sm leading-6 text-[#44564b]">ご注文や定期便の確認は、マイページから。</p></div>
            <Link href="/login" className={soft}>マイページ</Link>
          </div>
          <details className="mt-4 rounded-xl border border-[#d7dcd0] px-4 py-1">
            <summary className="min-h-[44px] cursor-pointer py-3 text-sm font-bold">はじめての会員登録</summary>
            <div className="py-3"><MemberRegistration /></div>
          </details>
        </section>
      </div>
      <footer className="border-t border-[#d7dcd0]">
        <div className={edge + ' flex flex-wrap items-start justify-between gap-5 py-8 text-xs leading-6 text-[#44564b]'}>
          <div><p className="font-bold text-[#193028]">ココペリ公式ストア</p><p>販売：カムトゥル（Come true）</p></div>
          <nav aria-label="フッター情報" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/blog" className="underline underline-offset-4">読みもの</Link>
            <Link href="/tokushoho" className="underline underline-offset-4">特定商取引法に基づく表記</Link>
            <Link href="/privacy" className="underline underline-offset-4">プライバシーポリシー</Link>
            <Link href="/cancel" className="underline underline-offset-4">キャンセル案内</Link>
            <a href={lineHref} className="underline underline-offset-4">お問い合わせ</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
