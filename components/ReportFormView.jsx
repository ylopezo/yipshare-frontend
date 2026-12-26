"use client";

import { useEffect, useState } from "react";
import { getMyReports } from "@/lib/reports";
import { useSingleAction } from "@/lib/useSingleAction";
import { DARK_BUTTON } from "./Modal";
import { REPORT_STATUSES } from "./ReportsView";

const INPUT =
    "w-full rounded-md border-[1.5px] border-borde bg-gris px-4 py-2 text-sm text-neutral-700 outline-none";

const MAX_IMAGES = 5;

export function ReportFormView({ condominiumId, loans, user, onSend }) {
    const [send, sending] = useSingleAction(submit);
    const [loanId, setLoanId] = useState("");
    const [details, setDetails] = useState("");
    const [images, setImages] = useState([]);
    const [sent, setSent] = useState(false);

    const [myReports, setMyReports] = useState([]);

    useEffect(() => {
        getMyReports(condominiumId).then(setMyReports);
    }, [condominiumId]);

    const other = (loan) => (loan.owner === user ? loan.borrower : loan.owner);

    const isReportable = (loan) =>
        loan.status !== "pending" &&
        loan.status !== "rejected" &&
        !myReports.some((report) => report.loanId === loan.id);
    const activeLoans = loans.filter((loan) => (loan.owner === user || loan.borrower === user) && isReportable(loan));
    const chosen = activeLoans.find((loan) => String(loan.id) === loanId);
    const isValid = chosen && details.trim() !== "" && images.length > 0 && images.length <= MAX_IMAGES;

    async function submit(form) {
        if (!isValid) return;

        const ok = await onSend({
            loanId: chosen.id,
            details: details.trim(),
            images,
        });
        if (!ok) return;
        form.reset();
        setLoanId("");
        setDetails("");
        setImages([]);
        setSent(true);
        setMyReports(await getMyReports(condominiumId));
    }

    return (
        <>
            <h2 className="m-0 text-base font-bold">Reportar a un vecino</h2>

            {activeLoans.length === 0 ? (
                <p className="mb-0 mt-3 max-w-md text-sm text-neutral-500">
                    Solo puedes reportar a un vecino con el que tengas o hayas tenido un préstamo, una vez por préstamo.
                </p>
            ) : (
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        send(e.target);
                    }}
                    className="mt-4 w-full max-w-md rounded-lg bg-white px-6 py-6"
                >
                    <label className="sr-only" htmlFor="reportar-prestamo">
                        Préstamo
                    </label>
                    <select
                        id="reportar-prestamo"
                        value={loanId}
                        onChange={(e) => {
                            setLoanId(e.target.value);
                            setSent(false);
                        }}
                        className={`${INPUT} cursor-pointer`}
                    >
                        <option value="" disabled>
                            Elige el préstamo
                        </option>
                        {activeLoans.map((loan) => (
                            <option key={loan.id} value={loan.id}>
                                {loan.name} · {other(loan)}
                            </option>
                        ))}
                    </select>

                    <label className="sr-only" htmlFor="reportar-involucrado">
                        Vecino involucrado
                    </label>
                    <input
                        id="reportar-involucrado"
                        readOnly
                        placeholder="Nombre del vecino involucrado"
                        value={chosen ? other(chosen) : ""}
                        className={`${INPUT} mt-3 read-only:cursor-default`}
                    />

                    <label className="sr-only" htmlFor="reportar-detalles">
                        Detalles del reporte
                    </label>
                    <textarea
                        id="reportar-detalles"
                        rows={4}
                        maxLength={500}
                        placeholder="Detalles del reporte"
                        value={details}
                        onChange={(e) => {
                            setDetails(e.target.value);
                            setSent(false);
                        }}
                        className="mt-3 w-full resize-none rounded-md border border-neutral-500
                        bg-gris px-4 py-2 text-sm text-neutral-700 outline-none"
                    />

                    <label htmlFor="reportar-evidencia" className="mt-3 block text-xs font-semibold text-neutral-700">
                        Evidencia (1 a {MAX_IMAGES} imágenes)
                    </label>
                    <input
                        id="reportar-evidencia"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => {
                            setImages([...e.target.files]);
                            setSent(false);
                        }}
                        aria-invalid={images.length > MAX_IMAGES}
                        className="mt-1 w-full text-xs text-neutral-700 file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-azul file:px-3 file:py-1 file:text-white"
                    />
                    {images.length > MAX_IMAGES && (
                        <p role="alert" className="mb-0 mt-1 text-xs text-black">
                            Máximo {MAX_IMAGES} imágenes.
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={!isValid || sending}
                        className={`${DARK_BUTTON} mx-auto mt-6 block w-full max-w-xs py-2 text-sm font-semibold`}
                    >
                        Enviar reporte
                    </button>
                </form>
            )}

            {sent && (
                <p role="status" className="mb-0 mt-3 max-w-md text-sm text-black">
                    Reporte enviado. El administrador lo revisará.
                </p>
            )}

            <h2 className="m-0 mt-10 text-base font-bold">Mis reportes</h2>
            {myReports.length === 0 ? (
                <p className="mb-0 mt-3 text-sm text-neutral-500">No has enviado reportes.</p>
            ) : (
                <ul className="m-0 mt-3 flex max-w-2xl list-none flex-col gap-3 p-0">
                    {myReports.map((report) => {
                        const info = REPORT_STATUSES.find((e) => e.value === report.status);
                        return (
                            <li key={report.id} className="rounded-lg bg-white px-4 py-3">
                                <div className="flex items-start justify-between gap-3">
                                    <p className="m-0 min-w-0 break-words text-sm font-bold">
                                        {report.article} · {report.involved ?? "Cuenta eliminada"}
                                    </p>
                                    <span className={`shrink-0 text-xs font-bold ${info.cssClass}`}>{info.text}</span>
                                </div>
                                <p className="mb-0 mt-1 break-words text-xs text-neutral-600">{report.details}</p>
                            </li>
                        );
                    })}
                </ul>
            )}
        </>
    );
}