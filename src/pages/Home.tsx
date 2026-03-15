import '../styles/home.css'
import GlitchText from '../components/GlitchText.tsx'
import GlassButton from "../components/GlassButton.tsx";
import { useEffect } from "react"
import { NavLink, useLocation, useNavigate } from "react-router-dom"
import GlassBox from "../components/GlassBox.tsx";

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
            <section id="home" className="pageSection">
                <GlitchText className='slogan s-top' as='h1' text='Simplicity in design.' />
                <GlitchText className='slogan s-btm' as='h1' text='Harmony in function.' />
            </section>

            <section id="about" className="pageSection">
                <h2>About <span style={{color: 'var(--blue_opp)'}}>me</span></h2>
                <div className='box'>
                    <p style={{fontWeight: 'bold', fontSize: '1.3rem'}}>Hi, I'm Maks - a passionate student that focuses on frontend development with a conviction for simple and smart design.</p>
                    <br/>
                    <p>As my studies are all about Computer Science, my spectrum of competence and skills is as wide as you would imagine. But no problem I ever encountered left such a mark as building my first website.
                        <br/>
                        A Website is like a mirror for the brand, people and company behind a project that always matters.
                        <br/>
                        And showing the world what your vision is, is as relevant as the project itself.</p>
                    <br />
                    <p>I was born in Poland, but was raised in Germany and also went on to study in Tübingen.</p>
                </div>
                <NavLink to="/resume">
                    <GlassButton kind='text' style={{margin: '1em auto'}}>
                        <span>Go to <span style={{color: 'var(--orange)'}}>About</span> page</span>
                    </GlassButton>
                </NavLink>
            </section>

            <section id="work" className="pageSection">
                <h1><span style={{color: 'var(--blue_analoug)'}}>Pro</span>jects</h1>
                <p>Here, you'll find selected projects and demos.</p>
            </section>

            <section id="contact" className="pageSection">
                <h1>C<span style={{color: 'var(--blue_analoug)'}}>on</span>tact</h1>
                <div className="box">
                    <p>I hope I convinced you about my mindset and skills.</p>
                    <br />
                    <p>I am more than happy for you reaching out to me and making your vision come true.</p>
                    <p>Feel free to contact me so we can initiate your project's glow-up so it can be seen by the whole world.</p>
                </div>
                <GlassBox kind='simple' widthness='adjusted'>
                    <div className='mailBox'>
                        <span>Email:</span>
                        <a href="mailto:max.schwarz2003@gmail.com">max.schwarz2003@gmail.com</a>
                    </div>
                </GlassBox>
            </section>
        </main>
    )
}