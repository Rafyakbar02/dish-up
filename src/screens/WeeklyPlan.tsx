import { Link } from "wouter-preact";
import { useApp } from "../data/app";
import { dayLabel, fullWeek } from "../lib/dates";
import Stepper from "../components/Stepper";
import RemoveButton from "../components/RemoveButton";

export default function WeeklyPlan() {
    const { state, actions } = useApp();

    return (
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
                                // onClick={}
                                aria-label={`Add a meal on ${dayLabel(day.date)}`}
                                style={{
                                    minHeight: 44,
                                    padding: '0 16px',
                                    border: `1.5px solid blue`,
                                    borderRadius: 999,
                                    fontSize: 14,
                                    fontWeight: 600
                                }}
                            >
                                + Add meal
                            </button>
                        </div>

                        {meals.length === 0 && (
                            <div style={{ fontSize: 24, lineHeight: 1.1 }}>
                                nothing planned
                            </div>
                        )}

                        {meals.map((p) => {
                            const meal = state.recipes.find((rec) => rec.id == p.id);

                            if (!meal)
                                return null;

                            return (
                                <div
                                    key={p.id}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 6,
                                        marginTop: 8,
                                        paddingTop: 8,
                                        borderTop: `1px dashed ${C.dash}`
                                    }}
                                >
                                    <Link aria-label={`View ${meal.name}`} class="link-button" href={`/recipe/${p.recipeId}`}>
                                        <span style={{ display: 'block', fontSize: 16, fontWeight: 600, lineHeight: 1.15 }}>
                                            {meal.name}
                                        </span>
                                        <span style={{ display: 'block', fontSize: 12 }}>{meal.time} min</span>
                                    </Link>
                                    <div style={{ flex: 'none' }}>
                                        <Stepper
                                            value={p.servings}
                                            onDec={() => actions.setMealServings(p.id, p.servings - 1)}
                                            onInc={() => actions.setMealServings(p.id, p.servings + 1)}
                                            decLabel={`Fewer servings of ${meal.name} on ${dayLabel(day.date)}`}
                                            incLabel={`More servings of ${meal.name} on ${dayLabel(day.date)}}`}
                                            btnWidth={40}
                                            btnFont={20}
                                            valueMin={18}
                                            valueFont={15}
                                        />
                                    </div>
                                    <RemoveButton
                                        onClick={() => actions.removeMeal(p.id)}
                                        label={`Remove ${meal.name} from ${dayLabel(day.date)}`}
                                        width={36}
                                        color="blue"
                                    />
                                </div>
                            );
                        })}
                    </div>
                )
            })}
        </section>
    )
}
