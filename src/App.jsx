import React from "react"
import { useState, useEffect } from "react"
import Header from "./components/Header"
import PokemonCard from "./components/PokemonCard"
import { pokemons } from "./data/pokemons"
import "./App.css"

function App() {
  
  const [busca, setBusca] = useState("")

  return (
    <React.Fragment>
      <Header />
      <div className="busca">
        <input 
          type="text" 
          placeholder="Busca Pokémon..."
          value={busca}
          onChange = {(e) => setBusca(e.target)}
        />
      </div>
      <main className = "grid">
        {
          pokemons.map ((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              id={pokemon.id}
              nome={pokemon.nome}
              tipo={pokemon.tipo}
            />
          ))
        }
      </main>
    </React.Fragment>
  )
}

export default App