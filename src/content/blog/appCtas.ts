export interface ArticleAppCta {
  /** Exact H2 text the mid-article card sits above. A test checks that it exists. */
  beforeHeading: string;
  title: string;
  body: string;
}

/**
 * App cards for the most-read articles, matched to what each reader came for.
 * Placed in the first half because half of readers leave around the midpoint.
 * Copy must not promise relief or that a food is safe.
 */
export const articleAppCtas: Record<string, ArticleAppCta> = {
  "gerd-and-alcohol": {
    beforeHeading: "Tips for Drinking Socially With GERD",
    title: "Find out which drinks bother you",
    body: "Log drinks, meals and symptoms in GERDBuddy, and see which ones tend to line up with your reflux.",
  },
  "gerd-flare-up": {
    beforeHeading: "What to Eat During a Flare-Up",
    title: "What set this one off?",
    body: "Log what you ate and how you feel. GERDBuddy shows which foods tend to come before your flares, and has guided breathing for when one starts.",
  },
  "exercise-and-gerd": {
    beforeHeading: "10 Tips for Exercising With GERD",
    title: "Check your meal before you train",
    body: "Take a photo of your food and GERDBuddy estimates its reflux risk, with the ingredients that might be a problem.",
  },
  "best-gerd-tracking-apps": {
    beforeHeading: "mySymptoms: a broad food and symptom diary",
    title: "Try ours on a real meal",
    body: "GERDBuddy is the app we make. Take a photo of your next meal or a restaurant menu and see if the estimate is useful to you.",
  },
  "gerdbuddy-vs-acid-reflux-diet-helper": {
    beforeHeading: "What GERDBuddy does differently",
    title: "Try it on a real meal",
    body: "GERDBuddy is the app we make. Take a photo of your next meal or a restaurant menu and see if the estimate is useful to you.",
  },
  "gerdbuddy-vs-refluxora": {
    beforeHeading: "What GERDBuddy does differently",
    title: "Try ours on a real meal",
    body: "GERDBuddy is the app we make. Take a photo of your next meal or a restaurant menu and see if the estimate is useful to you.",
  },
  "gerdbuddy-vs-flora": {
    beforeHeading: "What GERDBuddy does differently",
    title: "Try ours on a real meal",
    body: "GERDBuddy is the app we make. Take a photo of your next meal or a restaurant menu and see if the estimate is useful to you.",
  },
  "is-tomato-bad-for-acid-reflux": {
    beforeHeading: "If tomatoes are a trigger for you",
    title: "Spot tomato in a dish before you order",
    body: "Take a photo of a meal or a restaurant menu. GERDBuddy estimates its reflux risk and flags likely trigger ingredients, like tomato.",
  },
  "is-spicy-food-bad-for-acid-reflux": {
    beforeHeading: "If spice bothers you",
    title: "Find out which dishes set you off",
    body: "Log meals and symptoms in GERDBuddy, and see which foods tend to come before your heartburn. You can also scan a menu before you order.",
  },
  "gerdbuddy-vs-noburn": {
    beforeHeading: "What GERDBuddy does differently",
    title: "Try ours on a real meal",
    body: "GERDBuddy is the app we make. Take a photo of your next meal or a restaurant menu and see if the estimate is useful to you.",
  },
  "gerd-and-anxiety": {
    beforeHeading: "How GERD Worsens Anxiety",
    title: "Keep track without guessing",
    body: "Log meals and symptoms in GERDBuddy and look back at what happened before a bad day. It also has guided breathing.",
  },
};

/** Split markdown just above `heading`, or return it whole if the heading is missing. */
export const splitBeforeHeading = (content: string, heading?: string): [string, string | null] => {
  if (!heading) return [content, null];
  const at = `\n${content}\n`.indexOf(`\n## ${heading}\n`);
  return at <= 0 ? [content, null] : [content.slice(0, at), content.slice(at)];
};
