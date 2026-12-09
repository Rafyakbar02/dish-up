import { useMemo, useState } from "preact/hooks";
import { useApp } from "../data/app";
import { type Ingredient, type Kind } from "../types";
import BackButton from "../components/BackButton";
import "../styles/new-recipe.css";
import RemoveButton from "../components/RemoveButton";

export default function NewRecipe() {
    const { state, actions } = useApp();

    const [name, setName] = useState("");
    const [desc, setDesc] = useState("");
    const [minute, setMinute] = useState<number>();
    const [serving, setServing] = useState<number>(2);
    const [calories, setCalories] = useState<number>();
    const [category, setCategory] = useState<Kind>("food");
    const [ingredients, setIngredients] = useState<Ingredient[]>([
        { name: "", unit: "", amount: 0 }
    ]);
    const [steps, setSteps] = useState<string[]>([""]);

    const categories = useMemo(() => new Set(state.recipes.map((item) => item.kind)), [state.recipes]);

    console.log(categories);

    const valid = () => {
        if (!(name && desc && minute && serving && category)) {
            return false
        }

        if (ingredients[0].name == "" && ingredients[0].amount == 0) {
            return false
        }

        if (steps[0] == "") {
            return false
        }

        return true
    }

    const handleIngredientNameChange = (i: number, newName: string) => {
        setIngredients((prev) =>
            prev.map((item, index) =>
                index === i ? { ...item, name: newName } : item
            )
        );
    }

    const handleAmountChange = (i: number, newAmount: number) => {
        setIngredients((prev) =>
            prev.map((item, index) =>
                index === i ? { ...item, amount: newAmount } : item
            )
        );
    }

    const handleUnitChange = (i: number, newUnit: string) => {
        setIngredients((prev) =>
            prev.map((item, index) =>
                index === i ? { ...item, unit: newUnit } : item
            )
        );
    }

    const handleAddIngredient = () => {
        const newIngredient = { name: "", unit: "", amount: 0 }

        setIngredients(prev => [...prev, newIngredient]);
    }

    const handleRemoveIngredient = (targetIndex: number) => {
        if (ingredients.length == 1) {
            setIngredients(prev => prev.map((ing, i) =>
                i === targetIndex ? { name: "", unit: "", amount: 0 } : ing
            ))
        } else {
            setIngredients(prev => prev.filter((_, j) => targetIndex !== j));
        }
    }

    const handleStepChange = (targetIndex: number, newStep: string) => {
        setSteps(prev => prev.map((step, i) => i === targetIndex ? newStep : step));
    }

    const handleRemoveStep = (targetIndex: number) => {
        if (steps.length == 1) {
            setSteps(prev => prev.map((step, i) =>
                i === targetIndex ? "" : step
            ))
        } else {
            setSteps(prev => prev.filter((_, i) => i !== targetIndex));
        }
    }

    const handleAddStep = () => {
        setSteps(prev => [...prev, ""]);
    }

    const handleSubmit = (e: Event) => {
        e.preventDefault();

        if (!minute || !serving) {
            return;
        }

        const newRecipe = {
            id: crypto.randomUUID(),
            name: name,
            kind: category,
            tags: [category],
            time: minute,
            kcal: calories || 0,
            base: serving,
            description: desc,
            ingredients: ingredients,
            steps: steps,
            addedByName: "user"
        }

        actions.addRecipe(newRecipe);
    }

    return (
        <section style={{ marginBottom: '96px' }}>
            <BackButton href="/" />

            <h1 style={{
                fontSize: '2em',
                lineHeight: 0,
                marginBottom: '1.2em'
            }}>Add your own</h1>
            <h2 class="hand" style={{
                fontSize: '3em',
                lineHeight: 0,
            }}>recipe</h2>

            <form onSubmit={handleSubmit}>
                <label> NAME
                    <input type="text" value={name} onChange={(e) => setName(e.currentTarget.value)} placeholder={"Banana Bread"} />
                </label>

                <label> SHORT DESCRIPTION
                    <textarea value={desc} onChange={(e) => setDesc(e.currentTarget.value)} placeholder={"What makes it yours?"} />
                </label>

                <div className="input-group">
                    <label> MINUTES
                        <input type="number" min={0} max={360} step={1} value={minute} onChange={(e) => setMinute(e.currentTarget.valueAsNumber)} placeholder={'30'} />
                    </label>
                    <label> SERVES
                        <input type="number" min={1} max={12} step={1} value={serving} onChange={(e) => setServing(e.currentTarget.valueAsNumber)} placeholder={'2'} />
                    </label>
                    <label> KCAL EACH
                        <input type="number" min={0} max={2000} step={1} value={calories} onChange={(e) => setCalories(e.currentTarget.valueAsNumber)} placeholder={'optional'} />
                    </label>
                </div>

                <label>CATEGORY</label>
                <div className="category">
                    {Array.from(categories).map((cat) => {
                        return (
                            <button onClick={() => setCategory(cat)}>{cat}</button>
                        )
                    })}
                </div>

                <label>INGREDIENTS</label>
                {ingredients.map((i, j) => {
                    return (
                        <div className="ingredient-row">
                            <input type="text" value={i.name} onChange={(e) => handleIngredientNameChange(j, e.currentTarget.value)} placeholder="Ingredient" />
                            <input type="number" min={0} value={i.amount} onChange={(e) => handleAmountChange(j, e.currentTarget.valueAsNumber)} placeholder="Qty" />
                            <input type="text" value={i.unit} onChange={(e) => handleUnitChange(j, e.currentTarget.value)} placeholder="Unit" />
                            <RemoveButton onClick={() => handleRemoveIngredient(j)} width={36} label="Remove ingredient" color="blue" />
                        </div>
                    )
                })}
                <p>Unit is optional. Leave it blank for things like eggs and onions.</p>
                <button className="secondary-button" onClick={handleAddIngredient}>+ Add ingredient</button>

                <label>METHOD</label>
                {steps.map((step, j) => {
                    return (
                        <div className="step-row">
                            <label>{j + 1}</label>
                            <textarea value={step} onChange={(e) => handleStepChange(j, e.currentTarget.value)} placeholder="What happens next?"></textarea>
                            <RemoveButton onClick={() => handleRemoveStep(j)} width={36} label="Remove step" color="blue"/>
                        </div>
                    )
                })}
                <button className="secondary-button" onClick={handleAddStep}>+ Add step</button>

                <button
                    className="primary-button"
                    disabled={valid()}
                    type="submit"
                    // style={{
                    //     width: '100%',
                    //     marginTop: 18,
                    //     height: 56,
                    //     border: 'none',
                    //     borderRadius: 999,
                    //     backgroundColor: 'blue',
                    //     color: 'white',
                    //     fontSize: 17,
                    //     fontWeight: 600,
                    //     textAlign: 'center',
                    //     cursor: 'pointer'
                    // }}
                >
                    Save recipe
                </button>
            </form>

        </section>
    )
}
