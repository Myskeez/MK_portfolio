import './styles/App.css'
import { Route, Routes } from "react-router-dom"
import Layout from "./components/layout/Layout"
import Home from "./pages/Home"
import Resume from "./pages/Resume"
// TODO:
// import LLMHub from "./pages/LLMHub"
import NotFound from "./pages/NotFound"


export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/resume" element={<Resume />} />
                {/* <Route path="/projects/:slug" element={<LLMHub />} /> */}
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    )
}
