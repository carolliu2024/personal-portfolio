import './infobox.css';
import { DarkElement } from '../DarkMode/darkComponents';

interface boxProps {
    title: string;
    text: string;
    pathToPic: string;
}

const InfoBox: React.FC<boxProps> = ({ title, text, pathToPic }) => {
    return (
        <DarkElement tag = "div" className="infobox">
            <div className='half-box'>
                <h2>{title}</h2>
                <p>
                    {text}
                </p>
            </div>
            
            <img src = {pathToPic} alt = {title}></img>
        </DarkElement>
    );
}

export default InfoBox;