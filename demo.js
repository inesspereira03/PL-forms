// Impede o envio de dados nesta demonstração estática.
document.getElementById('myform').addEventListener('submit', event => {
 event.preventDefault();
 document.getElementById('status').textContent = 'Formulário válido. Demonstração concluída: nenhum dado foi enviado.';
});
