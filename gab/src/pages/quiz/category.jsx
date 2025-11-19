import { useState, useEffect } from "react";
import { getAllProblems } from "../../db/db-firestore";
import { useNavigate } from "react-router-dom";

export default function Category() {
    const [tags, setTags] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const load = async () => {
            const problems = await getAllProblems();

            const uniqueTags = [...new Set(
                problems
                    .map(p => p.tag)
                    .filter(t => t && t.trim() !== "")
            )];

            setTags(uniqueTags);
        };

        load();
    }, []);

    return (
        <>
            <h1>分野別クイズ</h1>

            {tags.map(tag => (
                <button
                    key={tag}
                    onClick={() => navigate(`/quiz/tag/${tag}`)}
                >
                    {tag}
                </button>
            ))}
        </>
    );
}
