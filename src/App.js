import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import "./App.css";
import About from './components/About/About/About';
import Blog from './components/Blog/Blog/Blog';
import Contact from './components/Contact/Contact/Contact';
import Home from "./components/Home/Home/Home";
import Sidebar from './components/Sidebar/Sidebar';
import Social from './components/Social/Social';
import Work from './components/Work/Work/Work';
import ScrollToTop from './ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Sidebar></Sidebar>
      <Social></Social>
      <Switch>
        <Route exact path="/">
          <Home></Home>
        </Route>
        <Route path="/blog">
          <Blog></Blog>
        </Route>
        <Route path="/work">
          <Work></Work>
        </Route>
        <Route path="/about">
          <About></About>
        </Route>
        <Route path="/contact">
          <Contact></Contact>
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
