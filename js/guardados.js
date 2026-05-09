const SeriesGuardadasEnLocal = JSON.parse(localStorage.getItem("seriesGuardadas")) || [];
const btnOrdenarPorNombre = document.querySelector("#ord-name")
const btnOrdenarPorId = document.querySelector("#ord-id")
const series = document.querySelector("#series");

function traerSeriesDelLocal() {
    const tarjetasViejas = series.querySelectorAll('.div-target');
    tarjetasViejas.forEach(tarjeta => tarjeta.remove());

    if (SeriesGuardadasEnLocal.length === 0) {
        alert("No hay series guardadas en este momento")
        return;
    }

    SeriesGuardadasEnLocal.forEach(element => {
        const imagenUrl = element.image ? element.image : "";

        const targetasGuardadas = new Serie(
            element.id,
            element.url,
            element.name,
            element.language,
            element.genres,
            imagenUrl
        );

        const tarjetaHTML = targetasGuardadas.createHtmlElement();

        series.appendChild(tarjetaHTML);
    });
}

btnOrdenarPorId.addEventListener("click", () => {
    SeriesGuardadasEnLocal.sort((a, b) => {
        return a.id - b.id;
    })

    traerSeriesDelLocal();
})

btnOrdenarPorNombre.addEventListener("click", () => {
    SeriesGuardadasEnLocal.sort((a, b) => {
        return a.name.localeCompare(b.name);
    });
    
    traerSeriesDelLocal();
});

traerSeriesDelLocal();