
import { useLocation } from "react-router-dom"

const Service = () => {

    const loc = useLocation()

    console.log(loc)



    // used for conditionally rendering
    // current path details

    // if (loc.pathname === '/service') {

        // loc.pathname = "/"
        // loc.pathname.replace('/service','/')
        // nav()
    // }


    return (
        <div>
            <center>
                <h1>Service Component</h1>
            </center>
        </div>
    )
}

export default Service
