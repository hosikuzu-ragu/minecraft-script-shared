// stable 2.11.0 ライン用エントリ: stable の生成層で組み立てた eventManager。
// 使い方（パック側）:
//   import { eventManager } from "@hosikuzu/shared/core/EventManager/stable";
import { createEventManager } from "./factory.ts";
import { EventSignals } from "./generated/stable-2.11.0/signals.ts";

export type {
  SystemAfterEventMap,
  SystemBeforeEventMap,
  WorldAfterEventMap,
  WorldBeforeEventMap,
} from "./generated/stable-2.11.0/types.ts";

export const eventManager = createEventManager({
  worldBefore: EventSignals.WorldBeforeEventSignals,
  worldAfter: EventSignals.WorldAfterEventSignals,
  systemBefore: EventSignals.SystemBeforeEventSignals,
  systemAfter: EventSignals.SystemAfterEventSignals,
});
