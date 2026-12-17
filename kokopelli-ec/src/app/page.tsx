import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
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
const buy = 'inline-flex min-h-[52px] items-center justify-center gap-6 rounded-full bg-[#29277c] px-6 py-3.5 text-center font-bold text-white transition-colors hover:bg-[#234ba1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#29277c]';
const soft = 'inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#9a9dc7] px-5 py-3 text-sm font-bold text-[#29277c] transition-colors hover:bg-[#eceefa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#29277c]';
const label = 'text-xs font-bold tracking-[0.22em] text-[#45498b]';

export const metadata: Metadata = {
  title: { absolute: title },
  description: desc,
  alternates: { canonical: origin + '/' },
  robots: { index: true, follow: true },
  openGraph: { title, description: desc, url: origin + '/', siteName: 'ココペリ公式ストア', type: 'website', locale: 'ja_JP', images: [{ url: origin + '/images/image-4.webp', alt: 'ココペリ30mLの実物パッケージ' }] },
  twitter: { card: 'summary_large_image', title, description: desc, images: [origin + '/images/image-4.webp'] },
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
    <div className="bg-[#fbfbfe] text-[#211f4d] selection:bg-[#d3e5ff]">
      <PixelEvents />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product).replace(/</g, '\\u003c') }} />
      <a href="#main" className="sr-only z-50 bg-white p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">本文へ移動</a>
      <header className="border-b border-[#d9dcee]">
        <div className={edge + ' flex min-h-[72px] items-center justify-between gap-4'}>
          <Link href="/" aria-label="ココペリ公式ストア トップ" className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-[8px] bg-[#29277c] text-[15px] leading-none text-[#d5e5ff]">◆</span>
            <span className="text-sm font-bold tracking-wide">ココペリ <span className="hidden text-[10px] font-semibold text-[#45498b] sm:inline">公式ストア</span></span>
          </Link>
          <nav aria-label="メインメニュー" className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="#product" className="hover:underline">商品について</a>
            <a href="#use" className="hover:underline">使い方</a>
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
              ココペリ<span className="mt-3 block text-[0.53em] leading-snug tracking-tight text-[#45498b]">犬・猫用 ケイ素濃縮液</span>
            </h1>
            <p className="mt-5 max-w-[31rem] text-[15px] leading-7 text-[#494a66] sm:text-base">原材料は水とケイ素。いつもの食事に混ぜて使える、犬・猫用の栄養補助食品です。1本30mL。外箱の表示も、購入前にこのページで確認できます。</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-3xl font-bold tabular-nums">{formatYen(trialTotal)}</span>
              <span className="text-xs font-semibold text-[#494a66]">1本・税込・送料込み</span>
            </div>
            <p className="mt-1 text-xs leading-6 text-[#555570]">商品代 {formatYen(SINGLE_PRICE)} ＋ 送料 {formatYen(SHIPPING)}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href={trialHref} className={buy + ' w-full sm:w-auto'}>1本だけ購入する <span aria-hidden="true">↗</span></Link>
              <a href="#buy" className="text-sm font-bold underline decoration-[#7d8e7c] underline-offset-4">セット・定期便を見る</a>
            </div>
            <p className="mt-4 text-xs leading-6 text-[#555570]">単品は1回のみ。定期購入にはなりません。</p>
          </div>
          <figure className="relative isolate overflow-hidden rounded-xl border border-[#d9dcee] bg-[#e9edfb] sm:rounded-[1.35rem]">
            <div className="flex items-center justify-between gap-4 border-b border-[#cdd3ee] px-4 py-3 text-xs font-semibold text-[#45498b] sm:px-6">
              <span>お届けする商品</span><span>ココペリ ／ 30mL</span>
            </div>
            <a href="/images/image-4.webp" aria-label="ココペリの外箱正面の実物写真を拡大" className="group relative block bg-[#dde4f5] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#211f4d]">
              <div className="relative mx-auto aspect-[0.79] w-full max-w-[455px]">
                <Image src="/images/image-4.webp" alt="白い箱に青紫の模様とココペリのロゴが印刷された実物パッケージの正面" fill priority sizes="(min-width: 640px) 455px, 92vw" className="object-cover object-[center_56%]" />
              </div>
              <span aria-hidden="true" className="absolute right-4 bottom-4 rounded-sm bg-white px-2.5 py-1 text-xs font-semibold text-[#29277c] underline-offset-2 group-hover:underline">写真を拡大 ↗</span>
            </a>
            <figcaption className="px-4 py-3 text-xs leading-5 text-[#494a66] sm:px-6">商品パッケージ正面の実写。<a href="#label" className="font-bold underline underline-offset-4">裏面の表示を見る</a></figcaption>
          </figure>
        </section>
        <aside aria-label="お届けと返品のご案内" className={edge + ' pb-9 sm:pb-12'}>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-[#d9dcee] bg-[#d9dcee] sm:grid-cols-3">
            <div className="bg-[#ffffff] px-5 py-3.5"><p className="text-xs text-[#45498b]">製造</p><p className="mt-1 text-sm font-bold">宮崎県都城市で製造</p></div>
            <div className="bg-[#ffffff] px-5 py-3.5"><p className="text-xs text-[#45498b]">日本国内へのお届け</p><p className="mt-1 text-sm font-bold">ご注文確認後、3〜5営業日以内に発送</p></div>
            <div className="bg-[#ffffff] px-5 py-3.5"><p className="text-xs text-[#45498b]">返品・返金</p><Link href="/tokushoho" className="mt-1 inline-flex min-h-[24px] items-center text-sm font-bold underline underline-offset-4">到着後30日以内・条件を確認</Link></div>
          </div>
        </aside>
        <section id="product" aria-labelledby="product-title" className="scroll-mt-8 border-y border-[#d9dcee] bg-[#f0f2fc]">
          <div className={edge + ' grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[1.1fr_.9fr] lg:gap-16'}>
            <div>
              <p className={label}>01　商品について</p>
              <h2 id="product-title" className="mt-3 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">ココペリの商品情報</h2>
              <dl className="mt-6 divide-y divide-[#d1d5eb] border-y border-[#d1d5eb] text-sm leading-6">
                {[
                  ['対象', '犬・猫'],
                  ['名称', '動物用栄養補助食品'],
                  ['原材料', '水、ケイ素'],
                  ['内容量', '1本 30mL'],
                  ['使い方', '商品パッケージの給与量と使用方法を守って与えてください。'],
                  ['製造元', '株式会社シリカラボ（宮崎県都城市）'],
                ].map(([key, value]) => (
                  <div key={key} className="grid grid-cols-[6rem_1fr] gap-3 py-3">
                    <dt className="font-bold">{key}</dt><dd className="text-[#494a66]">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-6 text-[#494a66]">本品は医薬品ではありません。療養中や投薬中の場合は、使用前にかかりつけの獣医師にご相談ください。</p>
            </div>
            <figure id="label" className="scroll-mt-8 rounded-xl border border-[#d9dcee] bg-white p-5 sm:p-8">
              <a href="/images/image-11.webp" className="relative block h-56 overflow-hidden rounded-xl bg-white focus-visible:outline-2 focus-visible:outline-offset-4 sm:h-64" aria-label="原材料と給与方法のパッケージ画像を拡大">
                <Image src="/images/image-11.webp" alt="ココペリの外箱に記載された原材料・給与方法" fill sizes="(min-width: 1024px) 470px, 90vw" className="object-contain" />
              </a>
              <figcaption className="mt-4 text-center text-xs font-semibold text-[#494a66]">外箱の成分・給与方法を見る（画像を押すと拡大）</figcaption>
            </figure>
          </div>
        </section>
        <section id="use" aria-labelledby="use-title" className={edge + ' scroll-mt-8 py-12 sm:py-16'}>
          <div className="grid gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <p className={label}>使い方</p>
              <h2 id="use-title" className="mt-3 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">ごはんに混ぜる前に、<br />外箱の目安を確認。</h2>
              <p className="mt-4 max-w-[33rem] text-sm leading-7 text-[#494a66] sm:text-base">体重に応じた給与の目安と注意点が、箱の裏面に書かれています。初めて与えるときは、箱に記載の初期給与の注意もお読みください。</p>
              <ol className="mt-6 divide-y divide-[#d1d5eb] border-y border-[#d1d5eb] pl-0 text-sm leading-6">
                <li className="grid grid-cols-[2.25rem_1fr] gap-3 py-3"><span className="font-bold text-[#1957a8]">01</span><div><strong>体重に合った量を確認</strong><p className="mt-1 text-[#494a66]">お手元の外箱に記載された給与量を基準にしてください。</p></div></li>
                <li className="grid grid-cols-[2.25rem_1fr] gap-3 py-3"><span className="font-bold text-[#1957a8]">02</span><div><strong>食事に混ぜて使えます</strong><p className="mt-1 text-[#494a66]">使い方に迷うときや、体調・服薬に不安がある場合は、かかりつけの獣医師へ。</p></div></li>
                <li className="grid grid-cols-[2.25rem_1fr] gap-3 py-3"><span className="font-bold text-[#1957a8]">03</span><div><strong>保管は、直射日光と高温多湿を避けて</strong><p className="mt-1 text-[#494a66]">外箱の保管方法を守ってください。</p></div></li>
              </ol>
            </div>
            <div className="rounded-xl border border-[#d9dcee] bg-[#f0f2fc] p-5 sm:p-8">
              <p className={label}>パッケージに記載の成分</p>
              <h3 className="mt-3 text-xl font-bold">栄養成分表示</h3>
              <table className="mt-5 w-full border-collapse text-sm">
                <caption className="sr-only">外箱記載の成分濃度</caption>
                <thead><tr className="border-b border-[#b4bbdf] text-[#45498b]"><th className="pb-2 text-left" scope="col">成分</th><th className="pb-2 text-right" scope="col">濃度</th></tr></thead>
                <tbody className="divide-y divide-[#d1d5eb]">
                  {[['水溶性ケイ素','10,000 mg/L'],['カリウムイオン','470 mg/L'],['ナトリウムイオン','17 mg/L'],['マグネシウムイオン','6.9 mg/L'],['カルシウムイオン','16 mg/L']].map(([n,v])=><tr key={n}><th scope="row" className="py-3 text-left font-semibold">{n}</th><td className="py-3 text-right tabular-nums">{v}</td></tr>)}
                </tbody>
              </table>
              <p className="mt-4 text-xs leading-6 text-[#494a66]">数値は濃縮液の成分濃度で、1回に与える量ではありません。</p>
              <a href="/images/image-11.webp" className="mt-2 inline-flex min-h-[44px] items-center text-sm font-bold underline underline-offset-4">箱の裏面を実物写真で確かめる ↗</a>
            </div>
          </div>
        </section>
        <section id="buy" aria-labelledby="buy-title" className={edge + ' scroll-mt-8 py-14 sm:py-20'}>
          <p className={label}>02　ご注文</p>
          <h2 id="buy-title" className="mt-3 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">セット・定期便も選べます</h2>
          <div className="mt-7 rounded-[1.8rem] bg-[#23215f] px-6 py-6 text-white sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#cadbff]">1回のみ・定期契約なし</p>
              <h3 className="mt-2 text-2xl font-bold">お試し1本 <span className="text-base font-normal text-[#d3e5ff]">30mL</span></h3>
              <p className="mt-2 text-sm leading-6 text-[#e4ecff]">商品代 {formatYen(SINGLE_PRICE)} ＋ 送料 {formatYen(SHIPPING)} ＝ <strong>{formatYen(trialTotal)}（税込）</strong></p>
            </div>
            <Link href={trialHref} className="mt-5 flex min-h-[52px] items-center justify-center gap-6 rounded-full bg-[#f1f4ff] px-6 py-3.5 text-center font-bold text-[#23215f] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-0 sm:shrink-0">1本だけ購入する <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {alternatives.map((o) => (
              <article key={o.id} className="rounded-[1.35rem] border border-[#d9dcee] bg-[#ffffff] p-5">
                <h3 className="text-lg font-bold">{o.name}</h3>
                <p className="mt-1 text-xs text-[#494a66]">{o.detail} ／ 送料無料</p>
                <p className="mt-3 text-2xl font-bold tabular-nums">{formatYen(o.amount)}{o.id === 'subscription' ? <span className="text-sm"> / 月</span> : null}<span className="ml-2 text-xs font-normal text-[#494a66]">税込</span></p>
                <Link href={'/checkout?plan=' + o.id} className={soft + ' mt-4 w-full'}>{o.name}を選ぶ <span aria-hidden="true" className="ml-2">↗</span></Link>
              </article>
            ))}
          </div>
          <p className="mt-5 max-w-[52rem] text-xs leading-6 text-[#494a66]">決済はStripeへ移動します。配送・返品の条件や定期便の解約については、<Link href="/tokushoho" className="font-bold underline underline-offset-4">特定商取引法に基づく表記</Link>をご購入前にご確認ください。</p>
        </section>
        <section aria-labelledby="delivery-title" className="border-t border-[#d9dcee] bg-white">
          <div className={edge + ' py-12 sm:py-16'}>
            <p className={label}>ご注文からお届けまで</p>
            <h2 id="delivery-title" className="mt-3 text-3xl font-bold tracking-tight">支払い・発送・返品</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                ['お支払い', 'Stripeの決済画面で確定します。単品の表示総額は、1本4,000円（税込・送料込み）です。'],
                ['国内発送', 'ご注文確認後、3〜5営業日以内に発送します。お届け日そのものではなく、発送までの目安です。'],
                ['ご相談・返品', '返金申請は商品到着後30日以内。申請方法や条件はご購入前にご確認ください。'],
              ].map(([n,t])=><div key={n} className="border-t-2 border-[#2953a4] bg-[#f0f2fc] px-5 py-5"><h3 className="font-bold">{n}</h3><p className="mt-2 text-sm leading-7 text-[#494a66]">{t}</p></div>)}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm font-bold">
              <Link href="/tokushoho" className="inline-flex min-h-[44px] items-center underline underline-offset-4">販売・返品条件を確認する</Link>
              <a href={lineHref} className="inline-flex min-h-[44px] items-center underline underline-offset-4">購入前に公式LINEで質問する</a>
            </div>
          </div>
        </section>
        <section id="faq" aria-labelledby="faq-title" className="scroll-mt-8 border-y border-[#d9dcee] bg-[#f0f2fc]">
          <div className={edge + ' grid gap-7 py-12 sm:py-16 lg:grid-cols-[.62fr_1fr] lg:gap-14'}>
            <div><p className={label}>03　ご購入前に</p><h2 id="faq-title" className="mt-3 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">よくある質問</h2><a href={lineHref} className="mt-5 inline-flex min-h-[44px] items-center text-sm font-bold underline underline-offset-4">公式LINEで問い合わせる</a></div>
            <div className="space-y-3">
              {questions.map(([q, answer]) => (
                <details key={q} className="rounded-xl border border-[#d9dcee] bg-[#ffffff] px-4 py-1 sm:px-5">
                  <summary className="min-h-[44px] cursor-pointer py-3 text-sm leading-6 font-bold focus-visible:outline-2 focus-visible:outline-offset-2">{q}</summary>
                  <p className="pb-4 pt-1 text-sm leading-7 text-[#494a66]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="help-title" className={edge + ' py-10 sm:py-14'}>
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[#d9dcee] p-6">
            <div><h2 id="help-title" className="text-xl font-bold">購入済みのお客様へ</h2><p className="mt-1 text-sm leading-6 text-[#494a66]">ご注文や定期便の確認は、マイページから。</p></div>
            <Link href="/login" className={soft}>マイページ</Link>
          </div>
          <details className="mt-4 rounded-xl border border-[#d9dcee] px-4 py-1">
            <summary className="min-h-[44px] cursor-pointer py-3 text-sm font-bold">はじめての会員登録</summary>
            <div className="py-3"><MemberRegistration /></div>
          </details>
        </section>
      </div>
      <footer className="border-t border-[#d9dcee]">
        <div className={edge + ' flex flex-wrap items-start justify-between gap-5 py-8 text-xs leading-6 text-[#494a66]'}>
          <div><p className="font-bold text-[#211f4d]">ココペリ公式ストア</p><p>販売：カムトゥル（Come true）</p></div>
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
