import { useRef, useState } from "react";

export function useSingleAction(action) {
    const running = useRef(false);
    const [busy, setBusy] = useState(false);

    async function run(...args) {
        if (running.current) return;
        running.current = true;
        setBusy(true);
        try {
            return await action(...args);
        } finally {
            running.current = false;
            setBusy(false);
        }
    }

    return [run, busy];
}
