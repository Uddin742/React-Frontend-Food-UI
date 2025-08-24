import { useState } from 'react';

function PopularCategory() {
    const [active, setActive] = useState(null);

    const categories = [
        { icon: "🍕", label: "Pizzas" },
        { icon: "🍔", label: "Burgers" },
        { icon: "🥗", label: "Salads" },
        { icon: "🍱", label: "Combos" },
    ];

    return (
        <section className="w-full mt-16 px-4">
            <h1 className="text-2xl md:text-3xl font-bold text-center !mb-4">
                Our Popular <span className="text-[#F72D57]">Categories</span>
            </h1>

            <div className="flex flex-wrap justify-center gap-4 md:gap-8 !mb-6">
                {categories.map((cat, idx) => (
                    <button
                        key={cat.label}
                        aria-pressed={active === idx}
                        onClick={() => setActive(idx)}
                        className={`flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 rounded-xl border-2 font-semibold text-base md:text-lg transition-all duration-200
              ${active === idx
                                ? "bg-[#F72D57] text-white border-[#F72D57]"
                                : "bg-white text-[#F72D57] border-[#eee] hover:bg-[#F72D57] hover:text-white hover:border-[#F72D57]"
                            }
            `}
                    >
                        <span className="text-lg md:text-xl">{cat.icon}</span>
                        {cat.label}
                    </button>
                ))}
            </div>
        </section>
    );
}

export default PopularCategory;
