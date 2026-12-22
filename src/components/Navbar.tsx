export default function Navbar() {
  return (
    <>
<header><div className="wrap">
<a href="#top" aria-label="RP Tattoo Studio home"><img src="/images/image-4.png" alt="RP logo" /></a>
<nav className="pn" id="pn" aria-label="Main"><ul><li><a href="#top"><i className="f"></i><span className="a">Home</span><span className="b" aria-hidden="true">Home</span></a></li><li><a href="#about"><i className="f"></i><span className="a">About</span><span className="b" aria-hidden="true">About</span></a></li><li><a href="#work"><i className="f"></i><span className="a">Works</span><span className="b" aria-hidden="true">Works</span></a></li><li><a href="#reviews"><i className="f"></i><span className="a">Reviews</span><span className="b" aria-hidden="true">Reviews</span></a></li><li><a href="#location"><i className="f"></i><span className="a">Location</span><span className="b" aria-hidden="true">Location</span></a></li><li><a href="#contact"><i className="f"></i><span className="a">Contact us</span><span className="b" aria-hidden="true">Contact us</span></a></li><li><a href="#book"><i className="f"></i><span className="a">Book a slot</span><span className="b" aria-hidden="true">Book a slot</span></a></li></ul><span className="dot"></span></nav>
<button className="mb" id="mb" type="button" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button>
<div className="soc">
<a className="ig" href="https://www.instagram.com/rptattoo/" target="_blank" rel="noopener" aria-label="RP Tattoo Studio on Instagram"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="8" y="8" width="16" height="16" rx="4.6" fill="none" stroke="#fff" strokeWidth="1.9" /><circle cx="16" cy="16" r="3.7" fill="none" stroke="#fff" strokeWidth="1.9" /><circle cx="20.7" cy="11.3" r="1.1" fill="#fff" /></svg></a>
<a className="fb" href="https://www.facebook.com/rptattoo" target="_blank" rel="noopener" aria-label="RP Tattoo Studio on Facebook"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M17.6 25.5v-8.1h2.7l.5-3.3h-3.2v-2.1c0-.9.4-1.7 1.8-1.7h1.5V7.5s-1.3-.2-2.7-.2c-2.8 0-4.6 1.7-4.6 4.7v2.1H10.7v3.3h2.9v8.1z" /></svg></a>
</div>
</div><div className="pnm" id="pnm"><a href="#top">Home</a><a href="#about">About</a><a href="#work">Works</a><a href="#reviews">Reviews</a><a href="#location">Location</a><a href="#contact">Contact us</a><a href="#book">Book a slot</a></div></header>
    </>
  );
}
