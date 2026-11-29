import React from "react";

function Univers() {
  return (
    <div className="container mt-5">
      <div className="row text-center mt-5 text-muted">
        <h1>The Zerodha Universe</h1>
        <p className="mt-4">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <img
            src="/Imgs/zerodhaFundhouse (1).png"
            style={{ height: "55px", width: "200px" }}
          />
          <p className="text-small text-light-grey pt-4">
            Our asset management venture<br></br>
            that is creating simple and transparent index<br></br>
            funds to help you save for your goals
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="/Imgs/sensibullLogo (1).svg"
            style={{ height: "55px", width: "200px" }}
          />
          <p className="text-small text-light-grey pt-4">
            Options trading platform that lets you <br></br>create strategies,
            analyze positions, and examine<br></br> data points like open
            interest, FII/DII, and more.
          </p>
        </div>
        <br></br>
        <div className="col-4 p-3 mt-5">
          <img
            src="https://zerodha.com/static/images/partners/tijori.svg"
            style={{ height: "55px", width: "200px" }}
          />
          <p className="text-small text-light-grey pt-4">
            Systematic trading platform<br></br> that allows you to create and
            backtest<br></br>
            strategies without coding.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="/Imgs/streakLogo (1).png"
            style={{ height: "55px", width: "200px" }}
          />
          <p className="text-small text-light-grey pt-4">
            Thematic investing platform <br></br>that helps you invest in
            diversified<br></br>
            baskets of stocks or ETFs
          </p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="/Imgs/smallcaseLogo (1).png"
            style={{ height: "55px", width: "200px" }}
          />
          <p className="text-small text-light-grey pt-4">
            Investment research platform <br></br>that offers detailed insights
            on stocks,<br></br> sectors, supply chains, and more.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="/Imgs/dittoLogo (1).png"
            style={{ height: "55px", width: "200px" }}
          />
          <p className="text-small text-light-grey pt-4">
            Personalized advice on life <br></br>and health insurance. No spam{" "}
            <br></br>and no mis-selling.
          </p>
        </div>
        <button
          className="p-3  btn btn-primary fs-5 mb-5 pt-6 mt-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup now
        </button>
      </div>
    </div>
  );
}

export default Univers;
