import React from "react";

function Brokerage() {
  return (
    <>
      <div className="container ">
        <div className="row text-muted">
          <h1 className="mt-5 mb-5 fs-3">Charges explained</h1>
          <div className="col-6 fs-6">
            <h3 className="fs-6">Securities/Commodities transaction tax</h3>
            <p>
              Tax by the government when transacting on the exchanges. Charged
              as above on both buy <br></br>and sell sides when trading equity
              delivery. Charged only on selling side when trading <br></br>
              intraday or on F&O.
              <br></br>
              When trading at Zerodha, STT/CTT can be a lot more than the
              brokerage we charge.<br></br> Important to keep a tab.
            </p>
            <h3 className="fs-6">Transaction/Turnover Charges</h3>
            <p>
              Charged by exchanges (NSE, BSE, MCX) on the value of your
              transactions.<br></br>
              BSE has revised transaction charges in XC, XD, XT, Z and ZP groups
              to ₹10,000 per crore <br></br>w.e.f 01.01.2016. (XC and XD groups
              have been merged into a new group X w.e.f 01.12.2017)<br></br>
              BSE has revised transaction charges in SS and ST groups to
              ₹1,00,000 per crore of gross<br></br> turnover.<br></br>
              BSE has revised transaction charges for group A, B and other non
              exclusive scrips <br></br>(non-exclusive scrips from group E, F,
              FC, G, GC, W, T) at ₹375 per crore of turnover on flat rate
              <br></br> basis w.e.f. December 1, 2022.<br></br>
              BSE has revised transaction charges in M, MT, TS and MS groups to
              ₹275 per crore of gross<br></br> turnover.
            </p>
            <h3 className="fs-6">Call & trade</h3>
            <p>
              Additional charges of ₹50 per order for orders placed through a
              dealer at Zerodha including <br></br>auto square off orders.
            </p>
          </div>
          <div className="col-6 text-muted fs-6">
            <h3 className="fs-6">GST</h3>
            <p>
              Tax levied by the government on the services rendered. 18% of (
              brokerage + SEBI charges + transaction charges)
            </p>
            <h3 className="fs-6">DP (Depository participant) charges</h3>
            <p>
              ₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is
              charged on the trading account ledger when stocks are<br></br>{" "}
              sold, irrespective of quantity.<br></br>
              Female demat account holders (as first holder) will enjoy a
              discount of ₹0.25 per transaction on the CDSL fee.<br></br>
              Debit transactions of mutual funds & bonds get an additional
              discount of ₹0.25 on the CDSL fee.
            </p>
            <h3 className="fs-6">AMC (Account maintenance charges)</h3>
            <p>
              Free for the first year on all new resident individual accounts.
              <br></br>
              For BSDA demat account: Zero charges if the holding value is less
              than ₹4,00,000. To learn more about BSDA, Click here<br></br>
              For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly
              (90 days). To learn more about AMC, Click here<br></br>
            </p>

            <h3 className="fs-6">Corporate action order charges</h3>

            <p>
              ₹20 plus GST will be charged for OFS / buyback / takeover /
              delisting orders placed through Console.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Brokerage;
