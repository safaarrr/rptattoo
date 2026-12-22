import { about } from "@/data/about";
export default function About() {
  return (
    <>
<section className="light" id="about" style={{"borderTop": "2px solid #000"}}><div className="wrap own"><div><h2>About RP</h2><p className="lead" style={{"color": "#555"}}>{about.lead}</p><a className="btn" href="#book">Book a slot</a></div><div className="facts">{about.facts.map((f) => (<div className="fact" key={f.title}><b>{f.title}</b><span>{f.text}</span></div>))}</div></div></section>
    </>
  );
}
