import { FaStar, FaStarHalfStroke, FaRegStar } from "react-icons/fa6";
import "./ecom.css";

const productsData = [
  {
    productImage:
      "https://img.drz.lazcdn.com/g/kf/S18e48c63a1dc4bb2bbf4ea8fcd5f2ff83.jpg_400x400q80.jpg_.avif",
    productName: "BURNOUT.PK NEW TRENDY SUMMER...",
    productPrice: "RS.444",
    discount: "-44%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 42,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/91c4daf8379264a41356357c6d923d41.jpg_400x400q80.jpg_.avif",
    productName: "Orignal P47 Wireless Headset Bluetooth...",
    productPrice: "RS.749",
    discount: "-75%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 513,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/38e37d96c5babe9c2cf5b53d559eaccd.jpg_400x400q80.jpg_.avif",
    productName: "Toothpaste Dispenser With Tooth Brush Holder...",
    productPrice: "RS.349",
    discount: "-42%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 242,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/f0631055667c26ebaf56c568707041d9.jpg_400x400q80.jpg_.avif",
    productName: "Harry potter summer gym wear tracksuit Tshirt+sho...",
    productPrice: "RS.899",
    discount: "-24%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 24,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/1d2bc4546d74028cb745f1b2f8cc8a37.jpg_400x400q80.jpg_.avif",
    productName: "Washing Machine Cleaning Cube Tablet Deep Clean...",
    productPrice: "RS.199",
    discount: "-20%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 321,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/86453d3de6b8565432c2ff22a2a254f5.png_400x400q80.png_.avif",
    productName: "Pack Of 3 Amazing Necklace Deal For Men...",
    productPrice: "RS.88",
    discount: "-71%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 100,
  },

  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/177464172f442f1da4bc038a374e7ad9.jpg_400x400q80.jpg_.avif",
    productName: "Pack of 2 perfume Rich luxurious fragrance Edu...",
    productPrice: "RS.520",
    discount: "",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 654,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/b2a3b62676ebac6788a682d4bffadafd.jpg_400x400q80.jpg_.avif",
    productName: "10 Lac Rupees Saving Box 1,000,000 PKR Wooden...",
    productPrice: "RS.244",
    discount: "-70%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 111,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/3505df0e5d9fad9e1ce0eee9286369fb.png_400x400q80.png_.avif",
    productName: "Cieling Fan Covers Dustproof Fan Cover Wit...",
    productPrice: "RS.74",
    discount: "-1%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 565,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/e7cdb5467937a317aed2275b0f101e89.jpg_400x400q80.jpg_.avif",
    productName: "Mister Traders Brand Acrylic Golden Umrah...",
    productPrice: "RS.241",
    discount: "-70%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 2452,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/194f537ed56f22fd28b16d0bb603d77b.jpg_400x400q80.jpg_.avif",
    productName: "Mini Slim Smart Card Holder - Slim Smart Wall...",
    productPrice: "RS.145",
    discount: "-27%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 976,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/6c900123f2319871d800f4de3bccb86c.jpg_400x400q80.jpg_.avif",

    productName: "Original Men Ring Matte Black Titanium Stainless...",
    productPrice: "RS.82",
    discount: "-45%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 159,
  },
  // Today Work
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/e81b1afa699d83cf7adc843aea12d4bc.jpg_400x400q80.jpg_.avif",

    productName: "Best Leather Wallet For Men Stylish Leather Purs...",
    productPrice: "RS.549",
    discount: "-71%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 5010,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/dd85d6680c9830ecababc0e53031c7cc.png_400x400q80.png_.avif",

    productName: "Girls (7-14) & Women (S-XL) Soft Cotton Jersey...",
    productPrice: "RS.799",
    discount: "-60%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 120,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/8ebb49c32f8002d944b6ea5c9c0408a4.jpg_400x400q80.jpg_.avif",

    productName: "2 in 1 Electric Hair Straightner Curler...",
    productPrice: "RS.895",
    discount: "-36%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 699,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/63dda1a2861dcc81a31d23e80da70272.jpg_400x400q80.jpg_.avif",

    productName: "Newstyle Leaf Shape Soap Box Drain Soap...",
    productPrice: "RS.139",
    discount: "",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 999,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/b00e39db932875896cba278e424d9c2f.png_400x400q80.png_.avif",

    productName: "Moon Touch Lip & Chick Tint - 20ml - Natural...",
    productPrice: "RS.549",
    discount: "-45%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 344,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/g/kf/Sb672f941a4e04cfdb8aea3fb11dbc762I.jpg_400x400q80.jpg_.avif",

    productName: "Phone Silicone Suction Cup Holder...",
    productPrice: "RS.135",
    discount: "-46%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 393,
  },
];
console.log(productsData);

function ProductCard(props) {
  return (
    <>
      <a className="product" href="#">
        {" "}
        <div>
          <div className="image">
            <img src={props.productImage} alt="Products" />
          </div>
          <div className="description">
            <p className="productName">{props.productName}</p>
            <div className="price">
              <span>{props.productPrice}</span>
              <span>{props.discount}</span>
            </div>
            <div className="rating">
              <span>{props.productRating}</span>
              <div className="comments">({props.Comments})</div>
            </div>
          </div>
        </div>
      </a>
    </>
  );
}

function Ecom() {
  return (
    <>
      <h1>Just For You</h1>
      <div className="products">
        {productsData.map((product) => (
          <ProductCard {...product} />
        ))}
      </div>
    </>
  );
}

export default Ecom;
