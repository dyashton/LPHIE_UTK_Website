import { useEffect, useState } from "react";
import Papa from "papaparse";

/** Crossing classes in conferral order. `key` matches brotherdata.csv crossingClass; `title` matches timelinedata.csv. */
export const ERAS = [
    { key: "Charter", title: "Charter Command Class" },
    { key: "Alpha", title: "Alpha Avatar Class" },
    { key: "Beta", title: "Beta Bankai Class" },
    { key: "Gamma", title: "Gamma Ga Kill Class" },
    { key: "Delta", title: "Delta Doraemon Class" },
    { key: "Epsilon", title: "Epsilon Evangelion Class" },
    { key: "Zeta", title: "Zeta Z-Fighter Class" },
    { key: "Eta", title: "Eta Edgerunner Class" },
    { key: "Theta", title: "Theta Titan Class" },
    { key: "Iota", title: "Iota Itachi Class" },
];

const KEY_BY_TITLE = Object.fromEntries(ERAS.map((e) => [e.title, e.key]));

export function eraKeyFromTitle(title) {
    return KEY_BY_TITLE[title] || null;
}

export function parseTimelineCsv(csvText) {
    const results = Papa.parse(csvText, { header: true, skipEmptyLines: true });
    return results.data.map((item) => ({
        date: item.date,
        title: item.title,
        description: item.description,
        imageIndex:
            item.imageIndex !== undefined && item.imageIndex !== ""
                ? Number(item.imageIndex)
                : null,
    }));
}

/** Crossing date per era key, read from the timeline dataset. Empty until loaded; stays empty on error. */
export function useCrossingDates() {
    const [dates, setDates] = useState({});
    useEffect(() => {
        let cancelled = false;
        fetch("/api/datasets/timeline")
            .then((res) => (res.ok ? res.json() : Promise.reject()))
            .then((payload) => {
                if (cancelled) return;
                const map = {};
                for (const event of parseTimelineCsv(payload.csvText)) {
                    const key = eraKeyFromTitle(event.title);
                    if (key) map[key] = event.date;
                }
                setDates(map);
            })
            .catch(() => {});
        return () => { cancelled = true; };
    }, []);
    return dates;
}
