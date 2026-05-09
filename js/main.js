const series = document.querySelector("#series");
const btnSiguiente = document.querySelector("#siguiente")
const btnAnterior = document.querySelector("#anterior")
let count = 1;

async function traerSeisSeries(count){
    series.replaceChildren()

    for(let i = 0; i < 6; i++){
        let id = i + count
        const response = await fetch(`https://api.tvmaze.com/shows/${id}`)
        const data = await response.json()
        console.log(data);

        const imagenUrl = data.image ? data.image.medium : "";

        const targetas = new Serie(
            data.id,
            data.url,
            data.name,
            data.language,
            data.genres,
            imagenUrl
        )

        const targetHTML = targetas.createHtmlElement()
        series.appendChild(targetHTML)
    }
}

function paginaSiguiente() {
    count += 6
    traerSeisSeries(count)
}

function paginaAnterior(){
    if(count > 1){
        count -= 6
        traerSeisSeries(count)
    } else alert("No hay series anteriores.")
}

btnSiguiente.addEventListener("click", paginaSiguiente)
btnAnterior.addEventListener("click", paginaAnterior)

traerSeisSeries(count);