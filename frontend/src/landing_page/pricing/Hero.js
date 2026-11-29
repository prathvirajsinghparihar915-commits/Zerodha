import React from "react";

function Hero() {
  return (
    <>
      <div className="container">
        <div className="row text-center mt-5">
          <h1>Charges</h1>
          <p className="mb-5">List of all charges and taxes</p>
        </div>
        <div
          className="Price mt-5"
          style={{ display: "flex", justifyContent: "space-evenly" }}
        >
          <div className="pricing" style={{ display: "inline-block" }}>
            <img src="/Imgs/pricing0 (1).svg" style={{ height: "200px" }} />
            <h1 className="fs-3">Free equity delivery</h1>
            <p className="text-muted">
              All equity delivery investments (NSE, BSE),<br></br> are
              absolutely free — ₹ 0 brokerage.
            </p>
          </div>
          <div className="price2" style={{ display: "inline-block" }}>
            <img
              src="/Imgs/intradayTrades (1).svg"
              style={{ height: "200px" }}
            />

            <h1 className="fs-3">Intraday and F&O trades</h1>
            <p className="text-muted">
              Flat ₹ 20 or 0.03% (whichever is lower) per <br></br>executed
              order on intraday trades across <br></br>equity, currency, and
              commodity trades. Flat <br></br>₹20 on all option trades.
            </p>
          </div>
          <div className="price3 " style={{ display: "inline-block" }}>
            <img src="/Imgs/pricing0 (1).svg" style={{ height: "200px" }} />
            <h1 className="fs-3">Free direct MF</h1>
            <p className="text-muted">
              All direct mutual fund investments are <br></br>absolutely free —
              ₹ 0 commissions & DP <br></br>charges.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
