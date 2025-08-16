// GitHub Master - Learning Data
const LESSON_DATA = {
  beginner: [
    {
      id: "git-basics",
      title: "Gitとは？",
      description: "バージョン管理システムの基本概念を学びます",
      duration: 10,
      difficulty: "easy",
      content: `
        <div class="lesson-content">
          <h2><i class="fab fa-git-alt"></i> Gitとは？</h2>
          
          <div class="lesson-section">
            <h3>🎯 学習目標</h3>
            <ul>
              <li>Gitの基本概念を理解する</li>
              <li>バージョン管理の重要性を学ぶ</li>
              <li>Gitの主要な特徴を把握する</li>
            </ul>
          </div>

          <div class="lesson-section">
            <h3>📚 Gitとは</h3>
            <p><strong>Git</strong>は、プログラムのソースコードなどの変更履歴を管理する<strong>分散型バージョン管理システム</strong>です。</p>
            
            <div class="info-box">
              <h4>💡 バージョン管理とは？</h4>
              <p>ファイルの変更履歴を管理し、過去の状態に戻したり、変更点を比較したりできる仕組みです。</p>
            </div>
          </div>

          <div class="lesson-section">
            <h3>🔥 Gitの主要な特徴</h3>
            <div class="feature-grid">
              <div class="feature-card">
                <i class="fas fa-network-wired"></i>
                <h4>分散型</h4>
                <p>各開発者が完全な履歴を持つ</p>
              </div>
              <div class="feature-card">
                <i class="fas fa-bolt"></i>
                <h4>高速</h4>
                <p>ローカルでの操作が基本</p>
              </div>
              <div class="feature-card">
                <i class="fas fa-shield-alt"></i>
                <h4>安全</h4>
                <p>データの整合性を保証</p>
              </div>
              <div class="feature-card">
                <i class="fas fa-code-branch"></i>
                <h4>ブランチ</h4>
                <p>並行開発が簡単</p>
              </div>
            </div>
          </div>

          <div class="lesson-section">
            <h3>🏆 まとめ</h3>
            <ul>
              <li>Gitは分散型バージョン管理システム</li>
              <li>変更履歴を効率的に管理できる</li>
              <li>複数人での開発に最適</li>
              <li>高速で安全なデータ管理</li>
            </ul>
          </div>

          <div class="lesson-actions">
            <button class="btn btn-success" onclick="completeLesson('git-basics')">
              <i class="fas fa-check"></i> レッスン完了
            </button>
            <button class="btn btn-primary" onclick="nextLesson('github-intro')">
              次のレッスン <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `
    },
    {
      id: "github-intro",
      title: "GitHubとは？",
      description: "GitHubの基本機能とメリットを学びます",
      duration: 12,
      difficulty: "easy",
      content: `
        <div class="lesson-content">
          <h2><i class="fab fa-github"></i> GitHubとは？</h2>
          
          <div class="lesson-section">
            <h3>🎯 学習目標</h3>
            <ul>
              <li>GitHubの基本概念を理解する</li>
              <li>GitとGitHubの違いを把握する</li>
              <li>GitHubの主要機能を学ぶ</li>
            </ul>
          </div>

          <div class="lesson-section">
            <h3>🌐 GitHubとは</h3>
            <p><strong>GitHub</strong>は、Gitリポジトリのホスティングサービスです。世界中の開発者がコードを共有し、協力できるプラットフォームです。</p>
            
            <div class="comparison-table">
              <h4>Git vs GitHub</h4>
              <table>
                <tr>
                  <th>Git</th>
                  <th>GitHub</th>
                </tr>
                <tr>
                  <td>バージョン管理システム</td>
                  <td>Gitのホスティングサービス</td>
                </tr>
                <tr>
                  <td>ローカルで動作</td>
                  <td>クラウドベース</td>
                </tr>
                <tr>
                  <td>コマンドライン</td>
                  <td>Web UI + API</td>
                </tr>
              </table>
            </div>
          </div>

          <div class="lesson-section">
            <h3>✨ GitHubの主要機能</h3>
            <div class="feature-list">
              <div class="feature-item">
                <i class="fas fa-folder"></i>
                <h4>リポジトリ管理</h4>
                <p>コードを安全に保存・管理</p>
              </div>
              <div class="feature-item">
                <i class="fas fa-users"></i>
                <h4>コラボレーション</h4>
                <p>チームでの開発が簡単</p>
              </div>
              <div class="feature-item">
                <i class="fas fa-bug"></i>
                <h4>Issue管理</h4>
                <p>バグや機能要求を追跡</p>
              </div>
              <div class="feature-item">
                <i class="fas fa-code-branch"></i>
                <h4>Pull Request</h4>
                <p>コードレビューとマージ</p>
              </div>
            </div>
          </div>

          <div class="lesson-actions">
            <button class="btn btn-success" onclick="completeLesson('github-intro')">
              <i class="fas fa-check"></i> レッスン完了
            </button>
            <button class="btn btn-primary" onclick="nextLesson('repo-creation')">
              次のレッスン <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `
    },
    {
      id: "repo-creation",
      title: "リポジトリの作成",
      description: "GitHubでリポジトリを作成する方法を学びます",
      duration: 15,
      difficulty: "easy",
      content: `
        <div class="lesson-content">
          <h2><i class="fas fa-folder-plus"></i> リポジトリの作成</h2>
          
          <div class="lesson-section">
            <h3>🎯 学習目標</h3>
            <ul>
              <li>GitHubでリポジトリを作成する</li>
              <li>リポジトリの設定を理解する</li>
              <li>初期ファイルの作成方法を学ぶ</li>
            </ul>
          </div>

          <div class="lesson-section">
            <h3>📝 リポジトリ作成手順</h3>
            <ol>
              <li>GitHubにログイン</li>
              <li>「New repository」をクリック</li>
              <li>リポジトリ名を入力</li>
              <li>説明文を追加（任意）</li>
              <li>公開設定を選択</li>
              <li>「Create repository」をクリック</li>
            </ol>
          </div>

          <div class="lesson-section">
            <h3>⚙️ 重要な設定項目</h3>
            <div class="settings-grid">
              <div class="setting-item">
                <h4>🏷️ Repository name</h4>
                <p>プロジェクト名（英数字、ハイフン、アンダースコア）</p>
              </div>
              <div class="setting-item">
                <h4>🔒 Visibility</h4>
                <p>Public（公開）/ Private（非公開）</p>
              </div>
              <div class="setting-item">
                <h4>📄 README</h4>
                <p>プロジェクトの説明ファイル</p>
              </div>
              <div class="setting-item">
                <h4>🚫 .gitignore</h4>
                <p>追跡しないファイルを指定</p>
              </div>
            </div>
          </div>

          <div class="lesson-actions">
            <button class="btn btn-success" onclick="completeLesson('repo-creation')">
              <i class="fas fa-check"></i> レッスン完了
            </button>
            <button class="btn btn-primary" onclick="nextLesson('commit-push')">
              次のレッスン <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `
    },
    {
      id: "commit-push",
      title: "コミットとプッシュ",
      description: "変更をコミットしてGitHubにプッシュする方法を学びます",
      duration: 18,
      difficulty: "easy",
      content: `
        <div class="lesson-content">
          <h2><i class="fas fa-upload"></i> コミットとプッシュ</h2>
          
          <div class="lesson-section">
            <h3>🎯 学習目標</h3>
            <ul>
              <li>コミットの概念を理解する</li>
              <li>プッシュの意味を学ぶ</li>
              <li>基本的なGitコマンドを覚える</li>
            </ul>
          </div>

          <div class="lesson-section">
            <h3>💾 コミットとは</h3>
            <p><strong>コミット</strong>は、ファイルの変更を記録することです。スナップショットのように、その時点でのプロジェクトの状態を保存します。</p>
            
            <div class="workflow-diagram">
              <div class="workflow-step">
                <div class="step-icon"><i class="fas fa-edit"></i></div>
                <div class="step-label">編集</div>
                <div class="step-desc">ファイルを変更</div>
              </div>
              <div class="workflow-arrow">→</div>
              <div class="workflow-step">
                <div class="step-icon"><i class="fas fa-plus"></i></div>
                <div class="step-label">ステージング</div>
                <div class="step-desc">git add</div>
              </div>
              <div class="workflow-arrow">→</div>
              <div class="workflow-step">
                <div class="step-icon"><i class="fas fa-save"></i></div>
                <div class="step-label">コミット</div>
                <div class="step-desc">git commit</div>
              </div>
              <div class="workflow-arrow">→</div>
              <div class="workflow-step">
                <div class="step-icon"><i class="fas fa-cloud-upload-alt"></i></div>
                <div class="step-label">プッシュ</div>
                <div class="step-desc">git push</div>
              </div>
            </div>
          </div>

          <div class="lesson-section">
            <h3>🛠️ 基本コマンド</h3>
            <div class="command-examples">
              <div class="command-example">
                <code>git add .</code>
                <p>全ての変更をステージングエリアに追加</p>
              </div>
              <div class="command-example">
                <code>git commit -m "Initial commit"</code>
                <p>メッセージ付きでコミット</p>
              </div>
              <div class="command-example">
                <code>git push origin main</code>
                <p>mainブランチにプッシュ</p>
              </div>
            </div>
          </div>

          <div class="lesson-actions">
            <button class="btn btn-success" onclick="completeLesson('commit-push')">
              <i class="fas fa-check"></i> レッスン完了
            </button>
            <button class="btn btn-primary" onclick="nextLesson('branching')">
              次のレッスン <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `
    }
  ],
  intermediate: [
    {
      id: "branching",
      title: "ブランチ戦略",
      description: "ブランチを使った効率的な開発フローを学びます",
      duration: 20,
      difficulty: "medium",
      content: `
        <div class="lesson-content">
          <h2><i class="fas fa-code-branch"></i> ブランチ戦略</h2>
          
          <div class="lesson-section">
            <h3>🎯 学習目標</h3>
            <ul>
              <li>ブランチの概念を理解する</li>
              <li>Git Flowを学ぶ</li>
              <li>ブランチの作成・切り替え・マージを覚える</li>
            </ul>
          </div>

          <div class="lesson-section">
            <h3>🌿 ブランチとは</h3>
            <p><strong>ブランチ</strong>は、メインの開発から分岐した別の開発ラインです。新機能開発やバグ修正を独立して行えます。</p>
            
            <div class="branch-diagram">
              <div class="branch-line main">
                <span>main</span>
                <div class="commit"></div>
                <div class="commit"></div>
                <div class="commit merge"></div>
                <div class="commit"></div>
              </div>
              <div class="branch-line feature">
                <span>feature</span>
                <div class="commit"></div>
                <div class="commit"></div>
              </div>
            </div>
          </div>

          <div class="lesson-section">
            <h3>⚡ 基本ブランチコマンド</h3>
            <div class="command-examples">
              <div class="command-example">
                <code>git branch feature-login</code>
                <p>新しいブランチを作成</p>
              </div>
              <div class="command-example">
                <code>git checkout feature-login</code>
                <p>ブランチを切り替え</p>
              </div>
              <div class="command-example">
                <code>git checkout -b feature-login</code>
                <p>ブランチ作成と切り替えを同時実行</p>
              </div>
              <div class="command-example">
                <code>git merge feature-login</code>
                <p>ブランチをマージ</p>
              </div>
            </div>
          </div>

          <div class="lesson-actions">
            <button class="btn btn-success" onclick="completeLesson('branching')">
              <i class="fas fa-check"></i> レッスン完了
            </button>
            <button class="btn btn-primary" onclick="nextLesson('merge-conflicts')">
              次のレッスン <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `
    },
    {
      id: "merge-conflicts",
      title: "マージコンフリクトの解決",
      description: "コンフリクトが発生した時の対処法を学びます",
      duration: 25,
      difficulty: "medium",
      content: `
        <div class="lesson-content">
          <h2><i class="fas fa-exclamation-triangle"></i> マージコンフリクトの解決</h2>
          
          <div class="lesson-section">
            <h3>🎯 学習目標</h3>
            <ul>
              <li>マージコンフリクトの原因を理解する</li>
              <li>コンフリクトの解決方法を学ぶ</li>
              <li>コンフリクト防止のベストプラクティスを覚える</li>
            </ul>
          </div>

          <div class="lesson-section">
            <h3>⚠️ マージコンフリクトとは</h3>
            <p><strong>マージコンフリクト</strong>は、同じファイルの同じ行が異なるブランチで別々に編集された場合に発生します。</p>
            
            <div class="conflict-example">
              <h4>コンフリクトの例</h4>
              <pre><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
console.log("Hello World");
=======
console.log("こんにちは世界");
&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature-japanese</code></pre>
            </div>
          </div>

          <div class="lesson-section">
            <h3>🔧 解決手順</h3>
            <ol>
              <li>コンフリクトファイルを開く</li>
              <li>マーカーを確認（&lt;&lt;&lt;, ===, &gt;&gt;&gt;）</li>
              <li>どちらの変更を採用するか決定</li>
              <li>マーカーを削除して編集</li>
              <li>ファイルを保存</li>
              <li>git add してコミット</li>
            </ol>
          </div>

          <div class="lesson-section">
            <h3>💡 コンフリクト防止のコツ</h3>
            <ul>
              <li>頻繁にmainブランチから最新を取得</li>
              <li>小さな単位でコミット</li>
              <li>チーム内でのコミュニケーション</li>
              <li>同じファイルの同時編集を避ける</li>
            </ul>
          </div>

          <div class="lesson-actions">
            <button class="btn btn-success" onclick="completeLesson('merge-conflicts')">
              <i class="fas fa-check"></i> レッスン完了
            </button>
            <button class="btn btn-primary" onclick="nextLesson('github-actions')">
              次のレッスン <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `
    }
  ],
  advanced: [
    {
      id: "github-actions",
      title: "GitHub Actions入門",
      description: "CI/CDパイプラインの構築方法を学びます",
      duration: 30,
      difficulty: "hard",
      content: `
        <div class="lesson-content">
          <h2><i class="fas fa-robot"></i> GitHub Actions入門</h2>
          
          <div class="lesson-section">
            <h3>🎯 学習目標</h3>
            <ul>
              <li>GitHub Actionsの基本概念を理解する</li>
              <li>CI/CDパイプラインを構築する</li>
              <li>ワークフローファイルの書き方を学ぶ</li>
            </ul>
          </div>

          <div class="lesson-section">
            <h3>🤖 GitHub Actionsとは</h3>
            <p><strong>GitHub Actions</strong>は、GitHub上でCI/CD（継続的インテグレーション/継続的デプロイメント）を実現するためのプラットフォームです。</p>
            
            <div class="actions-workflow">
              <div class="workflow-step">
                <i class="fas fa-code"></i>
                <h4>コード変更</h4>
              </div>
              <div class="workflow-arrow">→</div>
              <div class="workflow-step">
                <i class="fas fa-play"></i>
                <h4>自動実行</h4>
              </div>
              <div class="workflow-arrow">→</div>
              <div class="workflow-step">
                <i class="fas fa-check"></i>
                <h4>テスト・デプロイ</h4>
              </div>
            </div>
          </div>

          <div class="lesson-section">
            <h3>📝 基本的なワークフロー</h3>
            <div class="code-example">
              <h4>.github/workflows/ci.yml</h4>
              <pre><code>name: CI
on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '14'
    - name: Install dependencies
      run: npm install
    - name: Run tests
      run: npm test</code></pre>
            </div>
          </div>

          <div class="lesson-actions">
            <button class="btn btn-success" onclick="completeLesson('github-actions')">
              <i class="fas fa-check"></i> レッスン完了
            </button>
            <button class="btn btn-primary" onclick="nextLesson('advanced-git')">
              次のレッスン <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `
    },
    {
      id: "advanced-git",
      title: "高度なGit操作",
      description: "リベース、チェリーピック、サブモジュールなどを学びます",
      duration: 35,
      difficulty: "hard",
      content: `
        <div class="lesson-content">
          <h2><i class="fas fa-magic"></i> 高度なGit操作</h2>
          
          <div class="lesson-section">
            <h3>🎯 学習目標</h3>
            <ul>
              <li>git rebaseの使い方を理解する</li>
              <li>git cherry-pickを学ぶ</li>
              <li>git submoduleの活用法を覚える</li>
            </ul>
          </div>

          <div class="lesson-section">
            <h3>🔄 Git Rebase</h3>
            <p><strong>Rebase</strong>は、コミット履歴を整理してより見やすくするための機能です。</p>
            
            <div class="rebase-diagram">
              <h4>Merge vs Rebase</h4>
              <div class="comparison">
                <div class="merge-example">
                  <h5>Merge</h5>
                  <div class="history">A-B-C-M</div>
                  <div class="history">└D-E-/</div>
                </div>
                <div class="rebase-example">
                  <h5>Rebase</h5>
                  <div class="history">A-B-C-D'-E'</div>
                </div>
              </div>
            </div>
          </div>

          <div class="lesson-section">
            <h3>🍒 Cherry Pick</h3>
            <p><strong>Cherry Pick</strong>は、特定のコミットだけを別のブランチに適用する機能です。</p>
            
            <div class="command-examples">
              <div class="command-example">
                <code>git cherry-pick &lt;commit-hash&gt;</code>
                <p>特定のコミットを現在のブランチに適用</p>
              </div>
              <div class="command-example">
                <code>git rebase -i HEAD~3</code>
                <p>直近3コミットをインタラクティブにリベース</p>
              </div>
              <div class="command-example">
                <code>git submodule add &lt;url&gt;</code>
                <p>サブモジュールを追加</p>
              </div>
            </div>
          </div>

          <div class="lesson-actions">
            <button class="btn btn-success" onclick="completeLesson('advanced-git')">
              <i class="fas fa-check"></i> レッスン完了
            </button>
            <button class="btn btn-primary" onclick="showCongratulations()">
              コース完了 <i class="fas fa-trophy"></i>
            </button>
          </div>
        </div>
      `
    }
  ]
};

const QUIZ_DATA = {
  basic: [
    {
      id: "q1",
      question: "Gitは何の略称ですか？",
      options: [
        "Global Information Tracker",
        "Git Is Not an acronym",
        "General Integration Tool",
        "GitHub Integration Technology"
      ],
      correct: 1,
      explanation: "Gitは実際には略称ではありません。作者のLinus Torvaldsが「愚か者」という意味でつけた名前です。"
    },
    {
      id: "q2",
      question: "GitHubの主な用途は何ですか？",
      options: [
        "画像の編集",
        "ソースコードのホスティングと管理",
        "動画の配信",
        "メールの送信"
      ],
      correct: 1,
      explanation: "GitHubは主にソースコードのホスティングと管理、そして開発者同士のコラボレーションのためのプラットフォームです。"
    },
    {
      id: "q3",
      question: "リポジトリとは何ですか？",
      options: [
        "プログラムの実行環境",
        "プロジェクトファイルと履歴を保存する場所",
        "データベースのテーブル",
        "サーバーの設定ファイル"
      ],
      correct: 1,
      explanation: "リポジトリは、プロジェクトのファイルとその変更履歴を保存する場所です。"
    }
  ],
  commands: [
    {
      id: "c1",
      question: "新しいGitリポジトリを初期化するコマンドは？",
      options: [
        "git start",
        "git init",
        "git new",
        "git create"
      ],
      correct: 1,
      explanation: "git init コマンドで新しいGitリポジトリを初期化します。"
    },
    {
      id: "c2",
      question: "ファイルをステージングエリアに追加するコマンドは？",
      options: [
        "git stage",
        "git add",
        "git put",
        "git push"
      ],
      correct: 1,
      explanation: "git add コマンドでファイルをステージングエリアに追加します。"
    },
    {
      id: "c3",
      question: "現在のリポジトリの状態を確認するコマンドは？",
      options: [
        "git info",
        "git show",
        "git status",
        "git check"
      ],
      correct: 2,
      explanation: "git status コマンドで現在のリポジトリの状態を確認できます。"
    }
  ],
  workflow: [
    {
      id: "w1",
      question: "Git Flowにおける主要な開発ブランチは？",
      options: [
        "master",
        "develop",
        "feature",
        "release"
      ],
      correct: 1,
      explanation: "Git Flowでは、developブランチが主要な開発ブランチとして使用されます。"
    },
    {
      id: "w2",
      question: "Pull Requestの主な目的は？",
      options: [
        "コードをダウンロードする",
        "コードレビューとマージの提案",
        "ブランチを削除する",
        "リポジトリをコピーする"
      ],
      correct: 1,
      explanation: "Pull Requestは、コードの変更をレビューしてもらい、メインブランチにマージしてもらうための仕組みです。"
    },
    {
      id: "w3",
      question: "CI/CDの「CI」は何の略ですか？",
      options: [
        "Code Integration",
        "Continuous Integration",
        "Computer Intelligence",
        "Central Information"
      ],
      correct: 1,
      explanation: "CIは「Continuous Integration（継続的インテグレーション）」の略です。"
    }
  ]
};

const TERMINAL_COMMANDS = {
  'help': {
    output: `Available commands:
  git init      - Initialize a new Git repository
  git status    - Show the repository status
  git add       - Add files to the staging area
  git commit    - Commit staged changes
  git log       - Show commit history
  git branch    - List, create, or delete branches
  git checkout  - Switch branches or restore files
  git merge     - Merge branches
  git push      - Push changes to remote repository
  git pull      - Pull changes from remote repository
  clear         - Clear the terminal
  help          - Show this help message`,
    type: 'info'
  },
  'git init': {
    output: 'Initialized empty Git repository in /demo/.git/',
    type: 'success'
  },
  'git status': {
    output: `On branch main
No commits yet
nothing to commit (create/copy files and use "git add" to track)`,
    type: 'info'
  },
  'git add .': {
    output: 'Files added to staging area.',
    type: 'success'
  },
  'git commit -m "Initial commit"': {
    output: `[main (root-commit) f7fde4f] Initial commit
 1 file changed, 1 insertion(+)
 create mode 100644 README.md`,
    type: 'success'
  },
  'git log': {
    output: `commit f7fde4fa22181865ea842ae721f0de43d10f5ed5 (HEAD -> main)
Author: Demo User <demo@example.com>
Date:   ${new Date().toISOString()}

    Initial commit`,
    type: 'info'
  },
  'git branch': {
    output: '* main',
    type: 'info'
  },
  'clear': {
    output: '',
    type: 'clear'
  }
};