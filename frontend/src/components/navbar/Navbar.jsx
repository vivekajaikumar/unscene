import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";
import NavActions from "./NavActions";
import ShopMenu from "./ShopMenu";

export default function Navbar() {
    const [isScrollingDown, setIsScrollingDown] = useState(false);

    useEffect(() => {
        let previousScrollY = window.scrollY;

        function handleScroll() {
            const currentScrollY = Math.max(0, window.scrollY);

            if (currentScrollY === previousScrollY) return;

            setIsScrollingDown(
                currentScrollY > 24 && currentScrollY > previousScrollY
            );
            previousScrollY = currentScrollY;
        }

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const slideClass = isScrollingDown ? "-translate-y-24" : "translate-y-0";

    return (
        <header className="sticky top-0 z-50">
            <nav
                aria-label="Main navigation"
                className="grid h-16 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-3 sm:px-6"
            >
                <div className="relative z-10 justify-self-start">
                    <ShopMenu />
                </div>

                <div
                    inert={isScrollingDown}
                    className={`motion-safe:transition-transform ${slideClass}`}
                >
                    <BrandLogo />
                </div>

                <div
                    inert={isScrollingDown}
                    className={`justify-self-end motion-safe:transition-transform ${slideClass}`}
                >
                    <NavActions />
                </div>
            </nav>
        </header>
    );
}