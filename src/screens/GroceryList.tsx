import Stepper from '../components/Stepper';
import { useApp } from '../data/app';
import '../index.css';
import '../styles/grocery-list.css'
import { format, limitServings, mergeList } from '../lib/scale';
import { useMemo } from 'preact/hooks';

export default function GroceryList() {
    const { state, actions } = useApp();
    const cart = state.cart;
    const recipes = state.recipes;

    const shopList = useMemo(() => mergeList(recipes, cart), [recipes, cart]);

    const handleDec = (id: string, servings: number) => {
        console.log(id)

        if (servings == 1) {
            actions.removeFromCart(id);
        } else {
            actions.setCart(id, limitServings(servings - 1));
        }
    };

    const handleInc = (id: string, servings: number) => {
        actions.setCart(id, limitServings(servings + 1));
    };

    return (
        <section style={{ marginBottom: '96px', padding: '1rem' }}>
            <h1 style={{
                fontSize: '2em',
                lineHeight: 0,
                marginBottom: '1.2em'
            }}>grocery</h1>
            <h2 class="hand" style={{
                fontSize: '3em',
                lineHeight: 0,
            }}>list</h2>

            {cart.length == 0 ? 
                <p>Nothing here yet</p> :
                <>
                    <h3>On the menu</h3>
                    {cart.map((item, i) => {
                        return (
                            <div key={i} class="cart-row">
                                <h4>{recipes.find((r) => r.id == item.recipeId)?.name}</h4>
                                <Stepper value={item.servings}
                                    onDec={() => handleDec(item.recipeId, item.servings)}
                                    onInc={() => handleInc(item.recipeId, item.servings)}
                                    decLabel="Decrease"
                                    incLabel="Increase" />
                            </div>
                        );
                    })}

                    <h3>Shopping List</h3>
                    {shopList.map((ing, j) => {
                        return (
                            <div key={j} style={{
                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'space-between'
                            }}>
                                <p>{ing.name}</p>
                                <p>{format(ing.amount)} {ing.unit}</p>
                            </div>
                        );
                    })}
                </>
            }     
        </section>
    )
}
