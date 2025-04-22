import React from "react";

export const TryUs = () => {
  return (
    <section
      id="demo"
      className="text-center"
      style={{ padding: "80px 0", backgroundColor: "#282c4d" }}
    >
      <div className="container">
        <h2>🚀 Try TickerStats Now</h2>
        <p>Click below to test our live relative valuation engine.</p>

        <a href="/demo" className="btn btn-custom btn-lg" style={{ marginTop: "30px" }}>
          Try Now
        </a><br></br><br></br><br></br><br></br>

        <h2>Video Tutorial</h2>
        <iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/8A2BuTbux2I?si=YXbVeujD9UhTaqEJ&cc_load_policy=1&cc_lang_pref=en"
  title="YouTube video player"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
/>

      </div>
    </section>
  );
};
