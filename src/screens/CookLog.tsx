import { Link } from "wouter-preact";
import { useApp } from "../data/app";
import "../styles/cook-log.css";
import RemoveButton from "../components/RemoveButton";
import { StarIcon } from "../components/Icons";

export default function CookLog() {
    const { state, actions } = useApp();

    const addToList = (id: string) => {
        const recipe = state.recipes.find((r) => r.id == id)

        if (!recipe) return;

        const exist = state.cart.some((c) => c.recipeId == id);

        if (exist) return;

        actions.setCart(id, recipe.base);
    }

    return (
        <section style={{ marginBottom: '96px' }}>
            <h1 style={{
                fontSize: '2em',
                lineHeight: 0,
                marginBottom: '1.2em'
            }}>cook</h1>
            <h2 class="hand" style={{
                fontSize: '3em',
                lineHeight: 0,
            }}>log</h2>

            {state.log.length == 0 &&
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}>
                    <h3 style={{ fontSize: '2em', lineHeight: 0 }} class="hand">no meals logged yet</h3>
                    <p>Open a recipe and tap "I cooked this"</p>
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

            {state.log.map((entry) => {
                const inList = state.cart.some((c) => c.recipeId == entry.recipeId);

                return (
                    <div
                        key={entry.id}
                    >
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                            <div style={{ minWidth: 0 }}>
                                <h3>{entry.date}</h3>
                                <Link
                                    href={`/recipe/${entry.recipeId}`}
                                    aria-label={`View ${entry.recipeName}`}
                                    style={{ display: 'block', marginTop: 10, fontSize: 19, fontWeight: 600, lineHeight: 1.15 }}
                                >
                                    {entry.recipeName}
                                </Link>
                            </div>
                            <RemoveButton
                                onClick={() => actions.deleteLog(entry.id)}
                                label={`Delete log entry for ${entry.recipeName}`}
                                color={'#1A3CA8'}
                            />
                        </div>

                        {entry.note && (
                            <div style={{ marginTop: 8 }}>
                                “{entry.note}”
                            </div>
                        )}

                        <div
                            role="group"
                            aria-label={`Rating for ${entry.recipeName}: ${entry.rating} of 5`}
                            style={{ display: 'flex', marginTop: 6 }}
                        >
                            {[1, 2, 3, 4, 5].map((n) => (
                                <button
                                    key={n}
                                    onClick={() => actions.setRating(entry.id, n)}
                                    aria-label={`${n} ${n === 1 ? 'star' : 'stars'}`}
                                    aria-pressed={entry.rating >= n}
                                    style={{ backgroundColor: 'transparent', border: 'none', width: 40, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                >
                                    <StarIcon color={'#1A3CA8'} filled={entry.rating >= n} />
                                </button>
                            ))}
                        </div>

                        <div class="button-group">
                            <button
                                class={entry.again ? "active" : ""}
                                onClick={() => actions.toggleAgain(entry.id)}
                                aria-pressed={entry.again}
                            >
                                {entry.again ? 'Cook again ✓' : 'Cook again?'}
                            </button>
                            <button class={inList ? "active" : ""} onClick={() => addToList(entry.recipeId)}>
                                {inList ? `Added ${'\u2713'}` : '+ Add to list'}
                            </button>
                        </div>
                    </div>
                )
            })}
        </section>
    )
}
