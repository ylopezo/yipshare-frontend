import { Icon } from "./Icon";

export function Avatar({ photo, size }) {
    return (
        <span
            style={{ width: size, height: size }}
            className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gris-imagen text-neutral-500"
        >
            {photo ? (
                <img src={photo} alt="" className="h-full w-full object-cover" />
            ) : (
                <Icon name="user" size={size * 0.65} />
            )}
        </span>
    );
}
