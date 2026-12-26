"use client";

import { useState } from "react";
import { useSingleAction } from "@/lib/useSingleAction";
import { ConfirmDialog, DARK_BUTTON, LIGHT_BUTTON } from "./Modal";

const INPUT =
    "min-w-0 flex-1 rounded-md border-[1.5px] border-borde bg-gris px-3 py-1.5 text-sm text-neutral-700 outline-none";

export function UnitsView({ units, onCreate, onRename, onDelete }) {
    const [create, creating] = useSingleAction(onCreate);
    const [rename, renaming] = useSingleAction(onRename);
    const [newName, setNewName] = useState("");
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);

    return (
        <>
            <form
                onSubmit={async (e) => {
                    e.preventDefault();
                    if (newName.trim() && (await create(newName.trim()))) setNewName("");
                }}
                className="flex max-w-md gap-3"
            >
                <input
                    aria-label="Nombre de la nueva unidad"
                    placeholder="Nueva unidad (Ej: Torre A 101)"
                    maxLength={30}
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className={INPUT}
                />
                <button
                    type="submit"
                    disabled={!newName.trim() || creating}
                    className={`${DARK_BUTTON} px-4 py-1.5 text-xs font-semibold`}
                >
                    Agregar
                </button>
            </form>

            {units.length === 0 ? (
                <p className="mb-0 mt-4 text-sm text-neutral-500">No se encontraron unidades.</p>
            ) : (
                <ul className="m-0 mt-4 grid list-none gap-3 p-0 lg:grid-cols-2">
                    {units.map((unit) => (
                        <li key={unit.id} className="rounded-lg border border-neutral-400 bg-white px-4 py-3">
                            {editing?.id === unit.id ? (
                                <form
                                    onSubmit={async (e) => {
                                        e.preventDefault();
                                        if (editing.name.trim() && (await rename(unit, editing.name.trim())))
                                            setEditing(null);
                                    }}
                                    className="flex items-center gap-3"
                                >
                                    <input
                                        autoFocus
                                        aria-label={`Nuevo nombre de ${unit.name}`}
                                        maxLength={30}
                                        value={editing.name}
                                        onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                                        className={INPUT}
                                    />
                                    <button
                                        type="submit"
                                        disabled={!editing.name.trim() || renaming}
                                        className={`${DARK_BUTTON} px-3 py-1 text-xs font-semibold`}
                                    >
                                        Guardar
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setEditing(null)}
                                        className={`${LIGHT_BUTTON} px-3 py-1 text-xs font-semibold`}
                                    >
                                        Cancelar
                                    </button>
                                </form>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <p className="m-0 min-w-0 flex-1 break-words text-sm font-bold">{unit.name}</p>
                                    <button
                                        type="button"
                                        aria-label={`Renombrar ${unit.name}`}
                                        onClick={() => setEditing(unit)}
                                        className={`${LIGHT_BUTTON} px-3 py-1 text-xs font-semibold`}
                                    >
                                        Renombrar
                                    </button>
                                    <button
                                        type="button"
                                        aria-label={`Eliminar ${unit.name}`}
                                        onClick={() => setDeleting(unit)}
                                        className={`${LIGHT_BUTTON} px-3 py-1 text-xs font-semibold`}
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}

            {deleting && (
                <ConfirmDialog
                    title="¿Eliminar unidad?"
                    message={`Se eliminará Dpto/Casa «${deleting.name}».`}
                    onConfirm={async () => {
                        await onDelete(deleting);
                        setDeleting(null);
                    }}
                    onCancel={() => setDeleting(null)}
                />
            )}
        </>
    );
}
