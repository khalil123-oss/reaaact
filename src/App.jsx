
import './App.css'
import Product from './Components/Product'
import product from './data/product'

function App() {
  

  return (
    <div className='prod-grid'>
    {
      product.map((p,i) => (
        <Product product={p} key={i}/>
      ))
    }
  
    </div>
  )
}

export default App
