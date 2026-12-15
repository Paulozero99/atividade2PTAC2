// Filho que só exibe: recebe o tema e mostra
export default function Previa({ tema }) {
    const estilo = {
        padding: "16px",
        marginTop: "12px",
        background: tema === "escuro" ? "#222" : "#fff",
        color: tema === "escuro" ? "#fff" : "#222",
        border: "1px solid #888",
    }
 
    return (
        <div style={estilo}>
            <p>Tema atual: {tema}</p>
        </div>
    )
}