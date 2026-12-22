import { steps } from "@/data/process";
export default function Process() {
  return (
    <>
<section className="dark" id="process" style={{"borderTop": "1px solid #2a2a2a"}}><div className="wrap">
<h2>How it works</h2>
<p className="lead">Four steps from idea to healed tattoo.</p>
<div className="gs" id="gs">{steps.map((s, i) => (<div className="g" tabIndex={0} key={s.title}><b>{i + 1}</b><h3>{s.title}</h3><p>{s.text}</p><i></i></div>))}</div>
</div></section>
    </>
  );
}
