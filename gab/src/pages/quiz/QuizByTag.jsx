import { useEffect, useState } from "react";
import { getAllProblems } from "../../db/db-firestore";
import { useParams } from "react-router-dom";

export default function QuizByTag() {
    const { tag } = useParams();

    const [questions, setQuestions] = useState([]);
    const [current, setCurrent] = useState(0);
    const [userAnswer, setUserAnswer] = useState("");
    const [result, setResult] = useState(null);

    useEffect(() => {
        const load = async () => {
            const data = await getAllProblems();
            const filtered = data.filter(item => item.tag === tag);

            const shuffled = filtered.sort(() => Math.random() - 0.5);
            setQuestions(shuffled);

            setCurrent(0);
            setUserAnswer("");
            setResult(null);
        };
        load();
    }, [tag]);

    if (questions.length === 0) {
        return <h1>{tag} の問題はまだありません</h1>;
    }

    const q = questions[current];

    const checkAnswer = () => {
        const isCorrect = userAnswer.trim() === q.answer.trim();
        setResult(isCorrect ? "正解" : `不正解 (答え: ${q.answer})`);
    };

    const nextQuestion = () => {
        setResult(null);
        setUserAnswer("");
        setCurrent(prev => (prev + 1) % questions.length);
    };

    return (
        <>
            <h1>{tag} のクイズ</h1>

            <h2>問題</h2>
            <p>{q.question}</p>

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
                    <button onClick={nextQuestion}>次の問題</button>
                </>
            )}
        </>
    );
}
