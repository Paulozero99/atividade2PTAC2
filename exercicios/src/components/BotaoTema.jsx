import { useState } from "react"
import { eventBus } from "./eventBus"
 
// Emissor: não conhece o TextoTema, só avisa o eventBus
export default function BotaoTema() {
    const [tema, setTema] = useState("claro")
 
    function alternar() {
        const novo = tema === "claro" ? "escuro" : "claro"
        setTema(novo)
        eventBus.emit("tema-mudado", novo)
    }
 
    return <button onClick={alternar}>Alternar Tema</button>
}
 