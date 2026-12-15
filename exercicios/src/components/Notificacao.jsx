export default function Notificacao({ mensagens }) {
    if (mensagens.length === 0) {
        return <p>Nenhuma notificação nova.</p>
    }
 
    const quantidade = mensagens.length
 
    return (
        <p>
            Você tem {quantidade} {quantidade === 1 ? "notificação nova" : "notificações novas"}.
        </p>
    )
}