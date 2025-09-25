import { Header } from "../../shared/components/common";
import "./DefaultPage.css"
export default function Defaultpage(){
    return(
        <>
        {/* <div className="video-container">
  <video autoPlay muted loop playsInline>
    <source src="src/assets/8084755-uhd_3840_2160_25fps.mp4" type="video/mp4"></source>
    Your browser does not support the video tag.
  </video>
  
  <div className="content-overlay">
    <h1>Your Website Title</h1>
    <p>Some text over the video.</p>
  </div>
</div> */}
        <Header title="Welcome to Global Library"/>
        <div>
        <h2> Start Reading Books that You Love.</h2>
        </div>
        </>
    )
}