// Datos de ejemplo
const libros = [
    { titulo: "Cien Años de Soledad", autor: "Gabriel García Márquez" },
    { titulo: "El Quijote", autor: "Miguel de Cervantes" },
    { titulo: "La Odisea", autor: "Homero" },
    { titulo: "1984", autor: "George Orwell" },
    { titulo: "El Principito", autor: "Antoine de Saint-Exupéry" }
];

const librosContainer = document.getElementById("libros-container");
const searchInput = document.getElementById("search");
const btnExplorar = document.getElementById("btn-explorar");

// Mostrar libros en el catálogo
function mostrarLibros(filtro = "") {
    librosContainer.innerHTML = "";
    libros
        .filter(libro => libro.titulo.toLowerCase().includes(filtro.toLowerCase()))
        .forEach(libro => {
            const div = document.createElement("div");
            div.classList.add("libro");
            div.innerHTML = `<h3>${libro.titulo}</h3><p>${libro.autor}</p>`;
            librosContainer.appendChild(div);
        });
}

mostrarLibros();

// Filtro de búsqueda
searchInput.addEventListener("input", () => {
    mostrarLibros(searchInput.value);
});

// Botón de explorar
btnExplorar.addEventListener("click", () => {
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
});

// Gestión de préstamos
const prestamoForm = document.getElementById("prestamo-form");
const listaPrestamos = document.getElementById("lista-prestamos");

prestamoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const usuario = prestamoForm[0].value;
    const libro = prestamoForm[1].value;

    if(usuario && libro) {
        const li = document.createElement("li");
        li.textContent = `${usuario} ha tomado prestado "${libro}"`;
        listaPrestamos.appendChild(li);
        prestamoForm.reset();
    }
});
