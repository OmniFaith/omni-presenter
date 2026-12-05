import PresentationDemo from './PresentationDemo.jsx';
import Workflow from './Workflow.jsx';
import Downloads from './Downloads.jsx';

function Brand() {
  return (
    <a className="brand" href="#top"><img src="assets/logo.png" width="36" height="36" alt="" />Omni Presenter</a>
  );
}

function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Brand />
        <nav aria-label="Navegação principal">
          <a className="nav-link" href="#fluxo">Como funciona</a>
          <a className="nav-link" href="https://github.com/OmniFaith/omni-presenter/blob/main/docs/README.md">Documentação</a>
          <a className="nav-download" href="#baixar">Downloads <span aria-hidden="true">↘</span></a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" data-enter>
      <div className="wrap hero-wrap">
        <div className="hero-copy">
          <div>
            <p className="eyebrow">Software livre para igrejas</p>
            <h1>O próximo slide,<br /> <em>antes de ir ao vivo.</em></h1>
          </div>
          <div>
            <p className="intro">Letras, Bíblia, imagens e vídeos no mesmo repertório. Confira o próximo item na prévia enquanto a saída ao vivo continua no telão.</p>
            <div className="actions">
              <a className="button button--primary" href="#baixar">Baixar Omni Presenter <span aria-hidden="true">↓</span></a>
              <a className="button button--secondary" href="#fluxo">Conhecer o aplicativo <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
        <PresentationDemo />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="closing">
      <div className="wrap footer-inner">
        <Brand />
        <nav aria-label="Links do projeto">
          <a href="https://github.com/OmniFaith/omni-presenter">GitHub</a>
          <a href="https://discord.gg/ttUAyhRkF">Discord</a>
          <a href="https://github.com/OmniFaith/omni-presenter/blob/main/docs/README.md">Documentação</a>
          <a href="https://github.com/OmniFaith/omni-presenter/blob/main/LICENSE">Licença MIT</a>
        </nav>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Workflow />
        <Downloads />
      </main>
      <Footer />
    </>
  );
}
