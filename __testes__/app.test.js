const { buscarFilme } = require('./app');

const API_KEY_TESTE = "AQ.Ab8RN6KvxLvuA28S-5Yyon1_w2ZbMfjBiqndc2ir7XApw-sKVg";

// Mock básico para o ambiente do Jest não quebrar com elementos de tela
global.document = {
  getElementById: jest.fn().mockReturnValue({ value: "Ficção Científica", innerText: "" })
};
global.alert = jest.fn();
global.fetch = jest.fn().mockImplementation(() =>
  Promise.resolve({
    json: () => Promise.resolve({
      candidates: [{ content: { parts: [{ text: "Filme recomendado pelo Oscar." }] } }]
    })
  })
);

// TESTE 1: Validar se a busca bloqueia campos vazios
test('Deve validar o campo de busca antes de enviar', async () => {
  document.getElementById.mockReturnValueOnce({ value: "" }); // Força campo vazio
  await buscarFilme();
  expect(global.alert).toHaveBeenCalledWith("Por favor, digite um tema, ator ou diretor.");
});

// TESTE 2: Validar o recebimento da resposta da IA
test('Deve atualizar a tela com a resposta do Gemini', async () => {
  const mockDiv = { value: "Ficção Científica", innerText: "" };
  document.getElementById.mockReturnValue(mockDiv);
  
  await buscarFilme();
  
  // Verifica se o texto da IA foi injetado na div de resposta
  expect(mockDiv.innerText).toContain("Filme recomendado pelo Oscar.");
});