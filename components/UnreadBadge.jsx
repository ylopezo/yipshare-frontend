export function UnreadBadge({ count }) {
    if (count === 0) return null;
    return (
        <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-bold leading-none text-white ring-2 ring-azul"
        >
            {count > 9 ? "9+" : count}
        </span>
    );
}
