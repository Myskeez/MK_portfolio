import '../styles/home.css'
// import GlitchText from '../components/GlitchText.tsx'
// import Spline from '@splinetool/react-spline';
import GlassButton from "../components/GlassButton.tsx";
import GlassBox from '../components/GlassBox.tsx';
import { useEffect, useState } from "react"
import { NavLink, useLocation, useNavigate } from "react-router-dom"
import WorkSection from '../components/sections/Work.tsx'
import ContactSection from '../components/sections/Contact.tsx'
import HeroSpline from "../components/layout/HeroSpline.tsx";
import type {Mode} from "../App.tsx";
import { useRef } from 'react';


type Props = {
    mode: Mode
}

export default function Home({ mode }: Props) {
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

    const heroScrollRef = useRef<HTMLDivElement>(null);

    const [playAbout, setPlayAbout] = useState(false);


    return (
        <main className="page">
            <div className="hero-scroll" ref={heroScrollRef}>
                <HeroSpline mode={mode} scrollTrackRef={heroScrollRef} aboutTransition={setPlayAbout} />

                <section id="home" className="pageSection homeSection">
                    {/*<GlitchText className='slogan s-top' as='h1' text='Simplicity in design.' />*/}
                    {/*<GlitchText className='slogan s-btm' as='h1' text='Harmony in function.' />*/}

                    <div className='slogan-container'>
                        <h1 className='mono-font'>Simplicity in design.</h1>
                        <h1 className='mono-font'>Harmony in function.</h1>
                    </div>
                    <div className='sub-slogan-container'>
                        <p>A design is like the stage for your very own vision and is the best method to visualize values, inspiration and ideas.</p>
                        <p>Portfolio  -  Maksymilian Kaliszewski | future Frontend Developer</p>
                    </div>
                </section>
            </div>
            

            <section id="about" className={`pageSection aboutSection ${playAbout ? "visible" : ""}`}>
                <h2 className='mono-font'>About <span style={{color: 'var(--main2)'}}>me</span></h2>
                <div className="about-container">
                    <div className="about-text">
                        <p style={{fontWeight: 'bold'}}>Hi, I'm Maks - a passionate student that focuses on frontend development with a conviction for simple and smart design.</p>
                        <br/>
                        <p>As my studies are all about Computer Science, my spectrum of competence and skills is as wide as you would imagine. But no problem I ever encountered left such a mark as building my first website.
                            <br/>
                            A Website is like a mirror for the brand, people and company behind a project that always matters.
                            <br/>
                            And showing the world what your vision is, is as relevant as the project itself.</p>
                        <p>I was born in Poland, but was raised in Germany and also went on to study in Tübingen.</p>
                    </div>

                    <div className='about-right'>
                        <div className="about-skills">
                            <h3>// Skills</h3>
                            <ul className='skills-list'>
                                <li><strong>Frontend Development</strong> &middot; Interactive web interfaces with React, TypeScript and CSS.</li>
                                <li><strong>3D & Motion</strong> &middot; Custom Spline scenes and scroll-driven animations for this portfolio.</li>
                                <li><strong>Team Projects</strong> &middot; Built frontend components for LLM Hub with JavaScript and GSAP.</li>
                            </ul>
                        </div>

                        <div className="about-resume">
                            <h3>// Résumé</h3>
                            <p>
                                My computer science studies at the University of Tübingen, selected projects and my bachelor's thesis on pattern matching in compilers.<br />
                                As well as my teck-stack in more detail.
                            </p>
                            <a className='navBtn active' href='/resume.pdf' download>
                                Download résumé [PDF, German]
                            </a>
                        </div>
                    </div>
                    
                    
                    
                    {/* <NavLink to="/resume">
                        <GlassButton kind='text' style={{margin: '0'}}>
                            <span>Go to <span style={{color: 'var(--blue_opp)'}}>About</span> page</span>
                        </GlassButton>
                    </NavLink> */}
                </div>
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