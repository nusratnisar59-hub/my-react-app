import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import Navbar from './components/Navbar.js';
import Header from './components/Header.js';
import Footer from './components/Footer.js';
import Carousel from './components/carousel.js';

function App() {
  return (
    <div>
      <Navbar />
      <Header />
      <Carousel />
      <Footer />
    </div>
  );
}

export default App;
