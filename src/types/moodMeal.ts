export type MoodId =
  | '지침·피곤함'
  | '스트레스 폭발'
  | '우울·위로 필요'
  | '들뜸·특별한 날';

export type MethodId = '10분 자취요리' | '배달·포장' | '편의점 조합';

export type BudgetId = '1만원 이하' | '1~2만원' | '플렉스';

export type ExcludeReason = '너무 헤비해요' | '재료가 없어요' | '배달로 바꿀래요';

export type ViewId = 'view-mood' | 'view-results' | 'view-stores' | 'view-habits';

export type ApplianceId = string;

export type DietaryRestriction = string;

export interface MoodOption {
  id: MoodId;
  icon: string;
  subtitle: string;
  headline: string;
  iconTintClass: string;
}

export interface MethodOption {
  id: MethodId;
  icon: string;
  iconTintClass: string;
}

export interface RecipeStep {
  step: number;
  title: string;
  detail: string;
  duration: string;
  icon: string;
}

export interface DishItem {
  id: string;
  name: string;
  reason: string;
  price: string;
  prepSummary: string;
  img: string;
  moods: MoodId[];
  methods: MethodId[];
  budgets: BudgetId[];
  heavy?: boolean;
  requiresIngredients?: boolean;
  spicy?: boolean;
  shellfish?: boolean;
  dairy?: boolean;
  appliances?: ApplianceId[];
  tip: string;
  flavorProfile: string;
  ingredients?: string[];
  recipeSteps?: RecipeStep[];
}

export interface StoreItem {
  id: string;
  rank: number;
  pinLabel: string;
  name: string;
  distance: string;
  walkTime: string;
  rating: string;
  description: string;
  badge?: string;
  pinPos: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
  address: string;
  openHours: string;
}

export interface HabitEntry {
  id: string;
  dishId: string;
  dishName: string;
  dishImg: string;
  mood: MoodId;
  method: MethodId;
  dateLabel: string;
  note: string;
  isToday?: boolean;
  flavorProfile: string;
}

export interface UserPreferences {
  appliances: ApplianceId[];
  restrictions: DietaryRestriction[];
  neighborhood: string;
  customAppliances: string[];
  customRestrictions: string[];
  customNeighborhoods: string[];
}
