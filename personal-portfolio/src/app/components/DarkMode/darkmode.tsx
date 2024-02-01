'use client'
import React, { useState } from 'react';
import './darkmode.css';
import { useMode } from './darkcontext';


export default function DarkMode(){
    // Add state for user preference: dark mode, or not dark mode
    const { toggleMode , colors, img} = useMode();
    // const darkColors = ["#303840", "#051329", "white"]; // navbar/div background, body background, font color
    // const lightColors = ["#d7d9db", "#f2f2f2", "black"]; // navbar/div background, body background, font color

    
    return (
        <button id="darkmode" onClick={toggleMode} style={{backgroundColor: colors.div, borderColor: colors.text}}>
            <img src = {img} alt="Switch between dark and light mode"></img>
        </button>
    )
}