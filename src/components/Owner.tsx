export default function Owner() {
  return (
    <>
      <section className="dark" id="owner">
        <div className="wrap own">
          <div>
            <h2>Meet the artist</h2>
            <p className="lead">The artist behind RP. Every consultation starts with a conversation, not a catalogue.</p>
            <a className="btn inv" href="#book">Book with RP</a>
          </div>
          <div className="lan">
            <div className="swing" id="lan">
              <div className="strap"></div>
              <div className="badge">
                <div className="pic">
                  <svg viewBox="0 0 100 100" aria-label="Artist photo placeholder">
                    <circle cx="50" cy="38" r="18" />
                    <path d="M10 100c0-26 18-38 40-38s40 12 40 38z" />
                  </svg>
                  <div className="photo" role="img" aria-label="Photo of the artist"></div>
                </div>
                <b>Artist name</b>
                <span>Founder and lead artist</span>
                <img alt="RP logo" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
