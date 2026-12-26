import { useEffect, useState } from "react";
import { apiRequest } from "./session";

export const APPROVED = "condominium_approved";
export const REJECTED = "condominium_rejected";

const GENERAL = [APPROVED, REJECTED, "join_approved", "join_rejected", "member_removed"];

const getAllNotifications = async () => {
    const { status, data } = await apiRequest("GET", "/api/notifications/me");
    if (status !== 200) return [];
    return data.map((notification) => ({
        id: notification.id,
        header: notification.header,
        body: notification.body,
        type: notification.action?.type,
        code: notification.action?.shortCode,
        condominiumId: notification.action?.condominiumId,
        loanId: notification.action?.loanId,
        read: notification.read,
        createdAt: notification.createdAt,
    }));
};

export const getNotifications = async () =>
    (await getAllNotifications()).filter((notification) => GENERAL.includes(notification.type));

export const getCondominiumNotifications = async (condominiumId, loanIds) =>
    (await getAllNotifications()).filter(
        (notification) =>
            !GENERAL.includes(notification.type) &&
            (notification.condominiumId === condominiumId || loanIds.includes(notification.loanId)),
    );

export const countUnread = async () => (await getNotifications()).filter((notification) => !notification.read).length;

export function useCondominiumUnread(condominiumId, loans, reading) {
    const [unread, setUnread] = useState(0);

    useEffect(() => {
        if (reading) return;
        let isCurrent = true;
        getCondominiumNotifications(
            condominiumId,
            loans.map((loan) => loan.id),
        ).then((list) => {
            if (isCurrent) setUnread(list.filter((notification) => !notification.read).length);
        });
        return () => {
            isCurrent = false;
        };
    }, [condominiumId, loans, reading]);

    return reading ? 0 : unread;
}

export const deleteNotification = (id) => apiRequest("DELETE", `/api/notifications/me/${id}`);

export const markAsRead = (list) =>
    Promise.all(
        list
            .filter((notification) => !notification.read)
            .map((notification) => apiRequest("POST", `/api/notifications/me/${notification.id}/read`))
    );
