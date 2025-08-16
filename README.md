# 🎓 GitHub Master - 初心者向けGitHub学習アプリ

[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-brightgreen)](https://kazu-4728.github.io/github-master-study-app-simple/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**純粋なHTML+CSS+JavaScript実装によるGitHub学習プラットフォーム**

初心者から上級者まで、Git・GitHubを効率よく習得できるモダンな学習アプリケーション。GitHub Pagesで公開されており、どこからでもアクセス可能です。

## 🌟 主要機能

### 📚 **完全な学習システム**
- **初心者コース**: Git/GitHub基本概念（4レッスン）
- **中級コース**: ブランチ戦略・マージコンフリクト（2レッスン）
- **上級コース**: GitHub Actions・高度なGit操作（2レッスン）
- **図解付き説明**: ビジュアルで理解しやすい学習体験

### 🧠 **インタラクティブクイズシステム**
- **基本知識**: Git/GitHub用語・概念（3問）
- **コマンドクイズ**: 実際のGitコマンド（3問）
- **ワークフロークイズ**: 開発フロー理解（3問）
- **リアルタイム採点**: 即座にフィードバック
- **詳細解説**: 正解・不正解の理由を丁寧に説明

### 💻 **実践練習環境**
- **仮想ターミナル**: ブラウザ内でGitコマンド練習
- **コマンド検証**: 入力したコマンドの動作を確認
- **学習データ永続化**: LocalStorageによる進捗保存

### 📊 **進捗管理システム**
- **学習進捗追跡**: 完了レッスン・クイズスコア管理
- **統計表示**: 学習時間・達成度の可視化
- **実績システム**: 学習マイルストーンの記録

## 🌐 ライブデモ

**[🚀 GitHub Pages で今すぐアクセス](https://kazu-4728.github.io/github-master-study-app-simple/)**

全機能を無料で体験できます！

## 🏗️ 技術仕様

### 💻 **フロントエンド技術**
- **HTML5**: セマンティックなマークアップ
- **CSS3**: モダンCSS（Grid/Flexbox/カスタムプロパティ）
- **Vanilla JavaScript**: フレームワーク不使用の軽量実装
- **Font Awesome 6.4.0**: 豊富なアイコンライブラリ

### 📱 **レスポンシブデザイン**
- **モバイルファースト**: スマートフォン最適化
- **タブレット対応**: 中間サイズデバイス完全対応
- **デスクトップ**: フル機能デスクトップ体験
- **ダークモード対応**: 目に優しい表示切り替え

### 🔧 **アーキテクチャ**
- **SPA（Single Page Application）**: ページ遷移なしのスムーズな体験
- **モジュラー設計**: 機能別JavaScript分割
- **データ駆動UI**: JSON構造による柔軟なコンテンツ管理
- **LocalStorage活用**: サーバー不要のデータ永続化

## 🚀 使い方ガイド

### 1️⃣ **学習開始**
1. **ホーム画面**で現在の進捗を確認
2. **学習パス**から興味のあるコースを選択
3. **レッスン**を順番に進める

### 2️⃣ **理解度チェック**
1. **クイズセクション**で知識をテスト
2. 間違えた問題は詳細解説で理解を深める
3. **カテゴリ別**に段階的な評価

### 3️⃣ **実践練習**
1. **ターミナルセクション**でコマンド練習
2. **help**コマンドで使用可能コマンド確認
3. 実際のGit操作をシミュレーション

### 4️⃣ **進捗管理**
- **自動保存**: 学習進捗は自動的にLocalStorageに保存
- **統計表示**: ホーム画面で学習状況を一目で確認
- **復習機能**: 完了したレッスンも何度でも復習可能

## 🎯 学習コンテンツ詳細

### 📚 **初心者コース（4レッスン）**
1. **Gitとは？** - バージョン管理システムの基本概念
2. **GitHubとは？** - クラウドリポジトリとソーシャルコーディング
3. **リポジトリの作成** - プロジェクトの始め方と初期設定
4. **コミットとプッシュ** - 変更の記録とアップロード

### 🌿 **中級コース（2レッスン）**
5. **ブランチ戦略** - Git Flow と効果的なブランチ管理
6. **マージコンフリクトの解決** - コンフリクト解決テクニック

### 🚀 **上級コース（2レッスン）**
7. **GitHub Actions入門** - CI/CDパイプライン構築
8. **高度なGit操作** - リベース・チェリーピック・サブモジュール

### 🧠 **クイズシステム（9問）**
- **基本知識クイズ** (3問): Git/GitHub用語・概念
- **コマンドクイズ** (3問): 実際のGitコマンド  
- **ワークフロークイズ** (3問): 開発フロー理解

## 🏗️ プロジェクト構造

```
github-master-study-app-simple/
├── index.html                   # メインHTMLファイル
├── css/
│   └── style.css               # メインスタイルシート
├── js/
│   ├── data.js                 # 学習データ・クイズデータ
│   └── app.js                  # メインアプリケーションロジック
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages自動デプロイ
├── README.md                   # このファイル
└── LICENSE                     # MITライセンス
```

## 🔧 開発・カスタマイズ

### 📦 **ローカル開発**
```bash
# リポジトリをクローン
git clone https://github.com/kazu-4728/github-master-study-app-simple.git
cd github-master-study-app-simple

# ローカルサーバーで確認（例：Python）
python -m http.server 8000

# ブラウザでアクセス
open http://localhost:8000
```

### 🎨 **カスタマイズ**
- **レッスン追加**: `js/data.js`の`LESSON_DATA`に新しいレッスンを追加
- **クイズ追加**: `js/data.js`の`QUIZ_DATA`に新しい質問を追加
- **スタイル変更**: `css/style.css`のCSS変数を調整
- **機能拡張**: `js/app.js`にカスタム機能を実装

### 🚀 **デプロイ**
GitHub Pagesへの自動デプロイがセットアップ済み：
1. `main`ブランチにプッシュ
2. GitHub Actions が自動実行
3. GitHub Pages に自動デプロイ

## 🌟 特徴・メリット

### ⚡ **軽量・高速**
- **フレームワーク不使用**: 軽量なバニラJavaScript実装
- **CDN活用**: Font AwesomeをCDNから読み込み
- **最小限の依存**: サーバー不要の完全クライアントサイド

### 📱 **完全レスポンシブ**
- **モバイルファースト設計**: スマートフォン最適化
- **アダプティブレイアウト**: 画面サイズに応じた最適表示
- **タッチフレンドリー**: タッチデバイスでの操作性向上

### 🔒 **セキュア・プライベート**
- **クライアントサイド**: データは全てローカルに保存
- **外部API不使用**: プライバシー完全保護
- **オフライン対応**: インターネット接続不要で学習継続

### 🎓 **教育的価値**
- **段階的学習**: 基礎から応用まで体系的構成
- **実践重視**: ターミナル練習で実用スキル習得
- **即座フィードバック**: クイズによる理解度確認

## 🤝 コントリビューション

プルリクエスト・イシュー報告を歓迎します！

### 🐛 **バグ報告**
[Issues](https://github.com/kazu-4728/github-master-study-app-simple/issues) でバグを報告してください。

### 💡 **機能提案**
新機能のアイデアや改善提案をお待ちしています。

### 🔧 **開発参加手順**
1. リポジトリをフォーク
2. 機能ブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 📄 ライセンス

このプロジェクトは [MIT License](LICENSE) の下で公開されています。

## 🙏 謝辞

- **[Font Awesome](https://fontawesome.com)** - 豊富なアイコンライブラリ
- **[GitHub](https://github.com)** - 素晴らしいプラットフォームと無料ホスティング
- すべての学習者とコントリビューター

## 📞 サポート・お問い合わせ

何か問題や質問がある場合：

1. **[Live Demo](https://kazu-4728.github.io/github-master-study-app-simple/)** で実際に試す
2. **[Issues](https://github.com/kazu-4728/github-master-study-app-simple/issues)** で問題を報告
3. **README** で詳細情報を確認

---

## 🎉 今すぐ始めよう！

**[🚀 GitHub Pages で学習開始](https://kazu-4728.github.io/github-master-study-app-simple/)**

GitHub・Git学習の新しい体験を今すぐお楽しみください！

[![Built with ❤️](https://img.shields.io/badge/Built%20with-❤️-red)](https://github.com/kazu-4728/github-master-study-app-simple)
[![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-brightgreen)](https://pages.github.com)

**純粋なHTML+CSS+JavaScriptで構築された最高のGitHub学習体験をお届けします！**