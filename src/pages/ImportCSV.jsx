import { useState } from "react";
import Papa from "papaparse";
import { addProblem } from "../db/db-firestore";

export default function ImportCSV() {
    const [status, setStatus] = useState("");

    const handleCSV = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        Papa.parse(file, {
            header: true,
            complete: async (result) => {
                let count = 0;

                for (const r of result.data) {
                    if (!r.title || !r.question) continue;

                    await addProblem({
                        id: crypto.randomUUID(),
                        title: r.title,
                        question: r.question,
                        answer: r.answer,
                        priority: Number(r.priority || 1),
                        tag: r.tag || "",
                        createdAt: new Date().toISOString()
                    });

                    count++;
                }

                setStatus(`${count} 件の問題を追加したわ`);
            }
        });
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>CSVインポート</h1>
            <input type="file" accept=".csv" onChange={handleCSV} />
            <p>{status}</p>
        </div>
    );
}
