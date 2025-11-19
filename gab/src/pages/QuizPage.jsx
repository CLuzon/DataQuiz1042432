import { useNavigate } from "react-router-dom"
export default function QuizPanel() {
    const navigate = useNavigate();
    return (
        <>
            <h1>Hello QuizPanel</h1>
            <button onClick={() => navigate("/quiz/random")}>ランダム</button>
            <button onClick={() => navigate("/quiz/category")}>分野別</button>
            <button onClick={() => navigate("/quiz/today")}>今日の10問</button>
        </>
    )
}