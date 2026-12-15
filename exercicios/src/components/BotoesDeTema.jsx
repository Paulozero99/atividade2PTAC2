// Filho que só dispara: recebe o valor atual e a função de atualização
export default function BotoesDeTema({ tema, aoEscolher }) {
    return (
        <div>
            <button onClick={() => aoEscolher("claro")} disabled={tema === "claro"}>
                Claro
            </button>
            <button onClick={() => aoEscolher("escuro")} disabled={tema === "escuro"}>
                Escuro
            </button>
        </div>
    )
}
 