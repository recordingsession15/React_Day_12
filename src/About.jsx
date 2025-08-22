import { useParams } from "react-router-dom"



const About = () => {

    // 2 call
    const data=useParams();
    console.log(data)
    return (
        <div>

            <center>
                <h1>About Component- {data.name}  {data.id}</h1>
            </center>

        </div>
    )
}

export default About
