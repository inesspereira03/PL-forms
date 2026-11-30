# PL-forms — Formulários HTML, CSS e JavaScript

Autora: Inês Pereira. Disciplina: Sistemas de Informação em Rede.

## Abrir

Execute `python3 -m http.server 8000` nesta pasta e abra http://localhost:8000.
É necessário um servidor HTTP para carregar `loc.json` através de Fetch.

## Etapas

- `Part1`: estrutura sem estilos, campos semânticos, validação HTML e países do JSON.
- `Part2`: CSS responsivo, foco visível e estados de validação.
- `Part3`: validação JavaScript com mensagens por campo e confirmação local.

Os branches preservam cada etapa. A versão final é publicada a partir de `Part3`.

## Regras

Todos os campos são obrigatórios, exceto o tratamento. O email deve ter domínio com ponto; o código postal segue `1234-567`; o cartão tem 13–19 algarismos; a validade aceita o mês atual ou futuro; deve ser selecionado um tipo de cartão e aceite o termo. Os nomes e a morada não aceitam apenas espaços. O seletor carrega os códigos `alpha-2` do JSON original e permite repetir o carregamento em caso de falha.

Não existe backend nem pagamento: a submissão é intercetada e os dados não são transmitidos, persistidos ou escritos na consola. Utilize dados fictícios.

## Testar manualmente

1. Submeter vazio: mensagens e foco no primeiro campo inválido.
2. Testar email incorreto, código postal sem hífen, cartão curto/com letras, validade passada e termos não aceites.
3. Preencher com dados fictícios válidos: confirmação sem navegação ou envio.
4. Corrigir campos inválidos e verificar que os erros desaparecem.
5. Verificar navegação por teclado e largura de 375 px.

## Origem e entrega

Template e dados: https://github.com/SIR2627/PL-forms. Enunciado preservado em `ENUNCIADO.md`; slides e imagens originais mantidos.
O enunciado contém a gralha `difer`; foi utilizado o atributo HTML correto `defer`.
A entrega no Moodle ainda depende da indicação do professor. Publicação no GitHub não constitui submissão no Moodle.

## Links

- Código: https://github.com/inesspereira03/PL-forms
- Site previsto no GitHub Pages: https://inesspereira03.github.io/PL-forms/

## Verificação

Testado em Chrome com Playwright: submissão vazia, dados válidos, nomes em branco, email/código postal/cartão/validade inválidos, termos obrigatórios, carregamento de países e recuperação após falha de rede. Sem overflow horizontal a 375 px ou erros JavaScript.
