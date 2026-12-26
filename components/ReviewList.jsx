export function ReviewList({ reviews, empty }) {
    if (reviews.length === 0) return <p className="mb-0 mt-4 text-center text-sm text-neutral-500">{empty}</p>;

    return (
        <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">
            {reviews.map((review) => (
                <li key={`${review.loanId}-${review.from}`} className="rounded-xl border border-neutral-300 px-4 py-3">
                    <div className="flex items-center justify-between gap-2">
                        <p className="m-0 text-sm font-bold text-azul">{review.from}</p>
                        <span role="img" aria-label={`${review.stars} de 5 estrellas`} className="text-amber-400">
                            {"★".repeat(review.stars)}
                            <span className="text-neutral-300">{"★".repeat(5 - review.stars)}</span>
                        </span>
                    </div>
                    {review.comment && (
                        <p className="mb-0 mt-1 break-words text-xs text-neutral-600">{review.comment}</p>
                    )}
                </li>
            ))}
        </ul>
    );
}
