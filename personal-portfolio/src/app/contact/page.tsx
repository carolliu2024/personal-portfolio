import './contact.css'
import { DarkElement } from '../components/DarkMode/darkComponents';

export default function contact() {
  
    return (
      <main>
        <div className="below-navbar">
            <h1>Contact Me</h1>
            <h2>Send e-mail to CarolLiu2024@u.northwestern.edu:</h2>
            <form action="mailto:CarolLiu2024@u.northwestern.edu" method="post">
                <input type="text" placeholder="Your Email Address" className='send-email'></input>

                <textarea placeholder='Your Message' className='send-email'></textarea>

                {/* <button type='submit'>Submit</button> */}
                <DarkElement tag="button" type="submit">
                    Submit
                </DarkElement>

            </form>
            
        </div>

        

      </main>
    );
  }