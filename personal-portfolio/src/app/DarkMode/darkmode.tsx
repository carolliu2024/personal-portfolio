'use client'
import React, { useState } from 'react';
import './darkmode.css';


export default function DarkMode(){
    // Add state for user preference: dark mode, or not dark mode
    const [dark, setDark] = useState(true);

    const darkColors = ["#051329", "black", "white"]; // toolbar, body background

    const toggleDarkMode = () => { // Define function inside DarkMode() for access to states
        setDark(!dark);
        console.log("Clicked");
    };

    // Switch between moon and sun images depending on dark=true/false
    var imgToUse = "/images/moon.png";
    if (!dark){
        imgToUse = "/images/sun.png";
    }
    
    return (
        <button id="darkmode" onClick={toggleDarkMode} style={{backgroundColor: darkColors[0]}}>
            <img src = {imgToUse} alt="Switch between dark and light mode"></img>
        </button>
    )
}