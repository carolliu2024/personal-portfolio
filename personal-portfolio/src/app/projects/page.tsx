import NavBar from "../components/NavBar/navbar"
import DarkMode from "../components/DarkMode/darkmode";
import InfoBox from "../components/InfoBox/infobox";
import './projects.css'

export default function Projects() {
    const projects = [
      { title: 'TripWise', 
        text: 'Fullstack web app for a startup to streamline trip planning processes. Optimizes group availability, budget, and preferences.', 
        pathToPic:"/images/tripwise.png"},

      { title: 'Sentiment-19', 
        text: 'Analyzed sentiment of scraped COVID-19 tweets, displayed on an interactive map.', 
        pathToPic:"/images/senti19.png" },

      { title: 'Reinforcements', 
        text: 'Web app for startup company to match temporary employees to jobs.', 
        pathToPic:"/images/reinforcements.png" },

      { title: 'Stroke Predictor', 
        text: 'Models to predict prevalence of stroke using logistic regression, trees, and ensemble methods.', 
        pathToPic:"/images/stroke_predictor.png"},
      
    ];
  
    return (
      <main className="font-questrial">
        <NavBar/>
        <DarkMode/>

        <div className="below-navbar">
          <h1> Projects </h1>

          <div className="projects-container">
            {projects.map((proj, index) => (
              <InfoBox key={index} title = {proj.title} text={proj.text} pathToPic={proj.pathToPic}/>
            ))}
          </div>
          
        </div>

      </main>
    );
  }