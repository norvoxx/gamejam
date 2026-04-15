import { useState, useEffect } from "react";
import {useToggle} from "../hooks/useToggle.js";
    import {motion} from "framer-motion";
/**
 *
 * @param param0
 * @param param0.date
 * @returns {React.JSX.Element}
 * @constructor
 */
export function TimerDayHoursMS({ date }) {
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(date));
    function calculateTimeLeft(targetDate) {
        const difference = +new Date(targetDate) - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                jours: Math.floor(difference / (1000 * 60 * 60 * 24)),
                heures: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                secondes: Math.floor((difference / 1000) % 60),
            };
        } else {
            timeLeft = { jours: 0, heures: 0, minutes: 0, secondes: 0 };
        }
        return timeLeft;
    }
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft(date));
        }, 1000);
        return () => clearInterval(timer);
    }, [date]);
    const formatNumber = (num) => String(num).padStart(2, '0');
    return (
        <div className={`timer-display`}>
            {timeLeft.jours > 0 &&
                <span>{timeLeft.jours}j </span>}
            <span>{formatNumber(timeLeft.heures)}h </span>
            <span>{formatNumber(timeLeft.minutes)}m </span>
            <span>{formatNumber(timeLeft.secondes)}s</span>
        </div>
    );

}