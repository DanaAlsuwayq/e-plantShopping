import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        { name: 'Snake Plant', image: 'https://placehold.co/200x200?text=Snake+Plant', description: 'Produces oxygen at night, improving air quality.', cost: '$15' },
        { name: 'Spider Plant', image: 'https://placehold.co/200x200?text=Spider+Plant', description: 'Filters formaldehyde and xylene from the air.', cost: '$12' },
        { name: 'Peace Lily', image: 'https://placehold.co/200x200?text=Peace+Lily', description: 'Removes mold spores and purifies the air.', cost: '$18' },
        { name: 'Boston Fern', image: 'https://placehold.co/200x200?text=Boston+Fern', description: 'Adds humidity and removes toxins.', cost: '$20' },
        { name: 'Rubber Plant', image: 'https://placehold.co/200x200?text=Rubber+Plant', description: 'Easy to care for and removes toxins.', cost: '$17' },
        { name: 'Aloe Vera', image: 'https://placehold.co/200x200?text=Aloe+Vera', description: 'Purifies the air and has healing properties.', cost: '$14' },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        { name: 'Lavender', image: 'https://placehold.co/200x200?text=Lavender', description: 'Calming scent, used in aromatherapy.', cost: '$20' },
        { name: 'Jasmine', image: 'https://placehold.co/200x200?text=Jasmine', description: 'Sweet fragrance that promotes relaxation.', cost: '$18' },
        { name: 'Rosemary', image: 'https://placehold.co/200x200?text=Rosemary', description: 'Invigorating scent, often used in cooking.', cost: '$15' },
        { name: 'Mint', image: 'https://placehold.co/200x200?text=Mint', description: 'Refreshing aroma, used in teas and cooking.', cost: '$12' },
        { name: 'Lemon Balm', image: 'https://placehold.co/200x200?text=Lemon+Balm', description: 'Citrusy scent that relieves stress.', cost: '$14' },
        { name: 'Hyacinth', image: 'https://placehold.co/200x200?text=Hyacinth', description: 'Beautiful flowering plant with a sweet scent.', cost: '$22' },
      ],
    },
    {
      category: 'Low Maintenance Plants',
      plants: [
        { name: 'ZZ Plant', image: 'https://placehold.co/200x200?text=ZZ+Plant', description: 'Thrives in low light and needs little water.', cost: '$25' },
        { name: 'Pothos', image: 'https://placehold.co/200x200?text=Pothos', description: 'Tolerates neglect and grows in many conditions.', cost: '$10' },
        { name: 'Cast Iron Plant', image: 'https://placehold.co/200x200?text=Cast+Iron', description: 'Very hardy and tolerates low light.', cost: '$20' },
        { name: 'Succulents', image: 'https://placehold.co/200x200?text=Succulents', description: 'Drought-tolerant with unique shapes.', cost: '$18' },
        { name: 'Jade Plant', image: 'https://placehold.co/200x200?text=Jade+Plant', description: 'Needs little water and lives for years.', cost: '$16' },
        { name: 'Ponytail Palm', image: 'https://placehold.co/200x200?text=Ponytail+Palm', description: 'Stores water in its trunk, very low care.', cost: '$24' },
      ],
    },
  ];

  const calculateTotalQuantity = () => {
    return cartItems ? cartItems.reduce((total, item) => total + item.quantity, 0) : 0;
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedToCart((prev) => ({ ...prev, [product.name]: true }));
  };

  return (
    <div>
      <div className="navbar">
        <div className="tag">
          <a href="/" onClick={handleHomeClick} className="luxury">
            <h3>Paradise Nursery</h3>
            <i>Where Green Meets Serenity</i>
          </a>
        </div>
        <div className="nav-links">
          <a href="#" onClick={handlePlantsClick}>Plants</a>
          <a href="#" onClick={handleCartClick} className="cart">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" height="40" width="40">
              <circle cx="80" cy="216" r="12" fill="white" />
              <circle cx="184" cy="216" r="12" fill="white" />
              <path d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8" fill="none" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <span className="cart_quantity_count">{calculateTotalQuantity()}</span>
          </a>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h1>{category.category}</h1>
              <div className="product-list">
                {category.plants.map((plant, plantIndex) => (
                  <div className="product-card" key={plantIndex}>
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <div className="product-title">{plant.name}</div>
                    <div className="product-description">{plant.description}</div>
                    <div className="product-cost">{plant.cost}</div>
                    <button
                      className={addedToCart[plant.name] ? 'product-button added-to-cart' : 'product-button'}
                      onClick={() => handleAddToCart(plant)}
                      disabled={addedToCart[plant.name]}
                    >
