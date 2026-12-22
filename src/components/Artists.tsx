import { artists } from "@/data/artists";
export default function Artists() {
  return (
    <>
<section className="light" id="artists"><div className="wrap">
<h2>The artists</h2>
<p className="lead" style={{"color": "#555"}}>Each artist has a specialty. We’ll match you to the right one.</p>
<div className="artists">{artists.map((a) => (<div className="card" key={a.initial}><div className="ph">{a.initial}</div><h3>{a.name}</h3><p>{a.bio}</p></div>))}</div>
</div></section>
    </>
  );
}
