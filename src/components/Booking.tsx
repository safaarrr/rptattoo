export default function Booking() {
  return (
    <>
<section className="light" id="book"><div className="wrap">
<h2>Book a consultation</h2>
<p className="lead" style={{"color": "#555"}}>Fill this in and it opens WhatsApp with your request ready to send. You must be 18 or older.</p>
<form id="f" noValidate>
<div className="nm"><div className="ti" role="radiogroup" aria-label="Title"><label className="opt"><input className="sr" type="radio" name="ti" defaultValue="Mr" required defaultChecked /><span>Mr</span></label><label className="opt"><input className="sr" type="radio" name="ti" defaultValue="Mrs" /><span>Mrs</span></label></div><input id="n" required autoComplete="name" placeholder="Your full name" aria-label="Your name" /></div>
<label className="full">Phone number<input id="p" type="tel" required autoComplete="tel" placeholder="+91 98765 43210" /></label>
<fieldset className="fs"><legend>Choose a style</legend><div className="sg2" id="sg2"></div></fieldset>
<fieldset className="fs"><legend>Placement on the body</legend><div className="chips" id="pls"></div></fieldset>
<fieldset className="fs"><legend>Size</legend><div className="szw"><div className="szf" aria-hidden="true"><div className="szb" id="szb"></div></div><div className="szr" id="szr"></div></div></fieldset>
<fieldset className="fs"><legend>Preferred date</legend><div className="cal"><div className="ch"><button type="button" id="cp" aria-label="Previous month">‹</button><b id="cm"></b><button type="button" id="cn" aria-label="Next month">›</button></div><div className="cw" aria-hidden="true"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div><div className="cd" id="cd"></div></div><p className="dsel" id="dsel" aria-live="polite">No date selected</p></fieldset>
<label className="full">Your idea<textarea id="i" rows={4} placeholder="Describe it or mention a reference"></textarea></label>
<div className="full"><button className="btn" type="button" id="go">Send on WhatsApp</button></div>
</form>
</div></section>
    </>
  );
}
