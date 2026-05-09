class Serie {
    constructor(id, url, name, language, genres, image) {
        this.id = id
        this.url = url
        this.name = name
        this.language = language
        this.genres = genres
        this.image = image
    }

    toJsonString() {
        return JSON.stringify(this)
    }

    static createFromJsonString(stringJson) {
        const obj = JSON.parse(stringJson)
        return new Serie(obj.id, obj.url, obj.name, obj.language, obj.genres, obj.image)
    }

    static guardarSerie(serie) {
        const SeriesGuardadas = JSON.parse(localStorage.getItem("seriesGuardadas")) || [];
        console.log(SeriesGuardadas);

        const existe = SeriesGuardadas.find(s => s.id === serie.id);

        if (!existe) {
            SeriesGuardadas.push(serie);
            localStorage.setItem("seriesGuardadas", JSON.stringify(SeriesGuardadas))
        } else alert("esta serie ya esta guardada.")
    }

    createHtmlElement() {
        
        const div = document.createElement("div");
        div.classList.add('div-target')

        const title = document.createElement("h3");
        title.textContent = this.name

        const language = document.createElement("p");
        language.textContent = this.language

        const genres = document.createElement("p");
        genres.textContent = this.genres

        const image = document.createElement("img");
        image.src = this.image;
        image.addEventListener("click", () => {
            window.open(image.src, "_blank")
        })

        const btnSave = document.createElement("button");
        btnSave.textContent = "guardar";
        btnSave.addEventListener("click", () => {
            Serie.guardarSerie(this)
        })

        div.appendChild(title)
        div.appendChild(language)
        div.appendChild(genres)
        div.appendChild(image)
        div.appendChild(btnSave)
        
        return div;
    }
}

const pepe = new Serie("a", "b", "c", "d", "e", "f")
const mirarPepe = pepe.toJsonString()
console.log(mirarPepe.toUpperCase());

const obj = Serie.createFromJsonString(mirarPepe)
console.log(obj);
