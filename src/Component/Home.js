import React from 'react'
import "./Banner.css";

export function Banner() {
  return (
    <div>
    <div className="banner">
      <div className="red-bg">
        <h2>PREMIUM QUALITY</h2>
        <h1>AFFORDABLE PRICES</h1>
      </div>

      <div className="products">
        <img src="https://www.pikpng.com/pngl/m/221-2214727_wholemeal-wheat-flour-wholemeal-wheat-flour-suppliers-5.png" alt="atta" />
        <img src="https://www.nicepng.com/png/detail/981-9812912_red-label-tea-500gm.png" alt="tea" />
        <img src="https://toppng.com/uploads/preview/maggi-png-pics-11538608269ecoc0o1zrk.png" alt="maggi" />
        <img src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9zdGF0aWMvZmlsZXMvd2Vic2l0ZS8yMDIzLTAyL3JtNjIxLWVsZW1lbnQtMjUxLnBuZw.png" alt="grocery" />
      </div>
    </div>
    <div style={{backgroundColor:"rgb(245, 222, 191)"}}/>
    </div>
  );
}

export default Banner;
