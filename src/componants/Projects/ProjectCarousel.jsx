import {useEffect, useState} from "react";
import {motion,AnimatePresence} from "framer-motion";
export function ProjectCarousel(){

    const imgList = [
        {url:"https://images.launchbox-app.com/241ca45f-68a8-432c-8613-6f7aadc8eb76.png"},
        {url:"https://images.launchbox-app.com/15c8a2a5-3278-478a-8f58-5b1af49cac92.png"},
        {url:"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/504230/ss_4b0f0222341b64a37114033aca9994551f27c161.1920x1080.jpg?t=1714089525"}
    ]
    const [imgSelect,setImgSelect] = useState(0);
    useEffect(()=>{
        const timer = setInterval(()=>{
            setImgSelect((imgSelect+1)%imgList.length);
        },5000)
        return () => clearInterval(timer);
    })

    return <>
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="projects-header-imgs">
            <div className="header-img">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={imgSelect}
                        src={imgList[imgSelect].url}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    />
                </AnimatePresence>
            </div>
            <div className="header-img-preview">
                {imgList.map((img, index) => (
                    <img
                        key={index}
                        className={`header-preview ${imgSelect === index ? "selected" : ""}`}
                        onClick={() => setImgSelect(index)}
                        src={img.url}
                        alt={`Preview ${index}`}/>
                ))}
            </div>
        </motion.div>
    </>
}