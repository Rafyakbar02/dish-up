import { Link, useParams } from "wouter-preact";
import { useApp } from "../data/app";
import Stepper from "../components/Stepper";
import { useState } from "preact/hooks";
import { format, scaled, limitServings } from "../lib/scale";
import BackButton from "../components/BackButton";
import FavButton from "../components/FavButton";
import "../styles/recipe-detail.css";
import { dayLabel, fullWeek } from "../lib/dates";

export default function RecipeDetail() {
    const { id } = useParams<{ id: string }>();
    const { state, actions } = useApp();
    const recipe = state.recipes.find((r) => r.id === id);
    const isFav = !!state.favs[id];

    const [servings, setServings] = useState(recipe ? recipe.base : 1);
    const [added, setAdded] = useState(() => {
        const exist = state.cart.find((c) => c.recipeId == recipe?.id);

        if (exist) {
            return true;
        } else {
            return false;
        }
    });

    const handleDec = () => {
        setServings(limitServings(servings - 1));
    };

    const handleInc = () => {
        setServings(limitServings(servings + 1));
    };

    const handleAddList = (id: string, base: number) => {
        setAdded(true);
        actions.setCart(id, base);
    }

    const togglePlanDay = (day: string, recipeId: string) => {
        const entry = state.plan.find((p) => p.date === day && p.recipeId === recipeId);

        if (entry) {
            actions.removeMeal(entry.id);
        } else {
            actions.addMeal(day, recipeId);
        }
    };

    if (!recipe) {
        return (
            <section style={{ marginBottom: '96px' }}>
                <BackButton href="/" aria-label="Back to Menu" />
                <p>Recipe not found</p>
            </section>
        )
    }

    return (
        <section style={{ marginBottom: '96px' }}>
            <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <BackButton href="/" aria-label="Back to menu" />
                <FavButton
                    onClick={() => actions.toggleFav(id)}
                    selected={isFav}
                    aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                />
            </div>

            <h1 style={{ margin: '10px 0 8px', fontSize: 30, lineHeight: 1.05, fontWeight: 700 }}>{recipe.name}</h1>
            <div style={{ fontSize: 15, lineHeight: 1.4, marginBottom: 20 }}>{recipe.description}</div>

            <Stepper value={servings} onDec={handleDec} onInc={handleInc} decLabel="Decrease" incLabel="Increase" />

            <p style={{ marginTop: 20 }}>{recipe.kcal} kcal/serving</p>

            <h2>Ingredients</h2>
            <ul>
                {recipe.ingredients.map((ingredient, index) => (
                    <li key={index}>
                        <p>{ingredient.name}</p>
                        <p>{format(scaled(ingredient.amount, recipe.base, servings))} {ingredient.unit}</p>
                    </li>
                ))}
            </ul>

            <Link href="/log" class="cook-button" onClick={() => actions.addLog(id)}>
                {'\u2713'} I cooked this
            </Link>

            <h2>Plan it!</h2>
            <div role="group" aria-label="Days this week" style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                {fullWeek().map((day, i) => {
                    const on = state.plan.some((p) => p.date === day.key && p.recipeId === recipe.id);

                    return (
                        <button
                            key={i}
                            onClick={() => togglePlanDay(day.key, recipe.id)}
                            aria-label={`Plan for ${dayLabel(day.date)}`}
                            aria-pressed={on}
                            style={{
                                flex: 'none',
                                width: 44,
                                height: 44,
                                border: 'none',
                                borderRadius: 999,
                                fontSize: 15,
                                fontWeight: 700,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                background: on ? 'blue' : 'rgb(192, 192, 192)',
                                //   color: on ? C.cream : C.cobalt
                            }}
                        >
                            {dayLabel(day.date)[0]}
                        </button>
                    );
                })}
            </div>

            <h2>Your tweaks</h2>
            <textarea
                value={state.notes[id]}
                onChange={(e) => actions.setNote(id, e.currentTarget.value)}
                placeholder={"Add bit of salt and everything!"}
                rows={5}
            />

            <button class="bottom-button" onClick={() => handleAddList(recipe.id, recipe.base)}>
                {added ? `Update list - ${recipe.ingredients.length} ingredients` :
                    `Add to list - ${recipe.ingredients.length} ingredients`}
            </button>
        </section>
    )
}
