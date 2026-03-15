import '../styles/home.css'
import GlitchText from '../components/GlitchText.tsx'
import GlassButton from "../components/GlassButton.tsx";
import { useEffect } from "react"
import { NavLink, useLocation, useNavigate } from "react-router-dom"
import WorkSection from '../components/sections/Work.tsx'
import ContactSection from '../components/sections/Contact.tsx'

export default function Home() {
    const location = useLocation()
    const navigate = useNavigate()

    useEffect(() => {
        const sectionId = location.state?.scrollTo
        if (!sectionId) return

        const element = document.getElementById(sectionId)

        if (element) {
            element.scrollIntoView({
                behavior: "smooth",
                block: "start",
            })
        }

        navigate(".", { replace: true, state: null })
    }, [location.state, navigate])


    return (
        <main>
            <section id="home" className="pageSection homeSection">
                <GlitchText className='slogan s-top' as='h1' text='Simplicity in design.' />
                <GlitchText className='slogan s-btm' as='h1' text='Harmony in function.' />
            </section>

            <section id="about" className="pageSection aboutSection" style={{ color: 'var(--text-color_opp)' }}>
                <h2>About <span style={{color: 'var(--accent-color_2)'}}>me</span></h2>
                <div className='box'>
                    <p style={{fontWeight: 'bold', fontSize: '1.3rem'}}>Hi, I'm Maks - a passionate student that focuses on frontend development with a conviction for simple and smart design.</p>
                    <br/>
                    <p>As my studies are all about Computer Science, my spectrum of competence and skills is as wide as you would imagine. But no problem I ever encountered left such a mark as building my first website.
                        <br/>
                        A Website is like a mirror for the brand, people and company behind a project that always matters.
                        <br/>
                        And showing the world what your vision is, is as relevant as the project itself.</p>
                    <p>I was born in Poland, but was raised in Germany and also went on to study in Tübingen.</p>
                </div>
                <NavLink to="/resume">
                    <GlassButton kind='text' style={{margin: '1em auto', color: 'var(--text-color_opp)'}}>
                        <span>Go to <span style={{color: 'var(--orange_opp)'}}>About</span> page</span>
                    </GlassButton>
                </NavLink>
            </section>

            <section id="work" className="pageSection">
                <WorkSection />
            </section>

            <section id="contact" className="pageSection">
                <ContactSection />
            </section>
        </main>
    )
}