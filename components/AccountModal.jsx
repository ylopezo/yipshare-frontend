"use client";

import { useState } from "react";
import { updateMyAccount } from "@/lib/articles";
import { VALID_EMAIL, VALID_PASSWORD, VALID_USERNAME } from "@/lib/data";
import { translateError } from "@/lib/errors";
import { Field } from "./Field";
import { DARK_BUTTON, Modal } from "./Modal";

export function AccountModal({ email, username, onClose }) {
    const [data, setData] = useState({ email, username, password: "", currentPassword: "" });
    const [errors, setErrors] = useState({});
    const [sending, setSending] = useState(false);
    const [saved, setSaved] = useState(false);

    const finish = () => window.location.reload();

    async function handleSubmit(e) {
        e.preventDefault();
        const changes = {};
        if (data.email.trim() !== email) changes.email = data.email.trim();
        if (data.username.trim() !== username) changes.username = data.username.trim();
        if (data.password) Object.assign(changes, { password: data.password, currentPassword: data.currentPassword });

        const found = {};
        if (changes.email !== undefined && !VALID_EMAIL.test(changes.email)) found.email = "Ingresa un correo válido.";
        if (changes.username !== undefined && !VALID_USERNAME.test(changes.username))
            found.username = "De 3 a 50 caracteres: letras, números, guion o guion bajo.";
        if (data.password && !VALID_PASSWORD.test(data.password))
            found.password = "Mínimo 8 caracteres, con mayúscula, minúscula, número y símbolo.";
        if (data.password && !data.currentPassword) found.currentPassword = "Ingresa tu contraseña actual.";
        if (Object.keys(changes).length === 0) found.general = "No has cambiado ningún dato.";
        setErrors(found);
        if (Object.keys(found).length > 0) return;

        setSending(true);
        const { status, data: response } = await updateMyAccount(changes);
        setSending(false);
        if (status === 200) return setSaved(true);

        const message = response.message ?? "";
        const text = response.error ?? translateError(message);
        if (status === 401 && message === "Wrong password") setErrors({ currentPassword: text });
        else if (status === 409 && message.includes("username")) setErrors({ username: text });
        else if (status === 409 && message.includes("email")) setErrors({ email: text });
        else setErrors({ general: text });
    }

    const field = (name, props) => (
        <Field
            id={name}
            value={data[name]}
            error={errors[name]}
            onChange={(e) => setData({ ...data, [name]: e.target.value })}
            {...props}
        />
    );

    return (
        <Modal label="Cuenta y contraseña" onClose={saved ? finish : onClose}>
            <form
                noValidate
                onSubmit={handleSubmit}
                className="max-h-[90vh] w-[min(92vw,400px)] overflow-y-auto rounded-[2rem] bg-white px-8 py-8"
            >
                <h2 className="m-0 mb-5 text-center text-xl font-semibold">Cuenta y contraseña</h2>

                {saved ? (
                    <>
                        <p role="status" className="m-0 text-center text-sm text-black">
                            Tus datos se guardaron.
                        </p>
                        <button
                            type="button"
                            onClick={finish}
                            className={`${DARK_BUTTON} mx-auto mt-6 block w-3/5 py-2 text-sm font-semibold`}
                        >
                            Listo
                        </button>
                    </>
                ) : (
                    <>
                        {field("email", { icon: "file", placeholder: "Correo electrónico", autoComplete: "email" })}
                        {field("username", { icon: "user", placeholder: "Usuario", autoComplete: "username" })}
                        {field("password", {
                            icon: "lock",
                            placeholder: "Nueva contraseña (opcional)",
                            password: true,
                            autoComplete: "new-password",
                        })}
                        {data.password &&
                            field("currentPassword", {
                                icon: "lock",
                                placeholder: "Contraseña actual",
                                password: true,
                                autoComplete: "current-password",
                            })}

                        {errors.general && (
                            <p role="alert" className="m-0 text-center text-sm text-black">
                                {errors.general}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={sending}
                            className={`${DARK_BUTTON} mx-auto mt-3 block w-3/5 py-2 text-sm font-semibold`}
                        >
                            Guardar cambios
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="mx-auto mt-4 block cursor-pointer text-sm font-bold text-azul-texto hover:underline"
                        >
                            Cancelar
                        </button>
                    </>
                )}
            </form>
        </Modal>
    );
}
