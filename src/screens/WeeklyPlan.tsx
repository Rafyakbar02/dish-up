import { Link } from "wouter-preact";
import { useApp } from "../data/app";
import { dayLabel, fullWeek } from "../lib/dates";
import Stepper from "../components/Stepper";
import RemoveButton from "../components/RemoveButton";
import { limitServings } from "../lib/scale";
import { useState } from "preact/hooks";
import '../styles/weekly-plan.css';

export default function WeeklyPlan() {
    const { state, actions } = useApp();
    const [isOpen, setIsOpen] = useState(false);
    const [pickedDay, setPickedDay] = useState("");

    const openModal = (day: string) => {
        setPickedDay(day);
        setIsOpen(true);
    }

    const addMealToPlan = (day: string, id: string) => {
        actions.addMeal(day, id);
        setIsOpen(false);
    }

    const addWeekToGroceryList = () => {
        const totals: Record<string, number> = {};

        for (const plan of state.plan) {
            totals[plan.recipeId] = (totals[plan.recipeId] ?? 0) + plan.servings;
        }

        for (const [recipeId, servings] of Object.entries(totals)) {
            const existing = state.cart.find((item) => item.recipeId === recipeId);
            actions.setCart(recipeId, servings + (existing?.servings ?? 0));
        }
    };

    return (
        <>
            <section>
                <h1 style={{
                    fontSize: '2em',
                    lineHeight: 0,
                    marginBottom: '1.2em'
                }}>weekly</h1>
                <h2 class="hand" style={{
                    fontSize: '3em',
                    lineHeight: 0,
                }}>plan</h2>
                {fullWeek().map((day, i) => {
                    const meals = state.plan.filter((p) => p.date === day.key);
                    return (
                        <div
                            key={i}
                            style={{
                                marginTop: 12,
                                padding: '12px 8px 12px 16px',
                                border: '1.5px solid black',
                                borderRadius: 22,
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <p>{dayLabel(day.date)}</p>
                                </div>
                                <button
                                    onClick={() => openModal(day.key)}
                                    aria-label={`Add a meal on ${dayLabel(day.date)}`}
                                    style={{
                                        minHeight: 44,
                                        padding: '0 16px',
                                        border: `1.5px solid black`,
                                        backgroundColor: 'transparent',
                                        borderRadius: 15,
                                        fontSize: 14,
                                        fontWeight: 600,
                                        cursor: 'pointer'
                                    }}
                                >
                                    + Add meal
                                </button>
                            </div>
                            {meals.length === 0 && (
                                <div class="hand" style={{ fontSize: 24 }}>
                                    nothing planned
                                </div>
                            )}
                            {meals.map((p) => {
                                const meal = state.recipes.find((rec) => rec.id == p.recipeId);

                                if (!meal)
                                    return null;

                                return (
                                    <div
                                        key={p.id}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: 6,
                                            marginTop: 8,
                                            paddingTop: 8,
                                            borderTop: `1px dashed black}`
                                        }}
                                    >
                                        <Link aria-label={`View ${meal.name}`} href={`/recipe/${p.recipeId}`}>
                                            <span style={{ display: 'block', fontSize: 16, fontWeight: 600, lineHeight: 1.15 }}>
                                                {meal.name}
                                            </span>
                                            <span style={{ display: 'block', fontSize: 12 }}>{meal.time} min</span>
                                        </Link>
                                        <div style={{
                                            display: 'flex'
                                        }}>
                                            <Stepper
                                                value={p.servings}
                                                onDec={() => actions.setMealServings(p.id, limitServings(p.servings - 1))}
                                                onInc={() => actions.setMealServings(p.id, limitServings(p.servings + 1))}
                                                decLabel={`Fewer servings of ${meal.name} on ${dayLabel(day.date)}`}
                                                incLabel={`More servings of ${meal.name} on ${dayLabel(day.date)}}`}
                                                btnWidth={40}
                                                btnFont={20}
                                                valueMin={18}
                                                valueFont={15}
                                            />
                                            <RemoveButton
                                                onClick={() => actions.removeMeal(p.id)}
                                                label={`Remove ${meal.name} from ${dayLabel(day.date)}`}
                                                width={36}
                                                color="blue"
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )
                })}
                {state.plan.length > 0 && (
                    <button
                        onClick={addWeekToGroceryList}
                        style={{
                            width: '100%',
                            marginTop: 18,
                            height: 56,
                            border: 'none',
                            borderRadius: 999,
                            backgroundColor: 'blue',
                            color: 'white',
                            fontSize: 17,
                            fontWeight: 600,
                            textAlign: 'center',
                            cursor: 'pointer'
                        }}
                    >
                        Add week to grocery list
                    </button>
                )}

                {isOpen && (
                    <div style={{
                        position: 'absolute',
                        inset: 0
                    }}>
                        <button
                            onClick={() => setIsOpen(false)}
                            aria-label="Close meal picker"
                            tabIndex={-1}
                            style={{
                                position: 'absolute',
                                inset: 0,
                                width: '100%',
                                background: 'rgba(15,42,122,0.4)'
                            }}
                        >
                            Close
                        </button>

                        <div
                            role="dialog"
                            aria-modal="true"
                            class="recipe-modal"
                        >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div style={{ fontSize: 34, fontWeight: 700, lineHeight: 1 }}>
                                    {pickedDay}
                                </div>
                                <button
                                    autoFocus
                                    onClick={() => setIsOpen(false)}
                                    style={{ minHeight: 44, padding: '0 16px', fontSize: 14, fontWeight: 600, textDecoration: 'underline' }}
                                >
                                    Close
                                </button>
                            </div>
                            <div style={{ overflowY: 'auto', marginTop: 6 }}>
                                {state.recipes.map((r) => (
                                    <button
                                        key={r.id}
                                        onClick={() => addMealToPlan(pickedDay, r.id)}
                                        aria-label={`Add ${r.name}`}
                                        style={{
                                            backgroundColor: 'transparent',
                                            border: 'none',
                                            width: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: 12,
                                            minHeight: 56,
                                            borderBottom: `1px dashed black`,
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <span style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.15 }}>{r.name}</span>
                                        <span style={{ fontSize: 13, whiteSpace: 'nowrap' }}>{r.time} min</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </section>
        </>
    )
}
