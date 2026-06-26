const API_KEY = "AQ.Ab8RN6KvxLvuA28S-5Yyon1_w2ZbMfjBiqndc2ir7XApw-sKVg"; 

function buscarFilme() {
  const inputUsuario = document.getElementById("txtPrompt").value;
  
  if (inputUsuario.trim() === "") {
    alert("Por favor, digite um tema, ator ou diretor.");
    return;
  }
  
  const divResposta = document.getElementById("txtResposta");
  divResposta.innerHTML = "<em>Pesquisando nos arquivos da Academia...</em>";
  
  const promptPersonalizado = `Atue como um historiador especialista em cinema e na premiação do Oscar. O usuário pediu o tema: '${inputUsuario}'. Recomende um filme excelente vencedor do prêmio relacionado a isso. Em seguida, conte uma curiosidade de bastidores sobre a cerimônia em que este filme foi premiado. Formate a resposta de forma limpa, em parágrafos, sem usar asteriscos (**).`;  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;
  
  const payload = {
    contents: [{ parts: [{ text: promptPersonalizado }] }]
  };
  
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
  .then(response => response.json())
  .then(data => {
    if (data.error) {
      throw new Error(data.error.message);
    }
    
    const textoResposta = data.candidates[0].content.parts[0].text;
    divResposta.innerText = textoResposta;
  })
  .catch(error => {
    divResposta.innerText = "Falha de comunicação: " + error.message;
    console.error("Detalhes técnicos da recusa:", error);
  });
}
  
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
  .then(response => response.json())
  .then(data => {
    if (data.error) {
      throw new Error(data.error.message);
    }
    
    const textoResposta = data.candidates[0].content.parts[0].text;
    divResposta.innerText = textoResposta;
  })
  .catch(error => {
    divResposta.innerText = "Falha de comunicação: " + error.message;
    console.error("Detalhes técnicos da recusa:", error);
  });
  if (typeof module !== 'undefined' && module.exports) {
  module.exports = { buscarFilme };
}