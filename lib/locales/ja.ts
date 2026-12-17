import type { SiteContent } from "../content";
export const ja: SiteContent = {
meta: { title: "STKCraft — オープンな宇宙ミッション解析", description: "STKCraft はオープンソースの宇宙ミッション解析ソフトウェアです。衛星、地上局、センサー、目標からシナリオを構築し、軌道を伝播して、いつ、どのくらいの時間、互いに見通せるかを正確に把握できます。", ogTitle: "STKCraft — 空が開く、その時を知る。", ogDescription: "オープンソースの宇宙ミッション解析。シナリオを構築し、軌道を伝播し、可視時間帯を読み取ります。" },
nav: { craft: "製品", workspace: "ワークスペース", modules: "モジュール", family: "spacelibre", principles: "原則", status: "開発状況", start: "はじめる", source: "GitHub", menu: "メニューを開く", close: "メニューを閉じる", primary: "メインナビゲーション", sections: "セクション", skip: "本文へスキップ" },
modules: {
kicker: "モジュール / 計算エンジンを使う", meta: "オンラインワークスペース · Rust ライブラリ", title: "時刻から、空間の幾何へ。", lede: "ブラウザーで GeoCalc を開くか、独立した幾何・時刻モジュールでアプリケーションを構築できます。ワークスペースは両方のエンジンを一つの画面にまとめます。", open: "GeoCalc を開く", source: "ソースを見る",
items: [
{ name: "STKCraft GeoCalc", kind: "オンラインワークスペース + 幾何ライブラリ", description: "ローカルの SPICE カーネルを利用する対話型ワークスペースで、太陽系の幾何、状態ベクトル、イベント検索を探索できます。時刻変換と API リファレンスも備えています。", online: true, source: "https://github.com/spacelibres/STKCraft-Geocalc" },
{ name: "STKCraft-time", kind: "時刻ライブラリ · GeoCalc に統合", description: "UTC、TAI、TT、TDB/ET、GPS、UT1、宇宙機時計のツールを提供する再利用可能な Rust モジュールです。GeoCalc で時刻処理を利用することも、自分のアプリケーションに組み込むこともできます。", online: false, source: "https://github.com/spacelibres/STKCraft-time" }
] },
header: { language: "言語を選択", languageShort: "日本語", themeLight: "ライトテーマに切り替える", themeDark: "ダークテーマに切り替える", github: "GitHub" },
hero: { eyebrow: "宇宙ミッション解析 · オープンソース", wordmark: "STKCRAFT", title: "空が開く、その時を知る。", lede: "STKCraft はオープンソースの宇宙ミッション解析ソフトウェアです。衛星、地上局、センサー、目標からシナリオを構築し、軌道を伝播して、いつ、どのくらいの時間、互いに見通せるかを正確に把握できます。", primary: "STKCraft を知る", secondary: "ソースを見る", meta: "オープンソース · 純粋な Rust · 初期アルファ版 · サブスクリプション不要", by: "spacelibre によるオープンソースの宇宙ミッション解析プロジェクト。" },
craft: { kicker: "01 / 製品", meta: "ミッション解析 · 純粋な Rust", titleA: "ミッション解析を、", titleB: "誰もが使えるものに。", lede: "STKCraft は、エージェントからも操作できるネイティブの軌道解析ワークスペースです。シナリオを構築し、軌道を伝播して、本当に重要な問いに答えます。誰が、何を、いつ、どのくらいの時間見通せるのでしょうか。", cards: [
{ index: "01", title: "すべてのパスを把握する。", body: "衛星、地上局、センサー、目標を一つのシナリオにまとめ、時間軸に沿って伝播します。パスの回数だけでなく、一つひとつの可視時間帯を読み取れます。" },
{ index: "02", title: "もっともらしさより正確さを。", body: "SGP4 は公式の検証ベクトルと、時刻系は SOFA と、可視性の幾何は手計算できる事例と照合します。検証できない場合は、そのことを明示します。" },
{ index: "03", title: "閉じた箱ではなく、エンジン。", body: "すべての操作がコマンドです。メニュー、CLI、JSON 制御チャネル、MCP サーバーは同じコマンド ID を使うため、人ができる操作はエージェントにもできます。" }
] },
workspace: { kicker: "02 / ミッションワークスペース", meta: "一つのシナリオ · 一つの時間軸", title: "ミッションを、目に見える形に。", lede: "シナリオ、軌道、解析結果を一つのワークスペースに。時刻を動かして幾何関係の変化を眺め、パスの回数だけでなく、各パスの詳細を読み取れます。", annotations: [
{ label: "軌道と地上軌跡", body: "ドラッグで地球を回転できます。実線は ISS の軌道、破線は地表に投影した軌跡です。" },
{ label: "パスの再生", body: "パスを選択すると最大仰角の時刻に移動します。再生すると距離と仰角の変化を確認できます。" },
{ label: "模擬衛星群", body: "模擬衛星 576 機のうち、地上局から見た仰角が 10° 以上の衛星を緑の線で結びます。" }
], console: {
windowTitle: "STKCRAFT / 現地のパス",
      station: "地上局",
      ip: "IP 推定",
      locating: "位置を推定中…",
      unavailable: "IP から推定できません。緯度と経度を入力してください。",
      latitude: "緯度",
      longitude: "経度",
      apply: "地上局を設定",
      cancel: "キャンセル", tag: "初期アルファ版", scenarioTab: "シナリオ", fleet: "模擬低軌道衛星群",
      visible: "可視衛星数",
      peak: "最大仰角",
      drag: "ドラッグで回転",
      speed: "再生速度",
      outside: "しきい値未満",
      zoomIn: "拡大",
      zoomOut: "縮小",
      footprint: "地上局の可視域", scenario: "シナリオ", layers: "レイヤー", groundTrack: "地上軌跡", accessCone: "可視範囲の円錐", labels: "ラベル", satellite: "ISS", satelliteMeta: "低軌道 · 420 km",  accessWindows: "可視時間帯", status: "状態", elevation: "仰角", range: "距離", inPass: "可視範囲内", belowHorizon: "地平線より下", nextPass: "次のパス", illustrative: "概念図の軌道 · SGP4 の計算結果ではありません", orbit: "軌道", stationKey: "地上局", accessKey: "可視性", utc: "UTC", day: "24時間", play: "シナリオを再生", pause: "シナリオを一時停止", timeLabel: "時刻（UTC）", windowLabel: "パス", duration: "分", noWindows: "この日に可視時間帯はありません", stageLabel: "ISS の地上軌跡、地上局、可視性の幾何関係を示す正射投影の地球概念図。", reset: "リセット"
} },
family: { kicker: "03 / spacelibre", meta: "オープンソース · 知識の共有", title: "宇宙は、すべての人のもの。", lede: "STKCraft は spacelibre のオープンソースプロジェクトです。誰もが利用しやすい宇宙ミッション解析ツールを開発し、ソースコード、手法、検証の根拠を共有しています。", featuredNote: "spacelibre のプロジェクト", featuredName: "STKCraft", featuredCategory: "宇宙ミッション解析 · 幾何 · 時刻", featuredStatus: "オープンソース", apps: [{ name: "spacelibre", category: "開かれた協働" }], seeAll: "spacelibre を知る", note: "組織のページを訪ね、ソースコードに貢献し、独立した幾何・時刻モジュールを活用できます。" },
principles: { kicker: "04 / 原則", meta: "開かれた技術開発の原則", titleA: "変わらない原則。", titleB: "広がる空。", lede: "公開された手法、再現可能な検証、誰もが使いやすいツールを、開発の共通基準としています。", items: [
{ index: "01", title: "オープンソース", body: "MIT または Apache-2.0。読み、フォークし、その上に構築できます。ソースコードそのものが製品です。" },
{ index: "02", title: "もっともらしさより正確さを", body: "数値処理の各層に公開された参照資料があります。値を検証できない場合は、推測せずエラーを返します。" },
{ index: "03", title: "ネイティブの実行環境", body: "純粋な Rust からデスクトップアプリにコンパイルします。Electron や WebView を使わず、ウィンドウ内にブラウザーを組み込みません。" },
{ index: "04", title: "エージェントを前提に設計", body: "すべてのユーザー操作がコマンドです。CLI、JSON 制御チャネル、MCP サーバーから、人の操作と同じエンジンを利用できます。" },
{ index: "05", title: "あなたのシナリオを、あなたの端末で", body: "ファイルはローカルに保存します。テレメトリーやライセンスサーバーはなく、作業のためにクラウドとの通信を待つ必要もありません。" },
{ index: "06", title: "どの環境でも", body: "macOS、Windows、Linux、FreeBSD、そして WebAssembly を使うブラウザー。一つの Rust コードベースで、すべてのプラットフォームを対等に扱います。" }
] },
status: { kicker: "05 / 開発状況", meta: "初期アルファ版 · 開発進行中", titleA: "開発を公開し、", titleB: "根拠とともに届ける。", lede: "STKCraft はまだ初期段階です。このページでもその状況を明示しています。実装済みの機能は公開資料と照合して検証し、未実装の機能はロードマップに記載しています。", shippedTitle: "実装済み", nextTitle: "開発中", shipped: [
"型で区別された時刻系、うるう秒、2分割ユリウス日",
"AIAA の検証ベクトルと照合した SGP4 / SDP4 軌道伝播",
"SOFA と照合した参照座標系と回転",
"衛星と地上局の可視性の幾何計算",
"シナリオ文書、コマンドレジストリ、CLI",
"3D ビューポートとネイティブウィンドウ",
"検証済みカーネルによる天体暦、惑星、衛星",
"MCP サーバー、スキル、モデルインターフェース",
"センサー、目標、可視時間帯",
"オフライン検索可能な CCSDS・NAIF 資料集"
], next: ["地球上への目標の描画", "最新コマンドのウィンドウへの統合", "グリッドまたはポリゴンのカバレッジ解析", "複数衛星シナリオの時間軸", "拡張ストアとチーム用シナリオ"], calloutTitle: "インストーラーは準備中。ソースは公開済み。", calloutBody: "今すぐソースから STKCraft をビルドし、ロードマップを読み、GitHub でリリースを追跡できます。最初のインストーラーもそこで公開します。", calloutLink: "ソースを読む", releasesLink: "リリースを追跡", evidence: ["MIT / Apache-2.0", "純粋な Rust", "テレメトリーなし", "macOS · Windows · Linux · Web"] },
start: { kicker: "06 / はじめる", meta: "オープンソース · 無料", titleA: "一緒に", titleB: "つくりませんか。", lede: "ソースを読み、開発の進捗を追い、spacelibre コミュニティとともに貢献できます。", github: "GitHub でスターを付ける", discord: "GitHub Discussions に参加", source: "ソースを読む", code: "git clone https://github.com/spacelibres/STKCraft.git\ncd STKCraft\ncargo run --release -p stkcraft", footnote: "初期アルファ版のため、未完成の画面や機能があります。今後の予定はロードマップで確認できます。" },
footer: { blurb: "spacelibre によるオープンソースの宇宙ミッション解析プロジェクト。Rust で開発され、無料で利用でき、ソースコードも確認できます。", columns: [
{ title: "製品", links: [
{ label: "STKCraft について", href: "#craft" }, { label: "ワークスペース", href: "#workspace" },
{ label: "GeoCalc を開く", href: "https://geocalc.stkcraft.com/" },
{ label: "GeoCalc のソース", href: "https://github.com/spacelibres/STKCraft-Geocalc" },
{ label: "時刻モジュール", href: "https://github.com/spacelibres/STKCraft-time" },
{ label: "原則", href: "#principles" }, { label: "開発状況", href: "#status" }
] },
{ title: "spacelibre", links: [
{ label: "spacelibre", href: "https://github.com/spacelibres" },
{ label: "オープンソースプロジェクト", href: "https://github.com/spacelibres" },
{ label: "GeoCalc", href: "https://github.com/spacelibres/STKCraft-Geocalc" },
{ label: "STKCraft-time", href: "https://github.com/spacelibres/STKCraft-time" },
{ label: "ビジュアルアイデンティティ", href: "https://vi.spacelibre.cn" }
] },
{ title: "資料", links: [
{ label: "GitHub", href: "https://github.com/spacelibres/STKCraft" },
{ label: "リリース", href: "https://github.com/spacelibres/STKCraft/releases" },
{ label: "README", href: "https://github.com/spacelibres/STKCraft#readme" },
{ label: "ロードマップ", href: "https://github.com/spacelibres/STKCraft/blob/main/ROADMAP.md" }
] },
{ title: "コミュニティ", links: [
{ label: "GitHub Discussions", href: "https://github.com/spacelibres/STKCraft/discussions" },
{ label: "spacelibre", href: "https://github.com/spacelibres" },
{ label: "GitHub", href: "https://github.com/spacelibres" }
] }
], copyright: "© 2026 STKCraft コントリビューター", license: "MIT / Apache-2.0", free: "無料のオープンソース", trademark: "STKCraft は spacelibre のオープンソースプロジェクトです。プロジェクトのコードと第三者の素材には、それぞれのライセンスが適用されます。" }
};
