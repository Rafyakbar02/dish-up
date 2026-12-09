import { createContext } from 'preact';
import { useContext, useReducer, useMemo } from 'preact/hooks';
import type { CartItem, LogEntry, PlanEntry, Recipe } from '../types';
import { seedRecipes } from './seed';
import { toKey } from '../lib/dates';

export type AppState = {
    recipes: Recipe[];
    favs: Record<string, true>;
    cart: CartItem[];
    checked: Record<string, boolean>;
    log: LogEntry[];
    notes: Record<string, string>;
    plan: PlanEntry[];
};

const initial: AppState = {
    recipes: seedRecipes,
    favs: { r2: true, r4: true },
    cart: [],
    checked: {},
    log: [],
    notes: {},
    plan: []
}

type Action = 
    | { type: 'toggleFav'; id: string }
    | { type: 'setCart'; recipeId: string; servings: number }
    | { type: 'removeFromCart'; recipeId: string }
    | { type: 'toggleChecked'; key: string }
    | { type: 'clearList' }
    | { type: 'addLog'; recipeId: string }
    | { type: 'setRating'; id: string; n: number }
    | { type: 'toggleAgain'; id: string }
    | { type: 'deleteLog'; id: string }
    | { type: 'setNote'; recipeId: string; text: string }
    | { type: 'addMeal'; date: string, recipeId: string }
    | { type: 'setMealServings'; id: string; n: number }
    | { type: 'removeMeal'; id: string }
    | { type: 'clearPlan' }
    | { type: 'pruneOldMeals'; todayKey: string }
    | { type: 'addRecipe'; recipe: Recipe };

function reducer(state: AppState, action: Action): AppState {
    switch (action.type) {
        case 'toggleFav': {
            const favs = { ...state.favs };

            if (favs[action.id]) {
                delete favs[action.id];
            } else {
                favs[action.id] = true;
            }
            return { ...state, favs };
        }
        case 'setCart': {
            let cart = state.cart;
            const exist = cart.find((c) => c.recipeId == action.recipeId);

            if (exist) {
                cart = cart.map((item) => item.recipeId == action.recipeId ? { recipeId: action.recipeId, servings: action.servings } : item);
            } else {
                cart = [...cart, { recipeId: action.recipeId, servings: action.servings }];
            }

            return { ...state, cart };
        }
        case 'removeFromCart': {
            const cart = state.cart.filter((item) => item.recipeId !== action.recipeId);

            return { ...state, cart };
        }
        case 'toggleChecked': {
            const checked = { ...state.checked };

            if (checked[action.key]) {
                checked[action.key] = false;
            } else {
                checked[action.key] = true;
            }

            return { ...state, checked};
        }
        case 'clearList': {
            return { ...state, cart: [], checked: {} };
        }
        case 'addLog': {
            let log = state.log;
            const recipe = state.recipes.find((r) => r.id == action.recipeId);

            if (recipe) {
                const newLog = { 
                    id: crypto.randomUUID(), 
                    recipeId: action.recipeId, 
                    recipeName: recipe.name, 
                    date: toKey(new Date()),
                    rating: 0,
                    again: false,
                    note: state.notes[action.recipeId]
                }

                log = [newLog, ...log];
            }

            return { ...state, log };
        }
        case 'setRating': {
            const log = state.log.map((entry) => entry.id == action.id ? { ...entry, rating: action.n } : entry);

            return { ...state, log };
        }
        case 'toggleAgain': {
            const log = state.log.map((entry) => entry.id == action.id ? { ...entry, again: !entry.again } : entry);

            return { ...state, log };
        }
        case 'deleteLog': {
            const log = state.log.filter((l) => l.id !== action.id);

            return { ...state, log };
        }
        case 'setNote': {
            const notes = state.notes;

            notes[action.recipeId] = action.text;

            return { ...state, notes };
        }
        case 'addMeal': {
            let plan = state.plan;
            const recipe = state.recipes.find((r) => r.id == action.recipeId);
            
            if (recipe) {
                const newPlan = {
                    id: crypto.randomUUID(),
                    date: action.date,
                    recipeId: action.recipeId,
                    servings: recipe.base
                }

                plan = [...plan, newPlan];
            }

            return { ...state, plan };
        }
        case 'setMealServings': {
            const plan = state.plan.map((p) => p.id == action.id ? { ...p, servings: action.n } : p);

            return { ...state, plan };
        }
        case 'removeMeal': {
            const plan = state.plan.filter((p) => p.id !== action.id);

            return { ...state, plan };
        }
        case 'clearPlan': {
            return { ...state, plan: [] };
        }
        case 'pruneOldMeals': {
            const plan = state.plan.filter((p) => p.date >= action.todayKey);

            return { ...state, plan };
        }
        case 'addRecipe': {
            const recipes = [...state.recipes, action.recipe];

            return { ...state, recipes};
        }
        default:
            return state;
    }
}

function makeActions(dispatch: (action: Action) => void) {
    return {
        toggleFav: (id: string) => dispatch({ type: 'toggleFav', id }),
        setCart: (recipeId: string, servings: number) => dispatch({ type: 'setCart', recipeId, servings }),
        removeFromCart: (recipeId: string) => dispatch({ type: 'removeFromCart', recipeId }),
        toggleChecked: (key: string) => dispatch({ type: 'toggleChecked', key }),
        clearList: () => dispatch({ type: 'clearList' }),
        addLog: (recipeId: string) => dispatch({ type: 'addLog', recipeId }),
        setRating: (id: string, n: number) => dispatch({ type: 'setRating', id, n}),
        toggleAgain: (id: string) => dispatch({ type: 'toggleAgain', id }),
        deleteLog: (id: string) => dispatch({ type: 'deleteLog', id }),
        setNote: (recipeId: string, text: string) => dispatch({ type: 'setNote', recipeId, text }),
        addMeal: (date: string, recipeId: string) => dispatch({ type: 'addMeal', date, recipeId }),
        setMealServings: (id: string, n: number) => dispatch({ type: 'setMealServings', id, n }),
        removeMeal: (id: string) => dispatch({ type: 'removeMeal', id }),
        clearPlan: () => dispatch({ type: 'clearPlan' }),
        pruneOldMeals: (todayKey: string) => dispatch({ type: 'pruneOldMeals', todayKey }),
        addRecipe: (recipe: Recipe) => dispatch({ type: 'addRecipe', recipe })
    };
}

const Ctx = createContext<{ state: AppState; actions: ReturnType<typeof makeActions> } | null>(null);

export function AppProvider({ children }: { children: preact.ComponentChildren }) {
    const [state, dispatch] = useReducer(reducer, initial);
    const actions = useMemo(() => makeActions(dispatch), [dispatch]);

    return (
        <Ctx.Provider value={{ state, actions }}>
            {children}
        </Ctx.Provider>
    );
}

export const useApp = () => {
    const ctx = useContext(Ctx);

    if (!ctx) {
        throw new Error('useApp must be used within an AppProvider');
    }

    return ctx;
};