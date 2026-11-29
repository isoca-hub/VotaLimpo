(() => {
  const antigo = document.getElementById("formulario-contato");

  if (!antigo) return;

  const form = antigo.cloneNode(true);
  antigo.replaceWith(form);

  const status = form.querySelector("#status-formulario");
  const botao = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async evento => {
    evento.preventDefault();

    const dados = new FormData(form);

    botao.disabled = true;
    botao.textContent = "Enviando...";
    status.textContent = "";

    try {
      const resposta = await fetch(
        "https://formspree.io/f/mwlojapq",
        {
          method: "POST",
          body: dados,
          headers: {
            Accept: "application/json"
          }
        }
      );

      if (resposta.ok) {
        status.textContent =
          "Mensagem enviada com sucesso! Obrigado pelo contato.";

        status.style.color = "#15803d";

        form.reset();
      } else {
        status.textContent =
          "Não foi possível enviar a mensagem. Tente novamente.";

        status.style.color = "#dc2626";
      }

    } catch (erro) {
      status.textContent =
        "Erro de conexão. Tente novamente.";

      status.style.color = "#dc2626";

    } finally {
      botao.disabled = false;
      botao.textContent = "Enviar mensagem";
    }
  });
})();
