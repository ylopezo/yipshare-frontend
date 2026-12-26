"use client";

import { useState } from "react";
import { useSingleAction } from "@/lib/useSingleAction";
import { Avatar } from "./Avatar";
import { LIGHT_BUTTON } from "./Modal";
import { NeighborProfileModal } from "./NeighborProfileModal";

function Toggle({ active, disabled, onChangeValue, label }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={active}
            aria-label={label}
            disabled={disabled}
            onClick={onChangeValue}
            className={`relative h-6 w-12 shrink-0 cursor-pointer rounded-full transition disabled:cursor-wait ${active ? "bg-azul" : "bg-neutral-300"}`}
        >
            <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${active ? "left-7" : "left-1"}`}
            />
        </button>
    );
}

export function NeighborsView({ neighbors, onPermission, onKickOut }) {
    const [togglePermission, toggling] = useSingleAction(onPermission);
    const [profileId, setProfileId] = useState(null);

    if (neighbors.length === 0) {
        return <p className="m-0 text-sm text-neutral-500">Todavía no se ha unido ningún vecino.</p>;
    }

    return (
        <>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {neighbors.map((neighbor) => (
                    <li
                        key={neighbor.id}
                        className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-lg border border-neutral-400 bg-white px-4 py-3"
                    >
                        <Avatar photo={neighbor.photo} size={40} />
                        <div className="min-w-0 flex-1 basis-40">
                            <button
                                type="button"
                                onClick={() => setProfileId(neighbor.id)}
                                className="cursor-pointer break-words text-left text-sm font-bold hover:underline"
                            >
                                {neighbor.name}
                            </button>
                            <p className="m-0 text-xs text-black">
                                {neighbor.upToDate ? "Al Corriente" : "Adeudo de Mantenimiento"}
                            </p>
                        </div>

                        <p className="m-0 flex-1 basis-40 text-xs font-bold">Dpto/Casa: {neighbor.unit}</p>

                        <div className="flex items-center gap-4">
                            <Toggle
                                active={neighbor.upToDate}
                                disabled={toggling}
                                onChangeValue={() => togglePermission(neighbor)}
                                label={`Permiso para pedir artículos de ${neighbor.name}`}
                            />
                            <button
                                type="button"
                                onClick={() => onKickOut(neighbor)}
                                className={`${LIGHT_BUTTON} px-3 py-1 text-xs font-semibold`}
                            >
                                Expulsar
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            {profileId && <NeighborProfileModal userId={profileId} onClose={() => setProfileId(null)} />}
        </>
    );
}
