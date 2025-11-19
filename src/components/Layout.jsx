import { Outlet, Link } from "react-router-dom";

export default function Layout() {
    return (
        <>
            <header>
                <nav>
                    <Link to="/">Home</Link>
                    <Link to="/quiz">QuizPanel</Link>
                    <Link to="/import">Import</Link>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>

            <footer>
                <p>@gab</p>
            </footer>
        </>
    )
}