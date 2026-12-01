import { Announcement } from "@/lib/types/announcements";
import { useEffect, useState } from "react";

const POLL_INTERVAL_MS=30_000;

type Fetcher = (signal: AbortSignal) => Promise<Announcement[]>;

export function useAnnouncements(initial: Announcement[], fetcher: Fetcher) {
    const [items, setItems] = useState(initial);

    useEffect(()=>{
        const controller = new AbortController();

        const refresh = async () => {
            try {
                setItems(await fetcher(controller.signal));
            } catch (err) {
                if (!controller.signal.aborted) console.error(err);
            }
        };

        const id = setInterval(refresh, POLL_INTERVAL_MS);
        return () => {
            clearInterval(id);
            controller.abort();
        };
    },[fetcher]);

    return items;
}