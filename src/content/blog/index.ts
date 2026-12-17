import type { BlogPost } from "./types";

// Import all blog posts here. To add a new post:
// 1. Create a new .ts file in this directory (copy gerd-trigger-foods.ts as a template)
// 2. Add an import line below
// 3. Add the imported post to the `posts` array
import gerdTriggerFoods from "./gerd-trigger-foods";
import nighttimeGerdTips from "./nighttime-gerd-tips";
import stressAndGerd from "./stress-and-gerd";
import gerdFriendlyMeals from "./gerd-friendly-meals";
import understandingLpr from "./understanding-lpr";
import naturalRemedies from "./natural-remedies-acid-reflux";
import gerdDietGuide from "./gerd-diet-guide";
import gerdVsHeartburn from "./gerd-vs-heartburn";
import acidRefluxPregnancy from "./acid-reflux-pregnancy";
import gerdMedicationsExplained from "./gerd-medications-explained";
import exerciseAndGerd from "./exercise-and-gerd";
import gerdAndAnxiety from "./gerd-and-anxiety";
import foodsThatHelpAcidReflux from "./foods-that-help-acid-reflux";
import whenToSeeDoctorAcidReflux from "./when-to-see-doctor-acid-reflux";
import gerdAndSleepApnea from "./gerd-and-sleep-apnea";
import gerdAndWeightLoss from "./gerd-and-weight-loss";
import gerdAndCoffee from "./gerd-and-coffee";
import gerdAndAlcohol from "./gerd-and-alcohol";
import hiatalHerniaAndGerd from "./hiatal-hernia-and-gerd";
import gerdAndAsthma from "./gerd-and-asthma";
import eatingHabitsForGerd from "./eating-habits-for-gerd";
import travelingWithGerd from "./traveling-with-gerd";
import gerdFlareUp from "./gerd-flare-up";
import gerdInChildren from "./gerd-in-children";
import doGerdFoodTrackingAppsWork from "./do-gerd-food-tracking-apps-work";
import bestGerdTrackingApps from "./best-gerd-tracking-apps";
import gerdbuddyVsMysymptoms from "./gerdbuddy-vs-mysymptoms";
import gerdbuddyVsNoburn from "./gerdbuddy-vs-noburn";
import gerdbuddyVsAcidRefluxDietHelper from "./gerdbuddy-vs-acid-reflux-diet-helper";
import gerdbuddyVsRefluxora from "./gerdbuddy-vs-refluxora";
import gerdbuddyVsFlora from "./gerdbuddy-vs-flora";
import gerdVsGastroparesis from "./gerd-vs-gastroparesis";
import isTomatoBad from "./is-tomato-bad-for-acid-reflux";
import isChocolateBad from "./is-chocolate-bad-for-acid-reflux";
import isPeppermintBad from "./is-peppermint-bad-for-acid-reflux";
import isSpicyFoodBad from "./is-spicy-food-bad-for-acid-reflux";
import isCitrusBad from "./is-citrus-bad-for-acid-reflux";
import whyAcidRefluxBurns from "./why-acid-reflux-burns";
import whyRefluxCausesChestPain from "./why-reflux-causes-chest-pain";
import whyRefluxMakesYouCough from "./why-reflux-makes-you-cough";
import heartburnOnEmptyStomach from "./heartburn-on-empty-stomach";
import whyRefluxMakesYouBurp from "./why-reflux-makes-you-burp";

const posts: BlogPost[] = [
  whyAcidRefluxBurns,
  whyRefluxCausesChestPain,
  whyRefluxMakesYouCough,
  heartburnOnEmptyStomach,
  whyRefluxMakesYouBurp,
  gerdbuddyVsMysymptoms,
  gerdbuddyVsNoburn,
  gerdbuddyVsAcidRefluxDietHelper,
  gerdbuddyVsRefluxora,
  gerdbuddyVsFlora,
  gerdVsGastroparesis,
  isTomatoBad,
  isChocolateBad,
  isPeppermintBad,
  isSpicyFoodBad,
  isCitrusBad,
  bestGerdTrackingApps,
  doGerdFoodTrackingAppsWork,
  gerdTriggerFoods,
  nighttimeGerdTips,
  stressAndGerd,
  gerdFriendlyMeals,
  understandingLpr,
  naturalRemedies,
  gerdDietGuide,
  gerdVsHeartburn,
  acidRefluxPregnancy,
  gerdMedicationsExplained,
  exerciseAndGerd,
  gerdAndAnxiety,
  foodsThatHelpAcidReflux,
  whenToSeeDoctorAcidReflux,
  gerdAndSleepApnea,
  gerdAndWeightLoss,
  gerdAndCoffee,
  gerdAndAlcohol,
  hiatalHerniaAndGerd,
  gerdAndAsthma,
  eatingHabitsForGerd,
  travelingWithGerd,
  gerdFlareUp,
  gerdInChildren,
];

// Sort by date, newest first
posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export { posts };
export type { BlogPost };
