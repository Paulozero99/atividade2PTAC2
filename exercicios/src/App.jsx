import Notificacao from "./components/Notificacao"
import SeletorDeTema from "./components/SeletorDeTema"
import { rotuloDoStatus } from "./utils/statusPedido"
 
export default function App() {
    return (
        <div>
            <h2>Exercício 1 - Notificações</h2>
            <Notificacao mensagens={[]} />
            <Notificacao mensagens={["Olá"]} />
            <Notificacao mensagens={["Olá", "Pedido enviado", "Nova mensagem"]} />
 
            <h2>Exercício 2 - Status do pedido</h2>
            <p>{rotuloDoStatus("entregue")}</p>
            <p>{rotuloDoStatus("atrasado")}</p>
            <p>{rotuloDoStatus("em_transito")}</p>
            <p>{rotuloDoStatus("qualquer_coisa")}</p>
 
            <h2>Exercício 3 - Lifting state up</h2>
            <SeletorDeTema />
        </div>
    )
}