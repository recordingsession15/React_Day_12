

// 1 import
import { useNavigate } from "react-router-dom"



const Home = () => {


    // 2 - must be call hook inside body of functional component after importing 
    const nav = useNavigate()


    const GoAbout = () => {
        // alert()
        nav('/about')
    }

    const GoContact=()=>{
        nav('/contact')
    }

    return (
        <div>

            <center>
                <h1>Home Component</h1>

                <h2>We did Changes</h2>


                <button className="btn btn-primary btn-sm fw-bold mx-3" onClick={() => GoAbout()}>About Us </button>
                <button className="btn btn-outline-dark btn-sm fw-bold" onClick={() => GoContact()}>Contact Us</button>
            </center>

        </div>
    )
}

export default Home
