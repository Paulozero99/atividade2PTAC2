import { useState, useEffect } from "react"
 
export default function ContadorEfeito() {
    const [contador, setContador] = useState(0)
 
    // roda na primeira renderização e sempre que "contador" mudar
    useEffect(() => {
        console.log("Contador atualizado para:", contador)
    }, [contador])
 
    return (
        <div>
            <p>Valor: {contador}</p>
            <button onClick={() => setContador(c => c - 1)}>-</button>
            <button onClick={() => setContador(c => c + 1)}>+</button>
        </div>
    )
}
 