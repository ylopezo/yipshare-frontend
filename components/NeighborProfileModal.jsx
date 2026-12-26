"use client";

import { useEffect, useState } from "react";
import { getNeighborProfile } from "@/lib/articles";
import { Avatar } from "./Avatar";
import { Modal } from "./Modal";
import { ReviewList } from "./ReviewList";

export function NeighborProfileModal({ userId, onClose }) {
    const [profile, setProfile] = useState(undefined);

    useEffect(() => {
        let isCurrent = true;
        getNeighborProfile(userId).then((loaded) => {
            if (isCurrent) setProfile(loaded);
        });
        return () => {
            isCurrent = false;
        };
    }, [userId]);

    return (
        <Modal label="Perfil del vecino" onClose={onClose}>
            <div className="max-h-[85vh] w-[min(92vw,420px)] overflow-y-auto rounded-[2rem] bg-white px-8 py-8 text-center">
                {profile === undefined ? (
                    <p className="m-0 text-sm text-neutral-500">Cargando perfil...</p>
                ) : profile === null ? (
                    <p role="alert" className="m-0 text-sm text-black">
                        No se pudo cargar el perfil.
                    </p>
                ) : (
                    <>
                        <div className="flex justify-center">
                            <Avatar photo={profile.photo} size={96} />
                        </div>
                        <h2 className="m-0 mt-3 break-words text-xl font-semibold text-azul">{profile.name}</h2>
                        <p className="m-0 text-xs text-neutral-500">{profile.user}</p>
                        <p className="m-0 mt-2 text-sm font-bold">
                            {profile.reviews.length === 0
                                ? "Sin calificaciones"
                                : `★ ${profile.rating.toFixed(1)} de 5`}
                        </p>
                        <div className="text-left">
                            <ReviewList reviews={profile.reviews} empty="Aún no lo han calificado." />
                        </div>
                    </>
                )}

                <button
                    type="button"
                    onClick={onClose}
                    className="mx-auto mt-6 block cursor-pointer text-sm font-bold text-azul-texto hover:underline"
                >
                    Cerrar
                </button>
            </div>
        </Modal>
    );
}
