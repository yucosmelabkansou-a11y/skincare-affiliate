import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
  description: 'yun.skincare_のCookie、アクセス解析、広告、診断データの取り扱いについて。',
  alternates: { canonical: `${SITE_URL}/privacy` },
}

export default function PrivacyPage() {
  return (
    <div className="page-shell yd-surface">
      <article className="yd-type mx-auto max-w-2xl space-y-8 px-5 py-10 leading-relaxed sm:px-8">
        <h1 className="yd-title">プライバシーポリシー</h1>
        <p>yun.skincare_（以下「当サイト」）における、Cookie、アクセス解析、広告などの取り扱いをご案内します。</p>

        <section className="space-y-3" aria-labelledby="analytics">
          <h2 id="analytics" className="yd-title">Cookieとアクセス解析</h2>
          <p>当サイトでは、サイトの利用状況を把握し、内容や使いやすさを改善するために Google Analytics 4（GA4）を利用しています。Google は、Cookie や端末・ブラウザの識別子などを使って、閲覧ページやサイト内での操作に関する情報を取得・処理することがあります。</p>
          <p>詳しくは<a className="underline" href="https://policies.google.com/technologies/partner-sites?hl=ja">提携サイトにおける Google のデータ利用</a>をご覧ください。Cookie はブラウザの設定で削除・制限できます。GA4による計測は<a className="underline" href="https://tools.google.com/dlpage/gaoptout?hl=ja">Google Analytics オプトアウト アドオン</a>で無効にすることもできます。</p>
        </section>

        <section className="space-y-3" aria-labelledby="diagnosis-data">
          <h2 id="diagnosis-data" className="yd-title">肌診断データの取り扱い</h2>
          <p>肌診断では、氏名やメールアドレスの入力は不要です。設問ごとの回答は、中断後に再開できるよう、お使いのブラウザ内に保存され、当サイトのサーバーには送信・保存されません。サイト改善のため、診断結果のタイプやお悩みの種類などを GA4 で集計します。診断の回答、肌タイプ、お悩みの種類を、広告の配信対象を選ぶためには利用しません。</p>
        </section>

        <section className="space-y-3" aria-labelledby="advertising">
          <h2 id="advertising" className="yd-title">第三者配信広告（Google AdSense）</h2>
          <p>Google AdSense の利用開始後は、コラム記事ページに広告を掲載する予定です。診断フォームや結果ページには Google 広告を設置しません。</p>
          <p>広告の配信時には、Google や提携する第三者の広告配信事業者・広告ネットワークが Cookie などを使用することがあります。Google の広告 Cookie により、当サイトや他のサイトへの過去のアクセスに基づいて、Google やそのパートナーが広告を表示する場合があります。</p>
          <p>パーソナライズド広告は<a className="underline" href="https://myadcenter.google.com/">Google マイ アド センター</a>で無効にできます。また、対応する第三者配信事業者については<a className="underline" href="https://optout.aboutads.info/">Digital Advertising Alliance の設定ページ</a>で選択できます。</p>
        </section>

        <section className="space-y-3" aria-labelledby="affiliates">
          <h2 id="affiliates" className="yd-title">アフィリエイト広告</h2>
          <p>当サイトは Amazon.co.jp および楽天市場のアフィリエイトプログラムに参加しています。掲載リンクを経由して商品を購入した場合、当サイトが紹介料を受け取ることがあります。リンク先での情報の取り扱いは、各サービスの方針をご確認ください。</p>
        </section>

        <section className="space-y-3" aria-labelledby="contact">
          <h2 id="contact" className="yd-title">お問い合わせ</h2>
          <p>当サイトの情報の取り扱いに関するご質問は、<Link className="underline" href="/contact">お問い合わせページ</Link>からお寄せください。</p>
        </section>
      </article>
    </div>
  )
}
