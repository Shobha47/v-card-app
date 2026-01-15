import React from "react";
import SignIn from "../component/SignIn";

function Login () {

    // const response = await axios.get('http://localhost:3002/protected-route', {
    //     headers: { Authorization: `Bearer ${token}` }
    // });
    

    return(
        <div>
            <SignIn/>
        </div>
    )
};

export default Login;