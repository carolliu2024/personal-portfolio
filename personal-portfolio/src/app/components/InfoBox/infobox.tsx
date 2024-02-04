"use client"
import './infobox.css';
import { DarkElement } from '../DarkMode/darkElement';
import { useState } from 'react';
import { useMode } from '../DarkMode/darkcontext';

interface boxProps {
    title: string;
    text: string;
    pathToPic: string;
    technologies: string[];
}

const InfoBox: React.FC<boxProps> = ({ title, text, pathToPic , technologies}) => {
    const [showDetails, setShowDetails] = useState(false);
    const {colors} = useMode();

    const toggleDetails = () => {
        setShowDetails(!showDetails);
    };

    //style = {{backgroundColor: colors.div, color: colors.text}}
    return (
        <DarkElement tag = "div" className="infobox" style = {{height: showDetails ? '30em' : '20em', backgroundColor: colors.div, color: colors.text}}>
            <div className="img-and-text">
                <div className='half-box'>
                    <h2>
                        {title}
                    </h2>
                    <p>
                        {text}
                    </p>
                </div>
                
                <img src = {pathToPic} alt = {title} style={{height: '14em'}}></img>
                
            </div>

            <DarkElement tag="button" onClick={toggleDetails}>
                Show/Hide Details
            </DarkElement>

            {showDetails && (
                <div className="details" style={{visibility: showDetails ? 'visible' : 'hidden'}}>
                    <p>Languages/Tools/Technologies</p>
                    <ul>
                        {technologies.map((tech, index) => (
                            <li key={index}>{tech}</li>
                        ))}
                    </ul>
                </div>
            )}

        </DarkElement>
        
    );
}

export default InfoBox;