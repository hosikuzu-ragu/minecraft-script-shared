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
- 各パックは好きなタイミングでタグを更新して追随する。

### タグの付け方（2026-12-03 決定）
タグは「時系列のバージョン」ではなく「**どの API ライン向けか**」のラベル。
形式: `v<対象 @minecraft/server のバージョン>-<shared 側の改訂番号>`
- stable: `v2.10.0-1`、`v2.10.0-2`…（API が上がれば `v2.11.0-1` から）
- beta: `v<beta の API 部分>-beta.<ゲーム版>-<改訂>`、例 `v2.14.0-beta.1.27.0-1`。
  beta の完全な版文字列（-preview.<連番> まで）は生成ファイルのヘッダに残す。
- **古いライン向けのタグを後から出すのは問題ない**（例: v2.10.0-1 の後に
  v2.4.0-1）。git のタグはただの名前で、利用側はタグを exact に指定するため。
  ただし GitHub Releases の「Latest」は公開順で付くので、旧ライン向けは
  Release を作らずタグだけにすると誤認がない。
- `package.json` の version は対象 API バージョンに寄せる（改訂番号はタグのみ）。
- 両ライン同時更新の時は、同じコミットに両方のタグを付けてよい。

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
