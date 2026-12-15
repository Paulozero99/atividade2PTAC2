// Padrão Observer / Pub-Sub: criado UMA vez, fora dos componentes
export function criarEventBus() {
    const ouvintes = {}
 
    return {
        subscribe(evento, callback) {
            if (!ouvintes[evento]) ouvintes[evento] = []
            ouvintes[evento].push(callback)
 
            // devolve a função de cancelamento, para usar no cleanup do useEffect
            return () => {
                ouvintes[evento] = ouvintes[evento].filter(o => o !== callback)
            }
        },
        emit(evento, dado) {
            const lista = ouvintes[evento] || []
            lista.forEach(callback => callback(dado))
        },
    }
}
 
export const eventBus = criarEventBus()
 