// サイト全体の共通設定
// ドメイン変更時はここの SITE_URL を1行書き換えるだけでOK

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.yun-skin-care.com'

export const SITE_NAME = 'yun.skincare_'

export const SITE_TITLE = '元化粧品研究ゆんの肌診断｜スキンケアの選び方とおすすめ'

export const SITE_DESCRIPTION =
  'Instagramフォロワー6万人超え。化粧品の処方開発・商品企画を経験したゆんが、肌診断・毛穴診断やスキンケア・ベースメイクの商品比較、成分・処方の解説を掲載。肌悩みやカテゴリーから商品を探せます。'

export const INSTAGRAM_URL = 'https://www.instagram.com/yun.skincare_'
export const INSTAGRAM_HANDLE = '@yun.skincare_'

// フッターのリンク集と構造化データで使う公式アカウント
export const SNS_LINKS = [
  { label: 'Instagram', sub: '@yun.skincare_', href: INSTAGRAM_URL },
  { label: 'YouTube', sub: '日本語チャンネル', href: 'https://www.youtube.com/@yun.skincare' },
  { label: 'YouTube（英語）', sub: 'Yun | Japanese Skincare', href: 'https://www.youtube.com/@yun.skincare1' },
  { label: 'Threads', sub: '@yun.skincare_', href: 'https://www.threads.com/@yun.skincare_' },
  { label: 'note', sub: '日本語の記事', href: 'https://note.com/yun_skincare_' },
  { label: 'Substack（英語）', sub: 'Yun Japanese skincare', href: 'https://substack.com/@yunskincare1jp' },
] as const
