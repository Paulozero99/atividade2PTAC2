import { useState } from "react"
 
export default function BuscaCep() {
    const [cep, setCep] = useState("")
    const [endereco, setEndereco] = useState(null)
    const [carregando, setCarregando] = useState(false)
    const [erro, setErro] = useState(null)
 
    async function buscar() {
        const apenasNumeros = cep.replace(/\D/g, "")
 
        if (apenasNumeros.length !== 8) {
            setErro("CEP inválido: digite 8 números.")
            setEndereco(null)
            return
        }
 
        setCarregando(true)
        setErro(null)
        setEndereco(null)
 
        try {
            const resposta = await fetch(`https://viacep.com.br/ws/${apenasNumeros}/json/`)
            if (!resposta.ok) throw new Error("Falha ao consultar o ViaCEP.")
 
            const dados = await resposta.json()
            if (dados.erro) throw new Error("CEP não encontrado.")
 
            setEndereco(dados)
        } catch (e) {
            setErro(e.message)
        } finally {
            setCarregando(false)
        }
    }
 
    return (
        <div>
            <input
                value={cep}
                onChange={e => setCep(e.target.value)}
                placeholder="Digite o CEP"
                maxLength={9}
            />
            <button onClick={buscar} disabled={carregando}>
                Buscar
            </button>
 
            {carregando && <p>Carregando...</p>}
            {erro && <p>{erro}</p>}
            {endereco && (
                <ul>
                    <li>Logradouro: {endereco.logradouro}</li>
                    <li>Bairro: {endereco.bairro}</li>
                    <li>Cidade: {endereco.localidade}</li>
                    <li>UF: {endereco.uf}</li>
                </ul>
            )}
        </div>
    )
}
 