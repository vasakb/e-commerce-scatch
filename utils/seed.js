const productModel = require("../models/product.js");
const ownerModel = require("../models/owner-model.js");

const defaultProducts = [
  {
    "_id": "6a75d7a4677866164c3df25b",
    "name": "mantashafashion",
    "image": "8d5a57a7e1a46acc128281a5.png",
    "box1image": "9f8a8c6ed18969cb48c47148.png",
    "box2image": "96c9ed99d57a013015da82fd.png",
    "box3image": "8de62e719cb96411c406bf82.png",
    "box4image": "7156c1105768062aaa77e760.png",
    "price": 3500,
    "discount": 12,
    "bgcolor": "#fefefe",
    "panelcolor": "#333",
    "textcolor": "#888"
  },
  {
    "_id": "6a75d7d4677866164c3df25c",
    "name": "KF bags",
    "image": "8ba911106b915e23262cb140.jpeg",
    "box1image": "f1534afa3e5309d1d8f4222e.jpeg",
    "box2image": "ac82a76fdab8269860274d51.png",
    "box3image": "8bf0a25be5ea7982997292f1.png",
    "box4image": "f2c0a5916f5893c7569bce74.png",
    "price": 4000,
    "discount": 10,
    "bgcolor": "#fefefe",
    "panelcolor": "#333",
    "textcolor": "#888"
  },
  {
    "_id": "6a75e89d677866164c3df25d",
    "name": "Women Marks",
    "image": "7822b8f75240f9c6ff00ca25.png",
    "box1image": "e47804c696bde233d357ac6f.png",
    "box2image": "fb1bce8d5cd122af31f02b10.png",
    "box3image": "fbc01661f300cf8b1ba09984.png",
    "box4image": "e608f7f9b447bbb03f27ee12.png",
    "price": 3800,
    "discount": 10,
    "bgcolor": "#fefefe",
    "panelcolor": "#333",
    "textcolor": "#888"
  },
  {
    "_id": "6a75e9bc677866164c3df25e",
    "name": "crafterd",
    "image": "e738966a7c2f1946842c6fa1.png",
    "box1image": "e883bfb1769d1fc86eec49b0.png",
    "box2image": "542b9dfb0453b50bac0cb0d6.png",
    "box3image": "9c32ea114ed08b6620657740.png",
    "box4image": "32396a55d3c2f1542fb0e155.png",
    "price": 4500,
    "discount": 7,
    "bgcolor": "#fefefe",
    "panelcolor": "#333",
    "textcolor": "#888"
  },
  {
    "_id": "6a75ea5e677866164c3df25f",
    "name": "satchel",
    "image": "9966171a6bae2e51e01e890b.png",
    "box1image": "2d70947dc4f75e03720762e3.png",
    "box2image": "dacea2a343e647475262b1d1.png",
    "box3image": "f96ee8f396a3ff854f812153.png",
    "box4image": "ec018068bbb23fa9b995eb76.png",
    "price": 5000,
    "discount": 2,
    "bgcolor": "#fefefe",
    "panelcolor": "#333",
    "textcolor": "#888"
  },
  {
    "_id": "6a760c2a677866164c3df260",
    "name": "ishhaara",
    "image": "677e2a5faa747fe059452593.png",
    "box1image": "4f850b4dcfc91dcb7f6ada3d.png",
    "box2image": "5d0098aec852f8eb89316603.png",
    "box3image": "1085d024f9b6d11bae854fa9.png",
    "box4image": "9eb1b177d286a09fa430bd8b.png",
    "price": 6000,
    "discount": 12,
    "bgcolor": "#fefefe",
    "panelcolor": "#333",
    "textcolor": "#888"
  },
  {
    "_id": "6a76138b677866164c3df261",
    "name": "Tote bag",
    "image": "8403e09c21a1e010db333f50.png",
    "box1image": "1ee7c23d9387c2cc3e438afd.png",
    "box2image": "a8868b352659b79fae7d609c.png",
    "box3image": "01a6a24d5bc0abfa907c659a.png",
    "box4image": "9e16c7eca0beee1185ca5dfc.png",
    "price": 4500,
    "discount": 13,
    "bgcolor": "#fefefe",
    "panelcolor": "#333",
    "textcolor": "#888"
  },
  {
    "_id": "6a761432677866164c3df262",
    "name": "Million Mount",
    "image": "1441d86859fe2e2330d6ff25.png",
    "box1image": "da143dddd8f556d9b1533796.png",
    "box2image": "b536d892510a7dee1fee0fb4.png",
    "box3image": "c344b234bbe70baa647b5539.png",
    "box4image": "81bac79125c389cef530e47f.png",
    "price": 3600,
    "discount": 18,
    "bgcolor": "#fefefe",
    "panelcolor": "#333",
    "textcolor": "#888"
  },
  {
    "_id": "6a76151d677866164c3df263",
    "name": "Brown PU Leather",
    "image": "03acf1a4db299aa6564ade03.png",
    "box1image": "05ed5b56c8ed6b9847d55cf3.png",
    "box2image": "a547e146ea4df4844b173e23.png",
    "box3image": "5d6fd6374020e5eb405e7863.png",
    "box4image": "b5f2de48e2b0b0bed6878b59.png",
    "price": 2300,
    "discount": 10,
    "bgcolor": "#fefefe",
    "panelcolor": "#333",
    "textcolor": "#888"
  }
];

const defaultOwner = {
  "_id": "6a70ddb4f74253c785bc4926",
  "fullname": "akshara",
  "email": "aksharaguru123@gmail.com",
  "password": "$2b$10$kOJAxvRe2SfF5l765XBTKu/ofUJQzLRh6v5dEHTCKgppcNxkFnYyi",
  "products": defaultProducts.map(p => p._id),
  "gstno": 124373
};

async function autoSeedDatabase() {
  try {
    const productCount = await productModel.countDocuments();
    if (productCount === 0) {
      console.log("Database has 0 products. Auto-seeding initial products...");
      await productModel.insertMany(defaultProducts);
      console.log("Successfully seeded 9 products into the database!");
    }

    const ownerCount = await ownerModel.countDocuments();
    if (ownerCount === 0) {
      console.log("No owner found. Auto-seeding owner account...");
      await ownerModel.create(defaultOwner);
      console.log("Successfully seeded owner account!");
    }
  } catch (err) {
    console.error("Auto-seed error:", err.message);
  }
}

module.exports = autoSeedDatabase;
