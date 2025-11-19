import { db } from "./firebase.js";
import {
  collection,
  doc,
  setDoc,
  getDocs,
  updateDoc,
  deleteDoc
} from "firebase/firestore";

const MEMO_COLLECTION = "memories";

// 追加
export async function addProblem(data) {
  const ref = doc(db, MEMO_COLLECTION, data.id);
  await setDoc(ref, data);
}

// 全件取得
export async function getAllProblems() {
  const snap = await getDocs(collection(db, MEMO_COLLECTION));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// 削除
export async function deleteProblem(id) {
  await deleteDoc(doc(db, MEMO_COLLECTION, id));
}

// 更新(編集)
export async function updateProblem(item) {
  const { id, ...rest } = item;
  await updateDoc(doc(db, MEMO_COLLECTION, id), rest);
}

// 今日の10問で使う「review 更新」
export async function setReview(id, data) {
  await updateDoc(doc(db, MEMO_COLLECTION, id), data);
}
