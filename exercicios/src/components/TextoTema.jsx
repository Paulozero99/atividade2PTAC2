import { useState, useEffect } from "react"
import { eventBus } from "./eventBus"
 
// Receptor: assina o evento ao montar e cancela ao desmontar
export default function TextoTema() {
    const [tema, setTema] = useState("claro")
 
    useEffect(() => {
        const cancelar = eventBus.subscribe("tema-mudado", novo => setTema(novo))
        return cancelar
    }, [])
 
    const estilo = {
        padding: "12px",
        background: tema === "escuro" ? "#222" : "#fff",
        color: tema === "escuro" ? "#fff" : "#222",
        border: "1px solid #888",
    }
 
    return <p style={estilo}>Tema atual: {tema}</p>
}
 