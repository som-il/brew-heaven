
import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Menu.css';

function Menu() {

    const products = [
        {
            id: 1,
            name: 'Classic Cappuccino',
            category: 'HOT COFFEE',
            price: 149,
            image: 'photo-1572442388796-11668a67e53d',
            description: 'Rich espresso with silky steamed milk.'
        },
        {
            id: 2,
            name: 'Caramel Latte',
            category: 'SPECIAL COFFEE',
            price: 179,
            image: 'photo-1461023058943-07fcbe16d735',
            description: 'Smooth latte with sweet caramel flavour.'
        },
        {
            id: 3,
            name: 'Americano',
            category: 'HOT COFFEE',
            price: 129,
            image: 'photo-1514432324607-a09d9b4aefdd',
            description: 'Bold espresso with hot water.'
        },
        {
            id: 4,
            name: 'Chocolate Mocha',
            category: 'SPECIAL COFFEE',
            price: 189,
            image: 'photo-1570968915860-54d5c301fa9f',
            description: 'A delicious combination of coffee and chocolate.'
        }
    ];

    return (
        <div className="Menu-container">

            <p className="menu-heading">
                OUR SPECIAL MENU
            </p>

            <h2 className="menu-title">
                Coffee That Makes You Smile.
            </h2>

            <p className="menu-description">
                Carefully crafted beverages, made with love
            </p>

            <button className="menu-btn">
                Visit Brew Haven <ArrowRight size={16} />
            </button>

            <div className="menu-grid">

                {products.map((item) => (

                    <div className="menu-card" key={item.id}>

                        <div className="menu-image">

                            <img
                                src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=700&q=85`}
                                alt={item.name}
                            />

                            <span>Rs. {item.price}</span>

                        </div>

                        <div className="menu-info">

                            <h5>{item.category}</h5>

                            <h2>{item.name}</h2>

                            <p>{item.description}</p>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Menu;
