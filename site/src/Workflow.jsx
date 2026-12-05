import { useState } from 'react';
import PixelTransition from '../effects/PixelTransition.jsx';

const steps = [
  {
    id: 'workspace',
    title: 'Monte o repertório',
    description: 'Organize músicas, textos bíblicos, imagens e vídeos na biblioteca para reutilizar em cada evento.',
    image: { src: 'workspace', width: 1600, height: 988, alt: 'Biblioteca e repertório no painel do operador.' },
    detail: { src: 'library-detail', width: 900, height: 555, alt: 'Detalhe da biblioteca com as abas de conteúdo e a lista de músicas.' },
  },
  {
    id: 'preview',
    title: 'Confira na prévia',
    description: 'Veja a letra e o tema do próximo slide antes de substituir o conteúdo que já está no telão.',
    image: { src: 'workspace', width: 1600, height: 988, alt: 'Painel do operador com a prévia ao lado da letra.' },
    detail: { src: 'preview', width: 860, height: 427, alt: 'Detalhe da letra sobre o tema escolhido para projeção.' },
  },
  {
    id: 'settings',
    title: 'Envie para as telas',
    description: 'Use saídas físicas ou virtuais. Com o servidor web habilitado, a equipe pode operar a apresentação e usar o chat na rede local.',
    image: { src: 'settings', width: 1250, height: 772, alt: 'Configurações do Omni Presenter.' },
    detail: { src: 'outputs-detail', width: 1100, height: 761, alt: 'Detalhe das configurações de saída com dois monitores selecionados.' },
  },
];

function Capture({ image }) {
  const { src, ...attributes } = image;
  return <img src={`assets/${src}.webp`} loading="lazy" {...attributes} />;
}

function CaptureExplorer({ step }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="workflow-visual">
      <div className="capture-toolbar">
        <button
          type="button"
          aria-controls="workflow-capture"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Voltar à captura' : 'Ampliar detalhe'}
          <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
      </div>
      <div className="workflow-screen" id="workflow-capture" data-frame={step.id} data-visual>
        <PixelTransition
          firstContent={<Capture image={step.image} />}
          secondContent={<Capture image={step.detail} />}
          active={expanded}
          aspectRatio="1.62"
          pattern="wipe"
          pixelColor="#84abff"
          pixelAnimation="fade"
          gridSize={20}
          animationStepDuration={0.24}
        />
      </div>
    </div>
  );
}

export default function Workflow() {
  const [activeStep, setActiveStep] = useState(steps[0]);

  return (
    <section className="workflow" id="fluxo" data-moment="word-highlight">
      <div className="wrap">
        <p className="eyebrow">Dentro do Omni Presenter</p>
        <h2 className="mo-wh__text">Organize o repertório, confira a <strong>prévia</strong> e escolha para onde enviar a apresentação.</h2>
        <div className="workflow-grid">
          <div className="steps">
            {steps.map((step, index) => (
              <details
                key={step.id}
                name="fluxo"
                open={index === 0}
                onToggle={(event) => {
                  if (event.currentTarget.open) setActiveStep(step);
                }}
              >
                <summary><span className="step-index">{'0' + (index + 1)}</span> {step.title}</summary>
                <p>{step.description}</p>
              </details>
            ))}
          </div>
          <CaptureExplorer key={activeStep.id} step={activeStep} />
        </div>
      </div>
    </section>
  );
}
