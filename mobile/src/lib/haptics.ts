// Vibrations : une signature par type d'action, pour sentir ce qui se passe sans regarder.
import * as H from "expo-haptics";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const safe = (p: Promise<unknown>) => p.catch(() => {});

export const haptic = {
  /** Chaque bouton, onglet, interrupteur. */
  tap: () => safe(H.impactAsync(H.ImpactFeedbackStyle.Light)),
  /** Un cran : stepper, note, curseur. */
  tick: () => safe(H.selectionAsync()),
  /** Photo d'étiquette capturée. */
  capture: () => safe(H.impactAsync(H.ImpactFeedbackStyle.Heavy)),
  /** Action réussie (bouteilles rangées, exercice juste…). */
  success: () => safe(H.notificationAsync(H.NotificationFeedbackType.Success)),
  /** Erreur, action refusée. */
  error: () => safe(H.notificationAsync(H.NotificationFeedbackType.Error)),
  /** Attention : vin en déclin, alerte. */
  warning: () => safe(H.notificationAsync(H.NotificationFeedbackType.Warning)),
  /** Mode voiture : à toi de parler. */
  yourTurn: async () => { await safe(H.impactAsync(H.ImpactFeedbackStyle.Medium)); await wait(90); await safe(H.impactAsync(H.ImpactFeedbackStyle.Light)); },
};
