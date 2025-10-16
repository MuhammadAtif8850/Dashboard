import { useEffect, useState } from 'react';
import './App.css';
import Category from './Category';
import axios from 'axios';

function App() {
  const [finalCategory, setFinalCategory] = useState([]);
  const [finalPro, setFinalProducts] = useState([]);
  const [catName, setCatName] = useState('');

  const getCategory = () => {
    axios.get('https://dummyjson.com/products/categories')
      .then(res => setFinalCategory(res.data))
      .catch(err => console.log(err));
  };

  const getProducts = () => {
    axios.get('https://dummyjson.com/products')
      .then(res => {
        console.log("Main products:", res.data);
        setFinalProducts(res.data?.products || []);
      })
      .catch(err => console.log(err));
  };

  useEffect(() => {
    getCategory();
    getProducts();
  }, []);

  useEffect(() => {
    if (catName) {
      axios.get(`https://dummyjson.com/products/category/${catName}`)
        .then(res => {
          console.log("Category data:", res.data);
          setFinalProducts(res.data?.products || []);
        })
        .catch(err => {
          console.log("Error:", err);
          setFinalProducts([]);
        });
    }
  }, [catName]);

  const pItem = finalPro.map((product, index) => (
    <ProductItem key={index} pdata={product} />
  ));

  return (
    <div className="py-[40px]">
      <div className="max-w-[1320px] mx-auto">
        <h1 className="text-center text-[40px] font-bold mb-[30px]">
          Our Product
        </h1>
      </div>

      <div className="grid grid-cols-[30%_auto] gap-[20px] max-w-[1320px] h-[180px] mx-auto">
        <div className="bg-gray-100 p-4 rounded-xl shadow">
          <Category finalCategory={finalCategory} setCatName={setCatName} />
        </div>

        <div className="grid grid-cols-3 gap-4">
          {finalPro.length > 0 ? pItem : 'No Product Found'}
        </div>
      </div>
    </div>
  );
}

export default App;

function ProductItem({ pdata  }) {
  return (
    <div className='shadow-lg text-center pb-4 rounded-xl overflow-hidden'>
      <img src={pdata.thumbnail} alt={pdata.title} className='w-full h-[180px] object-cover rounded-t-xl gap-5' />
      <h4 className='font-semibold mt-2'>{pdata.title}</h4>
      <b className='text-green-600'>Rs: {pdata.price}</b>
    </div>
  );
}
