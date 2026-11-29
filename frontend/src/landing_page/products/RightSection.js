import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container mt-5">
      <div className="row ">
        <div className="col-5 p-5 mt-5">
          <h1 className="p-3">{productName}</h1>
          <p className="p-3 text-muted" style={{ lineHeight: "25px" }}>
            {" "}
            {productDescription}
          </p>
          <a
            href={learnMore}
            style={{ marginLeft: "15px", textDecoration: "none" }}
          >
            {" "}
            Learn More <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
        <div className="col-1"></div>
        <div className="col-6">
          <img src={imageURL} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
