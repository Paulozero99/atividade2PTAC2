import { useState, useEffect } from "react"
 
export default function AtalhoSalvar() {
    const [salvando, setSalvando] = useState(false)
 
    useEffect(() => {
        let timer
 
        function aoPressionar(event) {
            if (event.key === "s") {
                setSalvando(true)
                clearTimeout(timer)
                timer = setTimeout(() => setSalvando(false), 1000)
            }
        }
 
        window.addEventListener("keydown", aoPressionar)
 
        // cleanup: remove o listener e o timer pendente
        return () => {
            window.removeEventListener("keydown", aoPressionar)
            clearTimeout(timer)
        }
    }, [])
 
    return (
        <div>
            <p>Pressione "s" para salvar</p>
            {salvando && <p>Salvando...</p>}
        </div>
    )
}
 