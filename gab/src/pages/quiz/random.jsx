import { useEffect, useState } from "react";
import {
    getAllProblems,
    setReview
} from "../../db/db-firestore.js";

export default function Random() {
    const [list, setList] = useState([]);
    const [current, setCurrent] = useState(null);
    const [userAnswer, setUserAnswer] = useState("");
    const [result, setResult] = useState(null);

    useEffect(() => {
        load();
    }, []);

    const load = async () => {
        const problems = await getAllProblems();
        setList(problems);
        pickRandom(problems);
    };

    const pickRandom = (problems = list) => {
        if (problems.length === 0) {
            setCurrent(null);
            return;
        }

        const rand = problems[Math.floor(Math.random() * problems.length)];
        setCurrent(rand);
        setUserAnswer("");
        setResult(null);
    };

    const checkAnswer = async () => {
        if (!current) return;

        const isCorrect = userAnswer.trim() === current.answer.trim();
        setResult(isCorrect ? "正解" : `不正解 (答え: ${current.answer})`);

        // reviewCount / accuracy / lastReviewed を更新する
        const updated = {
            lastReviewed: new Date().toISOString(),
            reviewCount: (current.reviewCount || 0) + 1,
            accuracy: isCorrect
                ? (current.accuracy || 0) + 1
                : (current.accuracy || 0),
        };

        await setReview(current.id, updated);

        // 画面表示も更新
        const newCurrent = { ...current, ...updated };
        setCurrent(newCurrent);

        const newList = list.map(item =>
            item.id === current.id ? newCurrent : item
        );
        setList(newList);
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>ランダム出題</h1>

            {!current ? (
                <p>データがありません</p>
            ) : (
                <>
                    <p>{current.question}</p>

                    <input
                        value={userAnswer}
                        onChange={e => setUserAnswer(e.target.value)}
                        placeholder="回答を入力"
                        style={{ width: "200px" }}
                    />
                    <button onClick={checkAnswer}>答える</button>

                    {result && (
                        <>
                            <p>{result}</p>
                            <button onClick={() => pickRandom()}>
                                次の問題
                            </button>
                        </>
                    )}
                </>
            )}
        </div>
    );
}
