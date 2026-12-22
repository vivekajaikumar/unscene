import { useRef, useState } from "react";

const collectionLinks = {
    Sun: [
        { label: "Shop all sunglasses", href: "/?collection=sun" },
        { label: "Afterhours", href: "/?collection=afterhours" },
    ],
    Optical: [
        { label: "Shop all optical", href: "/?collection=optical" },
        { label: "Easygoing", href: "/?collection=easygoing" },
    ],
};

export default function ShopMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState("Sun");
    const shopButton = useRef(null);

    function handleKeyDown(event) {
        if (event.key === "Escape" && isOpen) {
            setIsOpen(false);
            shopButton.current?.focus();
        }
    }

    return (
        <div className="relative" onKeyDown={handleKeyDown}>
            <button
                ref={shopButton}
                type="button"
                aria-expanded={isOpen}
                aria-controls="shop-panel"
                onClick={() => setIsOpen(!isOpen)}
                className="rounded-full bg-neutral-200/70 px-4 py-2 text-sm backdrop-blur-md"
            >
                {isOpen ? "Close" : "Shop"}
            </button>

            <div
                id="shop-panel"
                hidden={!isOpen}
                className="absolute left-0 top-full mt-2 w-72 max-w-[calc(100vw-1.5rem)] rounded-2xl bg-neutral-200/70 p-4 text-sm backdrop-blur-xl"
            >
                <div className="flex items-center gap-3">
                    {Object.keys(collectionLinks).map((category) => (
                        <button
                            key={category}
                            type="button"
                            aria-pressed={activeCategory === category}
                            onClick={() => setActiveCategory(category)}
                            className={activeCategory === category ? "font-semibold underline" : ""}
                        >
                            {category}
                        </button>
                    ))}
                    <button type="button" disabled className="text-neutral-500">
                        Accessory
                    </button>
                    <a href="https://unscenenow.com/pages/find-a-store">Stores</a>
                </div>

                <ul className="mt-4 space-y-2">
                    {collectionLinks[activeCategory].map((link) => (
                        <li key={link.href}>
                            <a href={link.href} className="hover:underline">
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}