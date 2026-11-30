// O JSON fornecido utiliza "alpha-2", não "iso_code".
async function loadCountries() {
 const select = document.getElementById('loc');
 const error = document.getElementById('loc-error');
 const retry = document.getElementById('retry');
 select.replaceChildren(new Option('A carregar países…', ''));
 retry.hidden = true;
 try {
  const response = await fetch('loc.json');
  if (!response.ok) throw new Error('Falha ao carregar países');
  const countries = await response.json();
  select.replaceChildren(new Option('Selecione o país', ''));
  countries.forEach(country => select.add(new Option(country.name, country['alpha-2'])));
  error.textContent = '';
 } catch {
  select.replaceChildren(new Option('Países indisponíveis', ''));
  error.textContent = 'Não foi possível carregar os países. Tente novamente.';
  retry.hidden = false;
 }
}
document.getElementById('retry').addEventListener('click', loadCountries);
loadCountries();
