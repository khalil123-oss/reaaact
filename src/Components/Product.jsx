import React from 'react'

const Product = ({product :{imgUrl,title,price,description}}) => {
  return (
    <div className='product'>
        <img src={imgUrl} alt={title} />
        <div className='info'>
            <h3>{title}</h3>
            <p>{price}</p>
            <p>{description}</p>
        </div>
    </div>
  )
}

export default Product