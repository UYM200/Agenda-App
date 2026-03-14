// Tema claro/oscuro
let tema = localStorage.getItem("tema") || "claro"

function aplicarTema() {
  if (tema === "oscuro") {
    document.body.classList.add("dark")
  } else {
    document.body.classList.remove("dark")
  }
}

aplicarTema()
