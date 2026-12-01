// サイト全体の共通設定
// ドメイン変更時はここの SITE_URL を1行書き換えるだけでOK

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.yun-skin-care.com'

export const SITE_NAME = 'yun.skincare_'

export const SITE_TITLE = '元化粧品研究ゆんの肌診断｜スキンケアの選び方とおすすめ'

export const SITE_DESCRIPTION =
  '元化粧品研究・商品企画のゆんが、8問の肌診断と16問の毛穴診断、成分・処方から解説するスキンケアコラムを公開。肌悩みや成分から商品も探せます。'

export const INSTAGRAM_URL = 'https://www.instagram.com/yun.skincare_'
export const INSTAGRAM_HANDLE = '@yun.skincare_'

// フッターのアイコンと構造化データで使う公式アカウント（日本向けのみ）
export const SNS_LINKS = [
  { id: 'instagram', label: 'Instagram', href: INSTAGRAM_URL },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@yun.skincare' },
  { id: 'note', label: 'note', href: 'https://note.com/yun_skincare_' },
] as const
