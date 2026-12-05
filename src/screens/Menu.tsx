import '../styles/menu.css'
import '../index.css';
import { Link } from 'wouter-preact';
import Accordion from '../components/Accordion';
import { useState } from 'preact/hooks';
import { useApp } from '../data/app';
import { BagIcon } from '../components/Icons';

export default function Menu() {
    const [openIndex, setOpenIndex] = useState(null);

    const handleToggle = (index: any) => {
        setOpenIndex(index === openIndex ? null : index);
    };

    const { state } = useApp();

    if (state.recipes.length == 0) {
        <section>
            <div class="menu-header">
                <p>Hello, Chef</p>
            </div>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}>
                <h3 style={{ fontSize: '2em', lineHeight: 0 }} class="hand">no recipes added yet</h3>
                <p>Add a new recipe and here we go!"</p>
                <Link
                    href={`/recipe/new`}
                    aria-label="Add a recipe"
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
        </section>
    }

    return (
        <section>
            <div class="menu-header">
                <p>Hello, chef!</p>

                <div class="button-group">
                    <Link class="link-button" href="/recipe/new" aria-label="Add new recipe">+ Recipe</Link>
                    <Link href="/list" class="list-button" aria-label="Open grocery list">
                        <BagIcon size={16} color={'var(--cobalt)'} />
                    </Link>
                </div>
            </div>

            <h2 class="hand" style={{
                lineHeight: 0,
            }}>today's</h2>
            <h1 style={{
                fontSize: '4em',
                lineHeight: 0,
            }}>MENU</h1>

            <div class="filter-group">
                <button>All</button>
                <button>Saved</button>
            </div>

            <div class="menu-group">
                <div style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    borderBottom: '2px solid var(--cobalt)',
                }}>
                    <h2 class="hand" style={{
                        lineHeight: '0',
                    }}>Quick Meals</h2>

                    <p>ready in a flash</p>
                </div>

                {state.recipes.map((item, i) => {
                    return (
                        <Accordion
                            item={item}
                            onToggle={() => handleToggle(i)}
                            isOpen={i === openIndex}
                            isFav={!!state.favs[item.id]}
                        />
                    )
                })}
            </div>
        </section>
    )
}
