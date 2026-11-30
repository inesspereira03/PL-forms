# PL-forms

Atividade de formulários de Sistemas de Informação em Rede.

Inês Pereira — n.º 33201.

## Partes

- Part1: criação do formulário HTML com dados pessoais, morada, pagamento e termos. A lista de países é carregada do ficheiro `loc.json`.
- Part2: aplicação de CSS com base no exemplo do professor, com adaptação ao telemóvel e destaque dos campos selecionados.
- Part3: validação dos campos obrigatórios, email, código postal, cartão, validade e termos. As mensagens de erro aparecem junto dos campos.

O formulário tem os campos indicados nas instruções escritas. O tratamento é opcional. O código postal tem o formato 1234-567 e o número do cartão aceita 13 a 19 algarismos.

## Executar

Na pasta do projeto, executar:

```sh
python3 -m http.server 8000
```

Abrir http://localhost:8000. É necessário usar um servidor para carregar o ficheiro loc.json.

Usar dados fictícios. Este exercício não envia dados nem realiza pagamentos.

## Links

Código: https://github.com/inesspereira03/PL-forms/tree/Part3

Site: https://inesspereira03.github.io/PL-forms/

- Parte 1: https://inesspereira03.github.io/PL-forms/Part1/
- Parte 2: https://inesspereira03.github.io/PL-forms/Part2/
- Parte 3: https://inesspereira03.github.io/PL-forms/Part3/

Os branches Part1, Part2 e Part3 guardam as etapas do trabalho. O branch gh-pages reúne cópias dessas versões para as disponibilizar no mesmo site.

Enunciado original em ENUNCIADO.md. Template: https://github.com/SIR2627/PL-forms
