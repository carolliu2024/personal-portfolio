import './infobox.css';

interface boxProps {
    title: string;
    text: string;
    pathToPic: string;
}

const InfoBox: React.FC<boxProps> = ({ title, text, pathToPic }) => {
    return (
        <div className="infobox">
            <div className='half-box'>
                <h2>{title}</h2>
                <p>
                    {text}
                </p>
            </div>
            
            <img src = {pathToPic} alt = {title}></img>
        </div>
      
    );
}

export default InfoBox;