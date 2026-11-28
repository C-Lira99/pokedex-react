import {useState} from "react"
 
function PokemonCard({id, nome, tipo}) {

const [curtido, setCurtido] = useState(false)

    const imagem = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`

    function alterarCurtida () {
        setCurtido(!curtido)
    }

    return(
        <article className="card">
            <img src={imagem} alt={nome} />
            <span className="card">{id}</span>
            <h2 className="nome">{nome}</h2>
            <span className="tipo">{tipo}</span>
            <button onClick={alterarCurtida}>
                { curtido ? <img src="src/assets/heart.svg" alt="heart" /> 
                :
                <img src="src/assets/Heart_broken.svg" alt="heart broken" />}
            </button>
            
        </article>   
    )
}

export default PokemonCard
