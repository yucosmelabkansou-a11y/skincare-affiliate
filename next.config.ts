import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 予約公開の反映 API は実行時に content/column を読むため、記事ファイルを同梱する
  outputFileTracingIncludes: {
    '/api/revalidate-scheduled': ['./content/column/**/*'],
  },
  images: {
    // AVIF優先（WebPより2〜3割小さい）。変換結果のキャッシュを31日保持して
    // Vercelの再変換コストを抑える（商品画像は差し替え時にファイル名が変わる運用）
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      {
        // Vercel デフォルトドメインへのアクセスは独自ドメインへ 301 で寄せる
        // （duplicate content 解消・正規ドメインに SEO 資産集中）
        // プレビューデプロイ（*-{hash}.vercel.app）は対象外
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'skincare-affiliate.vercel.app',
          },
        ],
        destination: 'https://www.yun-skin-care.com/:path*',
        permanent: true,
      },
      // Keep the existing English detail links usable while the guide is paused.
      ...['/global/routines/:path*', '/global/products/:path*'].map((source) => ({
        source,
        destination: '/global',
        permanent: false,
      })),
      // 商品一覧はトップから /products へ移動。以前の絞り込みリンクは条件を保ったまま送る
      ...['cat', 'q'].map((key) => ({
        source: '/',
        has: [{ type: 'query' as const, key }],
        destination: '/products',
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
