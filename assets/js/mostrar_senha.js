  // validação bootstrap
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }

      const email = document.getElementById("email").value.trim();
      const senha = document.getElementById("password").value;
