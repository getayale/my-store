import { Link } from "react-router";

function ErrorPage(){
return(
    <div>
        <h1>404-Page Not Found</h1>
        <p>Sorry, the page you are looking for doesn't exist.</p>

      <Link to="/">
        Go back to Home
      </Link>
    </div>
);
}

export default ErrorPage;