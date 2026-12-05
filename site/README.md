# Site do Omni Presenter

A página de divulgação em português usa React. O build pré-renderiza o HTML para hospedagem estática. No navegador, o React ativa a troca de capturas e o fundo animado.

No terminal, entre na pasta `site/` e sirva a versão gerada.

```sh
python3 -m http.server 4174 --bind 127.0.0.1
```

Abra http://127.0.0.1:4174. Após editar os componentes em `src/`, gere a página novamente:

```sh
npm ci
npm run build
```

Para publicar em hospedagem estática, inclua `index.html`, `styles.css`, `demo.css`, `share.jpg` e a pasta `assets/`. Configure a URL absoluta de `og:image` em `src/template.html` antes do build. Para destacar uma nova versão, atualize `src/Downloads.jsx` e confira os nomes dos pacotes na release.

As capturas e o logo vêm de `assets/` na raiz do projeto. A fonte Instrument Sans é distribuída sob a SIL Open Font License, incluída em `assets/instrument-sans-OFL.txt`.

O topo usa [Light Rays, do React Bits](https://www.reactbits.dev/backgrounds/light-rays), incorporado a partir do [código-fonte original](https://github.com/DavidHDev/react-bits/tree/37f53df7efb61238b0fea9ea8be74e3cce62b959/src/content/Backgrounds/LightRays). O efeito carrega em telas largas quando o visitante permite animações. O gradiente CSS serve de fundo nas demais situações.

A animação de entrada e o destaque de palavras na seção de fluxo usam os módulos da Taste Skill.

A demonstração no topo usa as cores e os raios de borda de `src/ui/theme.rs`. Os três ícones do repertório vêm de `assets/fonts/custom-icons.ttf` na raiz do projeto e são distribuídos no site como um subconjunto WOFF.

Também usamos [Click Spark](https://www.reactbits.dev/animations/click-spark) para sinalizar o envio da prévia ao vivo e [Pixel Transition](https://www.reactbits.dev/animations/pixel-transition) para alternar entre as capturas e seus detalhes. Os componentes vêm da mesma revisão do React Bits usada pelo Light Rays. A integração controla o disparo do Click Spark e aciona o Pixel Transition por um botão acessível.
