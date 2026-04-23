   // ====== Carregar componente Header ======
    async function loadComponent(id, file) {
      const el = document.getElementById(id);
      const res = await fetch(file);
      el.innerHTML = await res.text();
    }
    loadComponent("app-header", "html/components/header.html");
   
    // ====== Mostrar/Ocultar senha ======
    const btnTogglePass = document.getElementById("btnTogglePass");
    const passwordInput = document.getElementById("password");
    btnTogglePass.addEventListener("click", () => {
      const isPass = passwordInput.type === "password";
      passwordInput.type = isPass ? "text" : "password";
      btnTogglePass.innerHTML = isPass
        ? '<i class="bi bi-eye-slash"></i>'
        : '<i class="bi bi-eye"></i>';
    });

 
 // ====== Carregar componente Footer ======
    async function loadComponent(id, file) {
      const el = document.getElementById(id);
      const res = await fetch(file);
      el.innerHTML = await res.text();
    }
    loadComponent("app-footer", "html/components/footer.html");