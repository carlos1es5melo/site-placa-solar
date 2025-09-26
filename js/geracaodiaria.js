// Energia solar gerada por dia = potencia * radiacaoRegiao

let resposta = document.getElementById('resposta')

function principal(){
    
/*     let potencia = 305, radiacaoRegiao = 3.1 */

    let potencia = Number(document.getElementById('potencia').value)
    let radiacaoRegiao = Number(document.getElementById('radiacaoRegiao').value)
    producaoDiaria = potencia * radiacaoRegiao / 1000

    console.log(`Sua produção diária é de ${producaoDiaria} kWh`)

    resposta.innerHTML = ``
    resposta.innerHTML += `Sua produção diária é de ${producaoDiaria} kWh`
    
}
