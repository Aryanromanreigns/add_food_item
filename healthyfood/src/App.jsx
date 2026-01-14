import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import './index.css'
import Header from './components/Header';
import Input from './components/Input';
import Item from './components/Item';
import { useState } from 'react';
function App() {

  // const fooditem = [
  //   'biryani',
  //   'burger',
  //   'chicken fry',
  //   'chicken masala',
  //   'chicken 65'
  // ]
  // const fooditem = [];
  const [items, setItems] = useState([]);

  const handleadditem = (item)=>{
    setItems([...items ,item]);


  }

  return (
    <>
      <div className="border p-5 m-5 align-center ">
      
        <Header></Header>
        <Input onAddItem = {handleadditem}></Input>
        

        {/* {fooditem.map((item, index) => (
          <h5 key={index}>
            {item}
           <button className='button float-end '>add</button>
          </h5>
        ))} */}
        <Item fooditem={items}></Item>
      </div>
    </>
  )
}

export default App
