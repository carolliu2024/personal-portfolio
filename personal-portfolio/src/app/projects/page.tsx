import InfoBox from "../components/InfoBox/infobox";
import './projects.css'

export default function Projects() {
  // Might consider putting these into a database, but there's only 4 for now so I'll hold these in a constant
    const projects = [
      { title: 'TripWise', 
        text: 'Fullstack web app for a startup to streamline trip planning processes. Optimizes group availability, budget, and preferences.', 
        pathToPic:"/images/tripwise.png",
        technologies: ['React', 'Node.js', 'Firebase Realtime Database', 'Firebase Hosting', 'Firebase Authentication']
      },

      { title: 'Sentiment-19', 
        text: 'Analyzed sentiment of scraped COVID-19 tweets, displayed on an interactive map.', 
        pathToPic:"/images/senti19.png",
        technologies: ['Python', 'GeoPandas', 'JavaScript']},
        

      { title: 'Reinforcements', 
        text: 'Web app for startup company to match temporary employees to jobs.', 
        pathToPic:"/images/reinforcements.png",
        technologies: ['JavaScript', 'HTML', 'CSS', 'Express', 'Node.js', 'MongoDB']},

      { title: 'Stroke Predictor', 
        text: 'Models to predict prevalence of stroke using logistic regression, trees, and ensemble methods.', 
        pathToPic:"/images/stroke_predictor.png",
        technologies: ['Python', 'Pandas', 'NumPy', 'scikit-learn']},
      
    ];
  
    return (
      <main>

        <div className="below-navbar">
          <h1> Projects </h1>

          <div className="projects-container">
            {projects.map((proj, index) => (
              <InfoBox key={index} title = {proj.title} text={proj.text} pathToPic={proj.pathToPic} technologies = {proj.technologies}/>
            ))}
          </div>
          
        </div>

      </main>
    );
  }