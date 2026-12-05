import Stepper from '../components/Stepper';
import { useApp } from '../data/app';
import '../index.css';
import '../styles/grocery-list.css'
import { format, limitServings, mergeList } from '../lib/scale';
import { useMemo } from 'preact/hooks';
import { Link } from 'wouter-preact';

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
        <section style={{ paddingBottom: '16px' }}>
            <h1 style={{
                fontSize: '2em',
                lineHeight: 0,
                marginBottom: '1.2em'
            }}>grocery</h1>
            <h2 class="hand" style={{
                fontSize: '3em',
                lineHeight: 0,
            }}>list</h2>

            {state.cart.length == 0 &&
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}>
                    <h3 style={{ fontSize: '2em', lineHeight: 0 }} class="hand">nothing here yet</h3>
                    <p>Add a recipe and its ingredients land here, merged</p>
                    <Link
                        href={`/`}
                        aria-label="Browse Menu"
                        style={{
                            display: 'block',
                            marginTop: 10,
                            fontSize: 16,
                            fontWeight: 600,
                            lineHeight: 1.15,
                            backgroundColor: 'blue',
                            padding: '10px 20px',
                            color: 'white',
                            borderRadius: 35
                        }}
                    >
                        Browse Menu
                    </Link>
                </div>
            }

            {cart.length > 0 &&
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
