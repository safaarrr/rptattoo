import { reviews } from "@/data/reviews";
export default function Reviews() {
  return (
    <>
<section className="light" id="reviews"><div className="wrap">
<h2>Reviews</h2>
<div className="revs">{reviews.map((r) => (<div className="rev" key={r.style}><div className="st" role="img" aria-label="5 out of 5 stars">★★★★★</div><p>{r.text}</p><div><b>{r.name}</b><em className="rs">★★★★★</em><span>{r.style}</span></div></div>))}</div>
<p className="note">These are sample reviews. Replace them with real client reviews and names before you launch.</p>
<form className="rf" id="rf" noValidate>
<h3>Leave a review</h3>
<div className="rfg">
<label>Your name<input id="rn" type="text" maxLength={40} autoComplete="name" placeholder="Your name" /></label>
<label>Tattoo style<select id="rs"><option>Blackwork</option><option>Fine line</option><option>Realism</option><option>Lettering</option><option>Traditional</option><option>Cover-up</option><option>Other</option></select></label>
</div>
<div className="rfr" role="radiogroup" aria-label="Your rating"><span>Your rating</span><div id="rstars"><button type="button" role="radio" aria-checked="false" aria-label="1 star" data-v="1">★</button><button type="button" role="radio" aria-checked="false" aria-label="2 stars" data-v="2">★</button><button type="button" role="radio" aria-checked="false" aria-label="3 stars" data-v="3">★</button><button type="button" role="radio" aria-checked="false" aria-label="4 stars" data-v="4">★</button><button type="button" role="radio" aria-checked="false" aria-label="5 stars" data-v="5">★</button></div></div>
<label>Your review<textarea id="rt" rows={4} maxLength={500} placeholder="Tell us about your experience"></textarea></label>
<p className="rfe" id="rfe" role="alert"></p>
<button className="btn" type="submit">Post review</button>
</form>
</div></section>
    </>
  );
}
