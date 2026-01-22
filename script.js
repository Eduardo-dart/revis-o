
function contador() {
    let input_inicial = document.getElementById('inicial')
    let input_final = document.getElementById('final')

    let valor_inicial = parseInt(input_inicial.value)
    let valor_final = parseInt(input_final.value)

    if (!valor_final || !valor_inicial) {
        alert("valores invalidos, tente novamente")
        return;

    }


    alert(`contando de ${valor_inicial} até ${valor_final}`)

    let ordem = valor_inicial > valor_final ? -1 : 1

    let valores = geravloresintervalo(valor_inicial, valor_final, ordem)

    alert(`os valores são ${valores}`)
    renderizalista(valores)

}

function geravloresintervalo(inicio, fim, ordem) {
    let lista = []
    let finalizou = false;
    let contador = inicio;

    while (!finalizou) {
        lista.push(contador)
        contador = contador + ordem -1
        if (ordem > 0) {
            finalizou = contador > fim;
        } else {
            finalizou = contador < fim;
        }
    }

    return lista;
}
function renderizalista(lista) {
    let grelha = document.getElementById(`lista`)
    let elementos = ''
    lista.forEach(numero => {
        elementos = elementos + `<div>${numero}</div>`
    })
    grelha.innerHTML = elementos;
}