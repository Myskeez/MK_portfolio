import './styles/App.css'
import { Route, Routes } from "react-router-dom"
import Layout from "./components/layout/Layout"
import Home from "./pages/Home"
import Resume from "./pages/Resume"
// TODO:
// import LLMHub from "./pages/LLMHub"
import NotFound from "./pages/NotFound"
import {useEffect, useState} from "react";


export type Mode = "light" | "dark"
export type Phase = "idle" | "in" | "out"

export default function App() {
    // Logic for mode-change button
    const [mode, setMode] = useState<Mode>('light')
    const [phase, setPhase] = useState<Phase>("idle")

    useEffect(() => {
        document.documentElement.classList.toggle("dark", mode === "dark")
    }, [mode])

    const toggleMode = () => {
        if (phase !== "idle") return

        setPhase("out")

        window.setTimeout(() => {
            setMode(prev => (prev === "light" ? "dark" : "light"))
            setPhase("in")
            window.setTimeout(() => {setPhase("idle")}, 250)
        }, 250)
    }


    return (
        <Routes>
            <Route element={<Layout mode={mode} phase={phase} toggleMode={toggleMode} />}>
                <Route path="/" element={<Home mode={mode} />} />
                <Route path="/resume" element={<Resume />} />
                {/* <Route path="/projects/:slug" element={<LLMHub />} /> */}
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    )
}
