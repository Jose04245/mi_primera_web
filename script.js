// script.js
function cerrarSesion() {
  localStorage.removeItem("usuarioLogueado");
    window.location.href = "login.html";
    }

    function validarLogin(evento) {
      evento.preventDefault();
        const user = document.getElementById("username").value;
          const pass = document.getElementById("password").value;

            if (user === "jose" && pass === "carreto2025") {
                localStorage.setItem("usuarioLogueado", "jose");
                    window.location.href = "rutinas.html";
                      } else 
                      document.getElementById("loginForm").addEventListener("submit", validarLogin);

                        }
                        }
                        // <script src="script.js"></script>