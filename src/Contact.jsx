//1 import
import { useNavigate } from "react-router-dom"

const Contact = () => {

    // 2 called
    const nav = useNavigate();



    const GoBack = () => {
        nav(-1)
    }


    const GoForward = () => {
        nav(1)
    }


    return (
        <div>
            <center>
                <h1>Contact Us Component</h1>


                <button className="btn btn-info btn-sm fw-bold px-4" onClick={() => nav('/')}>Home</button>

                <button className="btn btn-sm fw-bold mx-2 btn-primary " onClick={() => GoBack()}>Go Back</button>
                <button className="btn btn-sm fw-bold mx-2 btn-dark " onClick={() => GoForward()}>Go Forward</button>
                <button className="btn btn-sm fw-bold mx-2 btn-secondary " onClick={() => nav(-2)}>Go +-</button>

                
            </center>
        </div>
    )
}

export default Contact
