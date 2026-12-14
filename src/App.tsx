import "./App.css";
import Listing from "./components/Listing";
import ETSY from "./ETSY.json";

function App() {
  return (
    <>
      <div className="container">
        <div className="product-grid">
          <Listing items={ETSY} />
        </div>
      </div>
    </>
  );
}

export default App;
