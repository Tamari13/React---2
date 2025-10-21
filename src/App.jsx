import React from 'react'
import Header from './Header'
import ProductList from './ProductList'
import Footer from './Footer'
 

const App = () => {
  return (
    <div style={{minHeight: "100vh", width: "100vw", display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
    <Header/>
    <ProductList/>
    <Footer/>
    </div> 
     )
}

export default App