import React, { useState } from 'react'

const ProductCard = ({ name, price, image, description }) => {
  const [showDetails, setShowDetails] = useState(false);
  return (
        <div style={{border: "1px solid #043873", borderRadius: "5px", padding: "50px", display: "flex", flexDirection: "column", textAlign: "center", width: "300px", margin: "30px"}}>
            <img src={image} alt={name} style={{ width: "100%", borderRadius: "10px" }} />
            <h2>{name}</h2>
            <h3>{price.toFixed(2)} ₾</h3>

             {showDetails && (
                 <p style={{ marginTop: '10px' }}>{description}</p>
             )}
             <button
                 onClick={() => setShowDetails(!showDetails)}
                 style={{marginTop: "25px", padding: "10px 15px", backgroundColor: "#043873", color: "white",  borderRadius: "10px", cursor: "pointer"}}            >
                {showDetails ? "Show Less" : "Product Details"}
            </button>
        
        </div>
    )
}

export default ProductCard