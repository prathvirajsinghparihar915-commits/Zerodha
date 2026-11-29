import React from "react";

function Team() {
  return (
    <div className="main">
      <div className="container">
        <div className="row ">
          <h1 className="text-center fs-4">People</h1>
          <div className="col-6 d-flex flex-column align-items-center mt-5 ">
            <img
              src="/Imgs/nithinKamath (1).jpg"
              alt="Nithin Kamath"
              className="rounded-circle p-5 "
              width={400}
            />

            <h5 className="text-center">Nithin Kamath</h5>
            <p className="text-center">Founder, CEO</p>
          </div>
          <div
            className="col-6 "
            style={{
              lineHeight: "1.7",
              fontWeight: "400",
              marginTop: "100px",
            }}
          >
            <p>
              Nithin bootstrapped and founded Zerodha in 2010 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              Zerodha has changed the landscape of the Indian broking industry.
            </p>
            <p>
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC).
            </p>
            <p>Playing basketball is his zen.</p>
            <p>
              Connect on &nbsp;
              <a href="" style={{ textDecoration: "none" }}>
                Homepage
              </a>
              &nbsp;/
              <a href="" style={{ textDecoration: "none" }}>
                {" "}
                TradingQnA
              </a>
              &nbsp;/
              <a href="" style={{ textDecoration: "none" }}>
                {" "}
                Twitter
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Team;
