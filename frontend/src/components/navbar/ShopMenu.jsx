export default function ShopMenu() {
    const pillClass =
        "rounded-full bg-neutral-200/50 backdrop-blur-xl px-3 py-2 text-xs";

    return (
        <div className="flex gap-2">
            <button type="button" disabled className={pillClass}>
                Sun
            </button>

            <button type="button" disabled className={pillClass}>
                Optical
            </button>
        </div>
    );
}