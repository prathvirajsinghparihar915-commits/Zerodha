import React from "react";

function Hero() {
  return (
    <>
      <section className="container-fluid" id="supportHero">
        <div className="p-3 " id="supportWraper">
          <h4 style={{ fontWeight: "400" }}>Support Portal</h4>
          <a href="" style={{ marginRight: "390px" }}>
            Track Ticket
          </a>
        </div>
        <div className="row p-3" style={{ marginLeft: "140px" }}>
          <div className="col-6">
            <h1 className="fs-3 mb-4" style={{ fontWeight: "400" }}>
              Search for an answer help topics <br></br>to create a ticket
            </h1>
            <input
              id="supportInput"
              type="text"
              placeholder="Eg: how do i activate F&O, why getting rejected"
            />
            <br></br>
            <a href="">Track account opening</a> &nbsp;&nbsp;
            <a href="">Track segment activation</a>&nbsp;&nbsp;
            <a href="">Intraday</a>
            <br></br>
            <a href="">margins</a>&nbsp;&nbsp;
            <a href="">Kite user manual</a>
          </div>
          <div className="col-6">
            <h1
              className="fs-3"
              style={{ fontWeight: "400", marginLeft: "18px" }}
            >
              Featured
            </h1>
            <ol>
              <li className="mb-2">
                <a href=""> Current Takeovers and Delisting - January 2024</a>
              </li>
              <li>
                {" "}
                <a href="">Latest Intraday leverages - MIS & CO</a>
              </li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
<h1>Hero</h1>;
