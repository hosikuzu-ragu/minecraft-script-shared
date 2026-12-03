// 共通 core の置き場。
// - EventManager は src/core/EventManager/ に実装済み。
//   パック側はライン別のサブパスから import する:
//     "@hosikuzu/shared/core/EventManager/stable"（stable 2.10.0 ライン）
//     "@hosikuzu/shared/core/EventManager/beta"（beta ライン）
// - その他の土台処理は既存パックから順次ここへ集約していく。
export {};
