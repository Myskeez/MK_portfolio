import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import type { Mode, Phase } from "../../App"


type Props = {
    mode: Mode,
    phase: Phase,
    toggleMode: () => void
}

export default function Layout({ mode, phase, toggleMode }: Props) {
    return (
        <div>
            <Navbar mode={mode} phase={phase} toggleMode={toggleMode} />
            <main className='main'>
                <Outlet />
            </main>
            <footer style={{ display: 'flex', flexDirection: 'column', padding: "1em 0", borderTop: "1px solid var(--text-color)" }}>
                <span style={{ margin: "0 auto" }}>
                    <small>© {new Date().getFullYear()} My Portfolio</small>
                </span>
            </footer>
        </div>
    )
}