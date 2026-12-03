# @hosikuzu/shared

Minecraft Bedrock Script API 用の共通コード（core / utils）。
各パックからは git 依存で取り込む:

```json
"@hosikuzu/shared": "github:hosikuzu-ragu/minecraft-script-shared#v0.1.0"
```

## 配布のルール
- TS ソースのまま配る（ビルド済み JS は配らない）。取り込む側の esbuild が
  パックのバンドル時に一緒にコンパイルする。
- `@minecraft/server` 等は peerDependencies。実物はゲームが提供し、
  バンドル側で external になる前提。
- 変更したら `package.json` の version を上げ、`v<version>` のタグを切る。
  各パックは好きなタイミングでタグを更新して追随する。

## 型チェック
```
npm install
npm run check        # stable ライン（@minecraft/server 2.10.0 の型で検証）
npm run check:beta   # beta ライン（beta 版 d.ts が手元にある環境用）
npm run check:tools  # 生成ツール
```

## EventManager（src/core/EventManager/）
実装はライン共通で1本。生成層（types / signals）だけが API バージョンごとに違う。
パック側は自分のラインのエントリを import する:
- stable ライン: `@hosikuzu/shared/core/EventManager/stable`
- beta ライン: `@hosikuzu/shared/core/EventManager/beta`

### 生成層の運用ルール（過去の不整合の教訓）
- 生成物は **対象バージョンの d.ts から丸ごと再生成** する。一部だけ差し替えない
  （旧 stable は beta 由来の types と古い signals が混ざり、型と実行時が食い違った）。
- 生成ファイルのヘッダに **生成元 d.ts のバージョン** を残す。
- 生成スクリプトの穴（ShutdownBeforeEvent のような誤変換）は手修正に頼らず、
  `tools/generate-types-n-signals.ts` の例外表に codify する。
- API バージョンが上がったら `generated/stable-<版>/` を作り直し、shared のタグを切る。
