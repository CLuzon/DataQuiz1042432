import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import './App.css'
import Home from "./pages/Home"
import QuizPanel from "./pages/QuizPage"
import Today from "./pages/quiz/today"
import Random from "./pages/quiz/random"
import Category from "./pages/quiz/category"
import Layout from "./components/Layout"
import QuizByTag from "./pages/quiz/QuizByTag"
import ImportCSV from "./pages/ImportCSV"

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/quiz" element={<QuizPanel />} />
            <Route path="/import" element={<ImportCSV />} />

            {/*クイズの分類*/}
            <Route path="/quiz/today" element={<Today />} />
            <Route path="/quiz/category" element={<Category />} />
            <Route path="/quiz/random" element={<Random />} />

            <Route path="quiz/tag/:tag" element={<QuizByTag />} />
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
