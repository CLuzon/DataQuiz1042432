import { useState, useEffect } from "react";
import { getAllProblems, setReview } from "../../db/db-firestore";

export default function Today() {
    const [questions, setQuestions] = useState([]);
    const [current, setCurrent] = useState(0);
    const [userAnswer, setUserAnswer] = useState("");
    const [result, setResult] = useState(null);

    useEffect(() => {
        load();
    }, []);

    const load = async () => {
        const data = await getAllProblems();
        const now = new Date();

        const scored = data.map(item => {
            const last = item.lastReviewed ? new Date(item.lastReviewed) : new Date(0);
            const days = Math.floor((now - last) / (1000 * 60 * 60 * 24));

            const rev = item.reviewCount || 0;
            const acc = item.accuracy || 0;

            const difficulty = rev === 0 ? 1 : 1 - (acc / rev);

            const score = days * difficulty * (item.priority || 1);

            return { ...item, score };
        });

        const selected = scored
            .sort((a, b) => b.score - a.score)
            .slice(0, 10);

        setQuestions(selected);
    };

    if (questions.length === 0) return <h1>今日の10問はまだ扱えない</h1>;

    const q = questions[current];

    const checkAnswer = async () => {
        const isCorrect = userAnswer.trim() === q.answer.trim();
        setResult(isCorrect ? "正解" : `不正解 (答え: ${q.answer})`);

        await setReview(q.id, {
            reviewCount: (q.reviewCount || 0) + 1,
            accuracy: isCorrect ? (q.accuracy || 0) + 1 : q.accuracy || 0,
            lastReviewed: new Date().toISOString()
        });

        const updated = {
            ...q,
            reviewCount: (q.reviewCount || 0) + 1,
            accuracy: isCorrect ? (q.accuracy || 0) + 1 : q.accuracy || 0,
            lastReviewed: new Date().toISOString()
        };

        const newList = [...questions];
        newList[current] = updated;
        setQuestions(newList);
    };

    const next = () => {
        setResult(null);
        setUserAnswer("");
        setCurrent(prev => prev + 1);
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>今日の10問</h1>
            <h2>{current + 1} / {questions.length}</h2>

            <p>{q.question}</p>

            <input
                value={userAnswer}
                onChange={e => setUserAnswer(e.target.value)}
                placeholder="回答を入力"
            />

            <button onClick={checkAnswer}>答える</button>

            {result && (
                <>
                    <p>{result}</p>
                    {current < questions.length - 1 ? (
                        <button onClick={next}>次へ</button>
                    ) : (
                        <p>終了</p>
                    )}
                </>
            )}
        </div>
    );
}
