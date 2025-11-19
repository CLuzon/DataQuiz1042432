import { useState, useEffect } from "react";
import {
    addProblem,
    getAllProblems,
    deleteProblem,
    updateProblem
} from "../db/db-firestore";

export default function Home() {
    const [list, setList] = useState([]);
    const [editingItem, setEditingItem] = useState(null);

    // 入力フォーム
    const [title, setTitle] = useState("");
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [priority, setPriority] = useState(1);
    const [tag, setTag] = useState("");

    // 初回読み込み
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const problems = await getAllProblems();
        setList(problems);
    };

    const handleSave = async () => {
        await addProblem({
            id: crypto.randomUUID(),
            title: title,
            question: question,
            answer: answer,
            priority: Number(priority),
            tag: tag,
            createdAt: new Date().toISOString(),
        });

        // 初期化
        setTitle("");
        setQuestion("");
        setAnswer("");
        setPriority(1);
        setTag("");

        const data = await getAllProblems();
        setList(data);
    };

    const handleDelete = async (id) => {
        await deleteProblem(id);

        const data = await getAllProblems();
        setList(data);
    };

    const handleUpdate = async () => {
        await updateProblem(editingItem);

        const data = await getAllProblems();
        setList(data);
        setEditingItem(null);
    };

    return (
        <div>
            <h1>問題管理</h1>

            {/* 入力 */}
            <div>
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="タイトル" />
                <input value={question} onChange={e => setQuestion(e.target.value)} placeholder="質問" />
                <input value={answer} onChange={e => setAnswer(e.target.value)} placeholder="答え" />
                <input
                    type="number"
                    min="1"
                    max="5"
                    value={priority}
                    onChange={e => setPriority(e.target.value)}
                    placeholder="重要度"
                />
                <input value={tag} onChange={e => setTag(e.target.value)} placeholder="タグ" />
            </div>
            <button onClick={handleSave}>保存</button>

            {/* リスト */}
            <ul>
                {list.map(item => (
                    <li key={item.id}>
                        {item.title} / {item.question} / {item.answer} / {item.tag}
                        <button onClick={() => setEditingItem(item)}>編集</button>
                        <button onClick={() => handleDelete(item.id)}>削除</button>
                    </li>
                ))}
            </ul>

            {/* 編集パネル */}
            {editingItem && (
                <div>
                    <h2>編集</h2>

                    <input
                        value={editingItem.title}
                        onChange={e =>
                            setEditingItem({ ...editingItem, title: e.target.value })
                        }
                    />

                    <input
                        value={editingItem.question}
                        onChange={e =>
                            setEditingItem({ ...editingItem, question: e.target.value })
                        }
                    />

                    <input
                        value={editingItem.answer}
                        onChange={e =>
                            setEditingItem({ ...editingItem, answer: e.target.value })
                        }
                    />

                    <input
                        type="number"
                        min="1"
                        max="5"
                        value={editingItem.priority}
                        onChange={e =>
                            setEditingItem({
                                ...editingItem,
                                priority: Number(e.target.value)
                            })
                        }
                    />

                    <input
                        value={editingItem.tag}
                        onChange={e =>
                            setEditingItem({ ...editingItem, tag: e.target.value })
                        }
                    />

                    <button onClick={handleUpdate}>保存</button>
                    <button onClick={() => setEditingItem(null)}>キャンセル</button>
                </div>
            )}
        </div>
    );
}
