// HOME PAGE
// import { useMode } from "./components/DarkMode/darkcontext";
// import { DarkDiv } from "./components/DarkMode/darkComponents";
import { DarkElement } from "./components/DarkMode/darkComponents";

// SocialButton is only used in the Home page, so it is defined here
interface buttonProps {
  url: string;
  label: string;
}

const SocialButton: React.FC<buttonProps> = ({ url, label }) => {
  return (
      // Open link in new window/tab
      <DarkElement tag="a" href = {url} target = "_blank">
        {label}
      </DarkElement>
      // <a href={url} target="_blank">
        // {label}
      // </a>
  );
};

export default function Home() {
  // const { colors } = useMode();
  return (
    // className="font-questrial"
    <main> 
      {/* style = {{backgroundColor: colors.div}} */}
      <div className = "home-box" >
        <h1 id='open-text'>
          Hi there! I'm Carol. Welcome to my portfolio!
        </h1>

        <img id = "headshot" src="/images/headshot.jpg" alt="Picture of Carol"></img>

        <p>
          I'm a 4th year student at Northwestern University, pursuing a B.S. in Applied Mathematics 
          (Data Science concentration) and M.S. in Computer Science.
        </p>

        <div id='socials'>
            <SocialButton
                url="https://github.com/carolliu2024"
                label="GitHub"
            />
            <SocialButton 
                url="https://www.linkedin.com/in/carol-liu-073475179/"
                label="LinkedIn"
            />
        </div>

      </div>

    </main>
  );
}