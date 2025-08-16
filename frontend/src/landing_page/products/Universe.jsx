function Universe() {
  const items = [
    { img: "media/images/smallcaseLogo.png", text: "Thematic investment platform", size: { width: "120px", height: "auto" } },
    { img: "media/images/streakLogo.png", text: "Algo & strategy platform", size: { width: "150px", height: "auto" } },
    { img: "media/images/sensibullLogo.svg", text: "Options trading platform", size: { width: "110px", height: "auto" } },
    { img: "media/images/zerodhaFundhouse.png", text: "Asset management", size: { width: "140px", height: "auto" } },
    { img: "media/images/goldenpiLogo.png", text: "Bonds trading platform", size: { width: "130px", height: "auto" } },
    { img: "media/images/dittoLogo.png", text: "Insurance", size: { width: "100px", height: "auto" } },
  ];

  return (
    <div className="container mt-5">
      <div className="text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      {/* Grid */}
      <div className="row text-center">
        {items.map((item, index) => (
          <div className="col-12 col-sm-6 col-md-4 p-3 mt-5" key={index}>
            <img
              src={item.img}
              alt={item.text}
              style={{ ...item.size, objectFit: "contain" }}
            />
            <p className="text-small text-muted">{item.text}</p>
          </div>
        ))}
      </div>

      {/* Signup button */}
      <div className="text-center mt-4 mb-5">
        <button className="p-2 btn btn-primary fs-5" style={{ width: "200px" }}>
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;
