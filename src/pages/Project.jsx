import "../styles/project.css"
import {ProjectCarousel} from "../componants/Projects/ProjectCarousel.jsx";
import {ProjectPreview} from "../componants/Projects/ProjectPreview.jsx";
import {useEffect, useRef} from "react";
import {useGSAP} from "@gsap/react";
import {gsap} from "gsap";
import {NavLink} from "react-router-dom";

export function Index() {
    const container = useRef();

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".project-container", {
            y: 30,
            opacity: 0,
            duration: 0.8
        }).from(" .header-preview",{
            y: 30,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8
        }).from(".project-link",{
            y: -30,
            opacity: 0,
            duration: 0.8
        }).from(".description-project-container",{
            y: -30,
            opacity: 0,
            duration: 0.8
        })
    }, { scope: container });
    return <div className="toto" ref={container}>
        <nav className="navbar">
            <a>EPI Studio</a>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/projects">Project</NavLink>
        </nav>
        <div className="project-container">
            <div className="project-header">
                <ProjectCarousel/>
                <ProjectPreview/>
            </div>
            <div className="project-link">
                <div className="project-title">
                    <h1>Celest</h1>
                    <p>Cecis est un liens vers le project github du jeux.</p>
                    <p>Faite attention avant tout execusion, EPI studio retire toute responsabiliter</p>
                </div>
                <div className="btn-container">
                    <i className="fa-brands fa-linux"></i>
                    <i className="fa-brands fa-windows"></i>
                    <i className="fa-brands fa-apple"></i>
                    <button className="btn">Realeas 1.1</button>
                </div>
            </div>
            <div className="description-project-container">
                <h2>Description</h2>
                <p>...</p>
            </div>
        </div>
    </div>
}

export default Index