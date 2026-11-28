import ProductFetcher from "../components/ProductFetcher";
import StoreData from "../components/StoreData";

function Home(){
    return(
        <div>
             <h1>Welcome to MyStore</h1>
      <p>Your favorite online shopping destination.</p>


    {/* <ProductFetcher/> */}
    <StoreData/>
        </div>
    );
}


export default Home;