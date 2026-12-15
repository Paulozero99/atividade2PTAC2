import { useState } from "react"
import BotoesDeTema from "./BotoesDeTema"
import Previa from "./Previa"
 
// Pai: é o único que guarda o estado (lifting state up)
export default function SeletorDeTema() {
    const [tema, setTema] = useState("claro")
 
    return (
        <div>
            <BotoesDeTema tema={tema} aoEscolher={setTema} />
            <Previa tema={tema} />
        </div>
    )
}