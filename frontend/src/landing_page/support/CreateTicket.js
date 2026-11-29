import React from "react";

function CreateTicket() {
  return (
    <>
      <div className="containersup">
        <div className="row p-5 mt-5 mb-5" id="Ticket">
          <h1 className="fs-4 mb-5 ">
            To create a ticket, select a relevant topic{" "}
          </h1>

          <div className="col-4">
            <h4 className="fs-5 text-muted mb-5">
              {" "}
              <i class="fa-solid fa-circle-plus"></i> Account Opening
            </h4>
            <a href="">Online Account Opening</a>
            <br></br>
            <a href="">Offline Account Opening</a>
            <br></br>
            <a href="">Company, Partnership and HUF Account Opening </a>
            <br></br>
            <a href="">NRI Account Opening</a>
            <br></br>
            <a href="">Charges at Zerodha</a>
            <br></br>
            <a href="">Zerodha IDFC FIRST Bank 3-in-1 Account</a>
            <br></br>
            <a href="">Getting Started</a>
          </div>
          <div className="col-4">
            <h4 className="fs-5 text-muted mb-5">
              <i class="fa-solid fa-user"></i> Your Zerodha Account
            </h4>
            <a href="">Login Credentials</a>
            <br></br>
            <a href="">Account Modification and Segment Addition</a>
            <br></br>
            <a href="">DP ID and bank details</a>
            <br></br>
            <a href="">Your Profile</a>
            <br></br>
            <a href="">Transfer and conversion of shares</a>
          </div>
          <div className="col-4">
            <h4 className="fs-5 text-muted mb-5">
              <i class="fa-solid fa-chart-column"></i> Your Zerodha Account
            </h4>
            <a href="">Margin/leverage, Product and Order Types</a>
            <br></br>
            <a href="">Kite Web and Mobile</a>
            <br></br>
            <a href="">Trading FAQs</a>
            <br></br>
            <a href="">Corporate Actions</a>
            <br></br>
            <a href="">Sentinel</a>
            <br></br>
            <a href="">Kite API</a>
            <br></br>
            <a href="">Pi and other platforms</a>
            <br></br>
            <a href="">Stockreports+</a>
            <br></br>
            <a href="">GTT</a>
          </div>
          <div className="col-4">
            <h4 className="fs-5 text-muted mb-5 mt-5">
              <i class="fa-sharp fa-regular fa-credit-card"></i> Funds
            </h4>
            <a href="">Adding Funds</a>
            <br></br>
            <a href="">Fund Withdrawal</a>
            <br></br>
            <a href="">eMandates</a>
            <br></br>
            <a href="">Adding Bank Accounts</a>
          </div>
          <div className="col-4">
            <h4 className="fs-5 text-muted mb-5 mt-5">
              <i class="fa-slab fa-regular fa-circle"></i> Console
            </h4>
            <a href="">Reports</a>
            <br></br>
            <a href="">Ledger</a>
            <br></br>
            <a href="">Portfolio</a>
            <br></br>
            <a href="">60 Day Challenge</a>
            <br></br>
            <a href="">IPO</a>
            <br></br>
            <a href="">Referral Program</a>
          </div>
          <div className="col-4">
            <h4 className="fs-5 text-muted mb-5 mt-5">
              <i class="fa-slab fa-regular fa-circle"></i> Coin
            </h4>
            <a href="">Understanding Mutual Funds</a>
            <br></br>
            <a href="">About Coin</a>
            <br></br>
            <a href="">Buying and Selling through Coin</a>
            <br></br>
            <a href="">Starting an SIP</a>
            <br></br>
            <a href="">Managing your Portfolio</a>
            <br></br>
            <a href="">Coin App</a>
            <br></br>
            <a href="">Moving to Coin</a>
            <br></br>
            <a href="">Government Securities</a>
          </div>
        </div>
      </div>
    </>
  );
}

export default CreateTicket;
