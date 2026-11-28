import { createContext } from 'preact';
import { useContext, useReducer, useMemo } from 'preact/hooks';
import type { CartItem, Recipe } from '../types';
import { seedRecipes } from './seed';

export type AppState = {
    recipes: Recipe[];
    favs: Record<string, true>;
    cart: CartItem[];
    checked: Record<string, boolean>;
};

const initial: AppState = {
    recipes: seedRecipes,
    favs: { r2: true, r4: true },
    cart: [],
    checked: {}
}

type Action = 
    | { type: 'toggleFav'; id: string }
    | { type: 'setCart'; recipeId: string; servings: number }
    | { type: 'removeFromCart'; recipeId: string }
    | { type: 'toggleChecked'; key: string }
    | { type: 'clearList' };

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

            return { ...state, cart }
        }
        case 'removeFromCart': {
            const cart = state.cart.filter((item) => item.recipeId !== action.recipeId);

            return { ...state, cart }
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
        clearList: () => dispatch({ type: 'clearList' })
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