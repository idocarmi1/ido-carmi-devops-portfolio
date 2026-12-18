import { useEffect, useRef, useState } from "react";

const pipelineStages = ["Install", "Test", "Build", "Docker Build", "Deploy Simulation"];
const automationSteps = ["Business assessment", "Rule-based recommendation", "Implementation roadmap"];
const sampleTasks = [
  ["Summarize lecture 4", "Studies", "In progress", "active"],
  ["Send résumé", "Work", "Open", "open"],
  ["Review syllabus", "Studies", "Completed", "done"],
];
// TokenLab's "counterproductive" example, encoded with gpt-tokenizer 3.4.0.
const tokens = [["counter", 32128], ["productive", 54187]];

function Pipeline({ t }) {
  const figure = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.45 });
    observer.observe(figure.current);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="project-visual pipeline-visual" ref={figure} data-visible={visible}>
      <figcaption>Jenkins <span aria-hidden="true">/</span> CI/CD</figcaption>
      <ol className="pipeline-stages" role="list">
        {pipelineStages.map((stage, index) => (
          <li key={stage} style={{ "--step": index }}>
            <span className="pipeline-node" aria-hidden="true" />
            <span>{t(stage)}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Automation({ t }) {
  return (
    <figure className="project-visual automation-visual">
      <figcaption>{t("Advisory flow simulation")}</figcaption>
      <ol className="automation-steps" role="list">
        {automationSteps.map((step, index) => (
          <li key={step}>
            <span aria-hidden="true">0{index + 1}</span>
            {t(step)}
          </li>
        ))}
      </ol>
    </figure>
  );
}

function TaskPreview({ t }) {
  return (
    <figure className="project-visual tasks-visual">
      <figcaption>{t("Sample task list")}</figcaption>
      <ul className="task-preview-list" role="list">
        {sampleTasks.map(([title, category, status, state]) => (
          <li key={title}>
            <span className="task-preview-icon" data-state={state} aria-hidden="true" />
            <span>
              <strong>{t(title)}</strong>
              <small>{t(category)}</small>
            </span>
            <span className="task-preview-status" data-state={state}>{t(status)}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

function TokenPreview({ t }) {
  return (
    <figure className="project-visual tokens-visual">
      <figcaption>{t("Subword tokenization")} <bdi>BPE · cl100k_base</bdi></figcaption>
      <div className="token-example" dir="ltr">
        <code>counterproductive</code>
        <span className="token-connector" aria-hidden="true" />
        <ul className="token-pieces" role="list" aria-label={t("Tokens and IDs")}>
          {tokens.map(([piece, id]) => (
            <li key={id}><code>{piece}</code><small>ID {id}</small></li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

function BrowserPreview({ t }) {
  return (
    <figure className="project-visual browser-visual">
      <figcaption>{t("Portfolio home page preview")}</figcaption>
      <div className="browser-preview-frame">
        <div className="browser-preview-bar" dir="ltr" aria-hidden="true">
          <span /><span /><span />
        </div>
        <img
          src="/images/portfolio-home-preview.webp"
          width="720"
          height="400"
          loading="lazy"
          decoding="async"
          alt={t("Portfolio hero with Ido Carmi’s portrait and featured project")}
        />
      </div>
    </figure>
  );
}

const visuals = {
  "devsecops-ci-cd-pipeline": Pipeline,
  "ai-business-automation-advisor": Automation,
  "studentcoach-app": TaskPreview,
  "tokenlab-ai-course": TokenPreview,
  "ido-carmi-devops-portfolio": BrowserPreview,
};

export default function ProjectVisual({ projectId, t }) {
  const Visual = visuals[projectId];
  return Visual ? <Visual t={t} /> : null;
}
