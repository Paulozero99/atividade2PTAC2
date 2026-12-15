import Cronometro from "./components/Cronometro"
import BuscaCep from "./components/BuscaCep"
import ContadorEfeito from "./components/ContadorEfeito"
import BotaoTema from "./components/BotaoTema"
import TextoTema from "./components/TextoTema"
import AtalhoSalvar from "./components/AtalhoSalvar"
 
export default function App() {
    return (
        <div>
            <h2>Exercício 1 - Cronômetro</h2>
            <Cronometro />
 
            <h2>Exercício 2 - Buscar CEP</h2>
            <BuscaCep />
 
            <h2>Exercício 3 - Contador com useEffect</h2>
            <ContadorEfeito />
 
            <h2>Exercício 4 - Tema via Observer</h2>
            <BotaoTema />
            <TextoTema />
 
            <h2>Exercício 5 - Atalho de teclado</h2>
            <AtalhoSalvar />
        </div>
    )
}
 