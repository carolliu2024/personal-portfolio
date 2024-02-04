"use client"
import './infobox.css';
import { DarkElement } from '../DarkMode/darkComponents';
import { useState } from 'react';

interface boxProps {
    title: string;
    text: string;
    pathToPic: string;
    technologies: string[];
}

const InfoBox: React.FC<boxProps> = ({ title, text, pathToPic , technologies}) => {
    const [showDetails, setShowDetails] = useState(false);

    const toggleDetails = () => {
        setShowDetails(!showDetails);
    };

    return (
        <DarkElement tag = "div" className="infobox" onClick={toggleDetails} style = {{height: showDetails ? '30em' : '20em'}}>
            <div className="img-and-text">
                <div className='half-box'>
                    <h2>{title}</h2>
                    <p>
                        {text}
                    </p>
                </div>
                
                <img src = {pathToPic} alt = {title} style={{height: '14em'}}></img>
                
            </div>
            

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