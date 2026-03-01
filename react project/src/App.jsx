import { useState } from 'react'
import Logo from '../img/images.jpg'
import Images from "./image"
import Element from "./app"
import './App.css'

function App() {

  const [movies, setMovies] = useState(Element)

  function getPicture(e) {
    const value = e.target.value.toLowerCase()

    const filtered = Element.filter(movie =>
      movie.title.toLowerCase().includes(value)
    )

    setMovies(filtered)
  }

  return (
    <main className='background-image'>
      <header>
        <img src={Logo} className='logo' alt="logo" />
      </header>

      <section className='header'>
        <div className='center-controls'>
          <button>Popular Movies</button>

          <input
            onChange={getPicture}
            type="text"
            placeholder='Search...'
          />
        </div>
      </section>

      <section className='image-section'>
        {movies.map(movie => (
          <Images key={movie.id} {...movie} />
        ))}
      </section>
    </main>
  )
}

export default App