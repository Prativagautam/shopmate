import React from 'react'
import {useCallback, useState , useEffect} from 'react'
import { useFetch } from '../hooks/useFetch'

export const ProductList = () => {
    //  const[products,setProducts]=useState([])

     // base API url coming from .env (CRA)
     const BASE_URL = process.env.REACT_APP_API_URL;

     // initial url using env variable
     const [url, setUrl] = useState(`${BASE_URL}/products`);

     const { data: products, loading, error } = useFetch(url, { content: "abc" });

    // useEffect(()=>{
    //  fetch(url)
    //  .then(response=>response.json())
    //  .then(data=>setProducts(data));
    // },[url])

    // const fetchProducts = useCallback(async()=>{
    //   const response = await fetch(url)
    //   const data = await response.json()
    //   setProducts(data)
    // },[url]);

    // useEffect(()=>{
    //   fetchProducts();
    // },[fetchProducts])

  return (
    <section>
      <div className="filter">
        {/* use env-based url instead of hardcoding localhost */}
        <button onClick={() => setUrl(`${BASE_URL}/products`)}>ALL</button>
        <button onClick={() => setUrl(`${BASE_URL}/products?in_stock=true`)}>
          In Stock
        </button>
      </div>

      {loading && <p>Loading Products....</p>}
      {error && <p>{error}</p>}

      {products && products.map((product) => (
        <div className="card" key={product.id}>
          <p className="id">{product.id}</p>
          <p className="name">{product.name}</p>
          <p className="info">
            <span>${product.price}</span>
            <span className={product.in_stock ? "instock" : "unavailable"}>
              {product.in_stock ? "In stock" : "unavailable"}
            </span>
          </p>
        </div>
      ))}
    </section>
  )
}
