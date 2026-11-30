// Mantém a validação HTML como alternativa caso o JavaScript esteja desativado.
const form = document.getElementById('myform');
const status = document.getElementById('status');
const fields = [...form.querySelectorAll('input[required], select[required]')];
form.noValidate = true;
let submitted = false;
const touched = new Set();
function validate(field) {
 field.setCustomValidity('');
 let message = '';
 if (field.type === 'radio') {
  if (!form.querySelector('input[name="cardType"]:checked')) message = 'Selecione um tipo de cartão.';
 } else if (field.type === 'checkbox' && !field.checked) message = 'É necessário aceitar os termos.';
 else if (!field.value.trim()) message = 'Preencha este campo.';
 else if (field.id === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(field.value)) message = 'Introduza um email válido, como nome@exemplo.pt.';
 else if (field.id === 'postal' && !/^[0-9]{4}-[0-9]{3}$/.test(field.value)) message = 'Use o formato 1234-567.';
 else if (field.id === 'cardNumber' && !/^[0-9]{13,19}$/.test(field.value)) message = 'Introduza entre 13 e 19 algarismos, sem espaços.';
 else if (field.id === 'expiry') {
  const now = new Date();
  const current = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  if (!/^[0-9]{4}-(0[1-9]|1[0-2])$/.test(field.value) || field.value < current) message = 'Escolha o mês atual ou um mês futuro.';
 }
 if (!message && !field.validity.valid) message = 'Verifique o valor introduzido.';
 field.setCustomValidity(message);
 field.setAttribute('aria-invalid', String(Boolean(message)));
 const key = field.type === 'radio' ? 'cardType' : field.id;
 document.getElementById(`${key}-error`).textContent = message;
 return !message;
}
function onEdit(field) {
 status.textContent = '';
 status.className = '';
 if (field.type === 'radio') fields.filter(f => f.type === 'radio').forEach(validate);
 else if (submitted || touched.has(field)) validate(field);
}
fields.forEach(field => {
 field.addEventListener('blur', () => { touched.add(field); validate(field); });
 field.addEventListener('input', () => onEdit(field));
 field.addEventListener('change', () => onEdit(field));
});
form.addEventListener('submit', event => {
 event.preventDefault();
 submitted = true;
 const invalid = fields.filter(field => !validate(field));
 if (invalid.length) {
  status.className = '';
  status.textContent = 'Verifique os campos assinalados antes de continuar.';
  invalid[0].focus();
 } else {
  status.className = 'success';
  status.textContent = 'Formulário validado com sucesso. Nenhum dado foi enviado ou guardado.';
  status.focus();
 }
});
