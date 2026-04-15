import {useState} from "react";
/**
 *
 * @param initial
 * @returns {[boolean,function(): void]}
 */
export const useToggle = (initial = false) => {
    const [state, setsState] = useState(initial)
    const toggle = () => setsState(v=>!v)
    return [state, toggle]
}