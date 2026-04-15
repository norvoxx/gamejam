import "../styles/index.css"
import {TimerDayHoursMS} from "../componants/TimerDayHoursMS.jsx";
import {useEffect, useRef, useState} from "react";
import {gsap} from "gsap";
import {useGSAP} from "@gsap/react";
import {motion} from "framer-motion";
import {useToggle} from "../hooks/useToggle.js";
import {createBrowserRouter, Link, NavLink, RouterProvider} from "react-router-dom"

export function Index() {
    const container = useRef();
    useGSAP(() => {
        const tl = gsap.timeline();
        tl.from(".header-container *", {
            y: -50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }).from(".information-container div", {
                opacity: 0,
                x: -30,
                stagger: 0.2,
                duration: 0.5
            })
            .from(".description-container", {
                opacity: 0,
                stagger: 0.3,
                duration: 1
            });
    }, {scope: container});

    const [timerModal,setTimerModal] = useToggle(false);

    return <div ref={container}>
        <nav className="navbar">
            <a>EPI Studio</a>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/projects">Project</NavLink>
        </nav>
        <div className="grid-container">
            <div className="header-container">
                <p><span>EPI</span> studio</p>
                <div className="title-container">
                    <h1 className="title"><span>GAME </span><span>JAM</span>
                    </h1>
                    <p>(First edition)</p>
                </div>
                <h2>Create your world and share your <span>Universe</span></h2>
                <div className="timer-container">
                    <p >Debut dans : </p>
                    <motion.div animate={{opacity: timerModal? 0 :1}} onClick={setTimerModal}>
                        <TimerDayHoursMS date='2026-04-20T14:00:00' />
                    </motion.div>
                </div>
            </div>
        </div>
        <div className="main-container">
            <div className="information-container">
                <div><p>Participant : 10</p></div>
                <div><p>Equipe : 5</p></div>
                <div><p>Cash Prise : 100 $</p></div>
            </div>
            <div className="description-container">
                <h3>Une <span>game jam</span> c'est quoi ?</h3>
                <p>Imaginez un marathon de création, une poussée d’adrénaline pure où le code, l’art et le sound design
                    s'entremêlent pour donner vie à une idée. Une Game Jam, c'est un défi de développement de jeux vidéo
                    sur un temps très court (généralement 48h ou 72h).
                    L'objectif ? Partir de zéro avec un thème imposé et finir avec un prototype jouable.</p>
            </div>
            <div className="description-container">
                <h3><span>Organisation</span> de la game Jam</h3>
                <p>Imaginez un marathon de création, une poussée d’adrénaline pure où le code, l’art et le sound design
                    s'entremêlent pour donner vie à une idée. Une Game Jam, c'est un défi de développement de jeux vidéo
                    sur un temps très court (généralement 48h ou 72h).
                    L'objectif ? Partir de zéro avec un thème imposé et finir avec un prototype jouable.</p>
            </div>

            <div className="description-container">
                <h3>Reglementation</h3>
                <p>Imaginez un marathon de création, une poussée d’adrénaline pure où le code, l’art et le sound design
                    s'entremêlent pour donner vie à une idée. Une Game Jam, c'est un défi de développement de jeux vidéo
                    sur un temps très court (généralement 48h ou 72h).
                    L'objectif ? Partir de zéro avec un thème imposé et finir avec un prototype jouable.</p>
            </div>
        </div>
        <motion.div className="timer-modal-container" animate={{opacity: timerModal? 1 : 0,  pointerEvents: timerModal ? "auto" : "none"}} onClick={setTimerModal}>
            <TimerDayHoursMS date='2026-04-20T14:00:00' />
        </motion.div>
    </div>

}
export default Index