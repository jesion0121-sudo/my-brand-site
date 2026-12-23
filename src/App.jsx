
import './App.css'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Identity from './components/sections/Identity'
import Projects from './components/sections/Projects'
import Recruit from './components/sections/Recruit'
import Review from './components/sections/Review'
import Collection from './components/sections/Collection'

function App() {

  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <About/>
        <Identity />
        <Collection />
        <Projects/>
        <Recruit/>
        <Review/>
      </main>
      <Footer/>
    </>
  )
}

export default App
