import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container pt-5 mt-5">
      <div className="row mt-5">
        <div className="col-5 p-4">
          <img src={imageURL} />
        </div>

        <div className="col-2"></div>
        <div className="col-5 p-5">
          <h1>{productName}</h1>
          <p className="p-2 text-muted " style={{ lineHeight: "25px" }}>
            {productDescription}
          </p>

          <div>
            <a href={tryDemo} style={{ textDecoration: "none" }}>
              Try Demo <i class="fa-solid fa-arrow-right"></i>
            </a>

            <a
              href={learnMore}
              style={{ marginLeft: "100px", textDecoration: "none" }}
            >
              {" "}
              Learn More <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>

          <div className="mt-4">
            <a href={googlePlay}>
              <img src="/Imgs/googlePlayBadge (1).svg" />
            </a>
            <a href={appStore} style={{ marginLeft: "50px" }}>
              {" "}
              <img src="/Imgs/appstoreBadge (1).svg" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
