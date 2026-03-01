import './App.css';
import Intro from './components/intro/Intro';
import Navbar from './components/navbar/Navbar';
import Discaunts from './components/discaunts/Discaunts';
import Service from './components/service/Service';
import Products from './components/products/Products';
import News from './components/news/News';
import Catalog from './components/catalog/Catalog';
import Cards from './components/cards/Cards';
import Footer from './components/footer/Footer';


function App() {
  return (
    <div>
      <Navbar />
      <Intro />
      <Catalog />
      <Discaunts />
      <Products />
      <News />
      <Cards />
      <Service />
      <Footer />
    </div>
  );
}

export default App;
