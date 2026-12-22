import { styles } from "@/data/styles";
export default function Styles() {
  return (
    <>
<section className="dark" id="styles"><div className="gl gl-r" aria-hidden="true"></div><div className="gl gl-l" aria-hidden="true"></div><div className="wrap">
<div className="hd"><span className="pill">6 styles</span>
<h2>{"Styles we "}<em>ink</em></h2>
<p className="lead">Not sure what you want? Bring a reference or an idea and we’ll draw it with you.</p></div>
<div className="styles">{styles.map((s, i) => (<div key={s.name}><span className="sgi" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.icon }} /></span><div className="tx"><h3>{s.name}</h3><p>{s.text}</p></div><span className="sgx" aria-hidden="true">{"0" + (i + 1)}</span></div>))}</div>
</div></section>
    </>
  );
}
