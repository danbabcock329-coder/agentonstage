import Icon, { categoryIcon } from "./Icons";
import { categoryGel } from "@/lib/visual";

export default function QuickFacts({
  category, categoryHref, difficulty, tools, labels, protocols, ports, snippets, testedOn, rig,
}: {
  category: string;
  categoryHref: string;
  difficulty: string;
  tools: string[];
  labels?: string[];
  protocols: string[];
  ports: string[];
  snippets: string[];
  testedOn?: string;
  rig?: string;
}) {
  return (
    <aside className="facts" aria-label="Quick facts" data-gel={categoryGel(category)}>
      <h2>Quick facts</h2>
      <dl>
        <div>
          <dt>Category</dt>
          <dd><a className="tag" href={categoryHref}><Icon name={categoryIcon(category)} size={14} />{category}</a></dd>
        </div>
        <div>
          <dt>Difficulty</dt>
          <dd><a className="tag" href={`/?level=${encodeURIComponent(difficulty)}`}>{difficulty}</a></dd>
        </div>
        {protocols.length > 0 && (
          <div>
            <dt>Protocol</dt>
            <dd className="chips">{protocols.map((name) => <a className="tag proto" key={name} href={`/?protocol=${encodeURIComponent(name)}`}>{name}</a>)}</dd>
          </div>
        )}
        {ports.length > 0 && (
          <div>
            <dt>Port</dt>
            <dd className="chips">{ports.map((port) => <a className="tag port" key={port} href={`/?q=${encodeURIComponent(port)}`}>:{port}</a>)}</dd>
          </div>
        )}
        {snippets.length > 0 && (
          <div>
            <dt>On the wire</dt>
            <dd>{snippets.map((snippet) => <code key={snippet}>{snippet}</code>)}</dd>
          </div>
        )}
        <div>
          <dt>Tools</dt>
          <dd className="chips">{tools.map((tool) => <a className="tag" key={tool} href={`/?q=${encodeURIComponent(tool)}`}>{tool}</a>)}</dd>
        </div>
        {(labels || []).length > 0 && (
          <div>
            <dt>Label</dt>
            <dd className="chips">{labels!.map((label) => <span className={`tag label ${label === "Experimental" ? "experimental" : "commercial"}`} key={label}>{label}</span>)}</dd>
          </div>
        )}
        {testedOn && (
          <div>
            <dt>Rig test</dt>
            <dd>Tested {testedOn}{rig ? ` on ${rig}` : ""}. <a href="/tested">All rig tests</a></dd>
          </div>
        )}
      </dl>
    </aside>
  );
}
