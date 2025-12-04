import { Link } from "react-router-dom";

export default function NotAuthorized(){
    return(
        <div>
            <h1>Error 403: User Not Authorized to View</h1>
            <Link to="/login">Please Login First</Link>
        </div>



    );
}