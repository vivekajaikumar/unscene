export default function NavActions() {
    return (
        <div className="flex gap-2 text-xs sm:gap-4 sm:text-sm">
            <button type="button" disabled>Search</button>
            <button type="button" disabled className="hidden sm:inline-block">
                Account
            </button>
            <button type="button" disabled>Bag</button>
        </div>
    );
}