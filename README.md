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
npm run check   # tsc --noEmit
```
