'use client'
import React, { useState } from 'react';
import './darkmode.css';
import { useMode } from './darkcontext';


export default function DarkMode(){
    // Add state for user preference: dark mode, or not dark mode
    const { mode, toggleMode } = useMode();
    // const [dark, setDark] = useState(true);

    const darkColors = ["#303840", "#051329", "white"]; // navbar/div background, body background, font color
    const lightColors = ["#d7d9db", "#f2f2f2", "black"]; // navbar/div background, body background, font color

    // const toggleDarkMode = () => { // Define function inside DarkMode() for access to states
    //     setDark(!dark);
    // };

    // Switch between moon and sun images depending on dark=true/false
    var imgToUse = "/images/moon.png";
    if (!mode){
        imgToUse = "/images/sun.png";
    }
    
    return (
        <button id="darkmode" onClick={toggleMode} style={{backgroundColor: darkColors[0]}}>
            <img src = {imgToUse} alt="Switch between dark and light mode"></img>
        </button>
    )
}