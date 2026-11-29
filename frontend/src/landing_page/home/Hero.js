import React from "react";

function Hero() {
  return (
    <div className="container p-5 mb-5">
      <div className="row" style={{ textAlign: "center" }}>
        <img
          src="/Imgs/homeHero (1).png"
          alt="Hero Image"
          style={{ width: "100%" }}
        />
        <h1 className="mt-5">Invest in everything</h1>
        <p>
          Online platform to invest in stocks, derivatives, mutual funds, and
          more
        </p>
        <a href="/signup">
          <button
            className="p-3  btn btn-primary fs-5 mb-5"
            style={{ width: "20%", margin: "0 auto" }}
          >
            Signup now
          </button>
        </a>
      </div>
    </div>
  );
}

export default Hero;
