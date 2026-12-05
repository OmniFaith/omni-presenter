const version = '0.8.4-alpha';
const releases = 'https://github.com/OmniFaith/omni-presenter/releases';
const packageBase = `${releases}/download/v${version}/omni-presenter-v${version}`;

const platforms = [
  {
    name: 'Linux',
    format: 'AppImage',
    packages: [
      ['Baixar x64', 'x86_64-unknown-linux-gnu.AppImage'],
      ['Baixar ARM64', 'aarch64-unknown-linux-gnu.AppImage'],
    ],
  },
  {
    name: 'macOS',
    format: 'Arquivo compactado',
    packages: [
      ['Baixar para Apple Silicon', 'aarch64-apple-darwin.tar.gz'],
      ['Baixar para Intel', 'x86_64-apple-darwin.tar.gz'],
    ],
  },
  {
    name: 'Windows',
    format: 'Instalador',
    packages: [
      ['Baixar x64', 'x86_64-pc-windows-msvc-setup.exe'],
      ['Baixar ARM64', 'aarch64-pc-windows-msvc-setup.exe'],
    ],
  },
];

export default function Downloads() {
  return (
    <section className="downloads" id="baixar">
      <div className="wrap">
        <p className="eyebrow">Versão {version.replace('-', ' ')}</p>
        <h2>Baixe para seu computador.</h2>
        <p className="intro">Escolha o pacote para seu sistema. A lista de versões também oferece formatos portáteis, Flatpak e somas de verificação.</p>
        <div className="download-grid">
          {platforms.map(({ name, format, packages }) => (
            <article className="platform" key={name}>
              <h3>{name}</h3>
              <p>{format}</p>
              {packages.map(([label, filename]) => (
                <a href={`${packageBase}-${filename}`} key={filename}>
                  {label} <span aria-hidden="true">↓</span>
                </a>
              ))}
            </article>
          ))}
        </div>
        <a className="release-link" href={releases}>Ver todas as versões <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
