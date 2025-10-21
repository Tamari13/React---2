import React from 'react'
import ProductCard from './ProductCard';

const products = [
  {
    name: "2017 Falcon 8X",
    price: 170000000,
    image: 'https://d1vz9u29ljbvc9.cloudfront.net/35/35dd/35dd4697-e3cb-44d5-9840-2be0df5e317e.jpg',
    description: "Year: 2017, Make/Model: Dassault 8X Falcon, Serial Number: 402, Registration Number: TC-RMK, Power: Turbo Fans, Engines: 3 Engines, Flight Time: 3380. GB"
  },
  {
    name: "Villa in Layan",
    price: 4000000,
    image: 'https://conradproperties-1f861.kxcdn.com/uploads/properties/2306/phuket-luxury-villas-for-sale-in-layan-4-41474557.jpg',
    description: "Type: Villa/House, Bedrooms: 4-5, Bathrooms: 4-5, View: Garden View, Parking: Yes, Swimming Pool: yes, Built Size: 887 sqm, Land Size: 700-1120 sqm."
  },
  {
    name: "HBC",
    price: 316000000,
    image: 'https://images.northropandjohnson.com/yacht/48efItZiNi/54E7F77D-ECB6-EC11-983F-000D3A5CF0BD/1698161452-my-b2-brochure-page-01-image-0001.jpg?auto=format&q=65&h=1&w=788',
    description: "Length 280 (85.6m), Builder Abeking & Rasmussen Build 2009/2024, Guests 12, Cabins 11, Crew 28."
  }
];

const ProductList = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', padding: '20px' }}>
      {products.map((product, index) => (
        <ProductCard
          key={index}
          name={product.name}
          price={product.price}
          image={product.image}
          description={product.description}
        />
      ))}
    </div>  )
}

export default ProductList