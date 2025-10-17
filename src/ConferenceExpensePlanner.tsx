import React, { useState } from 'react';
import './ConferenceExpensePlanner.css';

type Item = {
  name: string;
  price: number;
  image: string;
};

const rooms: Item[] = [
  {
    name: 'Auditorium Hall',
    price: 3500,
    image: 'https://tse1.mm.bing.net/th/id/OIP.ZvuEeTiS1b9EC3IBG1GUnQHaE8?pid=Api&P=0&h=180',
  },
  {
    name: 'Conference Room',
    price: 1550,
    image: 'https://tse3.mm.bing.net/th/id/OIP.k9aTjMJAeJMO5Ct99RHvAwHaE8?pid=Api&P=0&h=180',
  },
  {
    name: 'Presentation Room',
    price: 700,
    image: 'https://tse1.mm.bing.net/th/id/OIP.F1Tvlj4JMHyNHDBB6QjrFwHaEK?pid=Api&P=0&h=180',
  },
  {
    name: 'Small Meeting Room',
    price: 1100,
    image: 'https://tse1.mm.bing.net/th/id/OIP.DG4oaxiGLr0lINYSwQWZ7wHaFj?pid=Api&P=0&h=180',
  },
];

const addons: Item[] = [
  {
    name: 'Speakers',
    price: 35,
    image: 'https://tse2.mm.bing.net/th/id/OIP.TF4OtsDdUdHc6VzQN_yEfAHaHa?pid=Api&P=0&h=180',
  },
  {
    name: 'Microphones',
    price: 45,
    image: 'https://tse4.mm.bing.net/th/id/OIP.HSp1FXfrrmXEw2qLNGVqtQHaE8?pid=Api&P=0&h=180',
  },
  {
    name: 'Projectors',
    price: 200,
    image: 'https://tse1.mm.bing.net/th/id/OIP.7aRY_P3aaKxzR49f2lffnQHaE8?pid=Api&P=0&h=180',
  },
  {
    name: 'Signage',
    price: 80,
    image: 'https://tse4.mm.bing.net/th/id/OIP.6uIjabXZ7dmYpNsZ6pudUAHaFj?pid=Api&P=0&h=180',
  },
];

const meals: Item[] = [
  {
    name: 'Breakfast',
    price: 50,
    image: 'https://tse1.mm.bing.net/th/id/OIP.DUeGyXLW5Q25zqsI27y7mwHaE8?pid=Api&P=0&h=180',
  },
  {
    name: 'Lunch',
    price: 65,
    image: 'https://tse1.mm.bing.net/th/id/OIP.I5eYEqn045panLMK8yKv2wHaFj?pid=Api&P=0&h=180',
  },
  {
    name: 'High Tea',
    price: 25,
    image: 'https://tse2.mm.bing.net/th/id/OIP.ea3zDElTLKe14-T8svfnwQHaHa?pid=Api&P=0&h=180',
  },
  {
    name: 'Dinner',
    price: 70,
    image: 'https://tse2.mm.bing.net/th/id/OIP.cgXL1DNZB1dnXQo9K6J9PgHaJZ?pid=Api&P=0&h=180',
  },
];

const ConferenceExpensePlanner: React.FC = () => {
  const [roomCounts, setRoomCounts] = useState<number[]>(Array(rooms.length).fill(0));
  const [addonCounts, setAddonCounts] = useState<number[]>(Array(addons.length).fill(0));
  const [mealCounts, setMealCounts] = useState<number[]>(Array(meals.length).fill(0));

  const handleIncrement = (setFunc: Function, index: number) => {
    setFunc((prev: number[]) => {
      const newCounts = [...prev];
      newCounts[index]++;
      return newCounts;
    });
  };

  const handleDecrement = (setFunc: Function, index: number) => {
    setFunc((prev: number[]) => {
      const newCounts = [...prev];
      if (newCounts[index] > 0) newCounts[index]--;
      return newCounts;
    });
  };

  const handleMealChange = (index: number, value: number) => {
    setMealCounts((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };

  const getTotal = (items: Item[], counts: number[]) =>
    items.reduce((total, item, i) => total + item.price * counts[i], 0);

  const totalCost =
    getTotal(rooms, roomCounts) +
    getTotal(addons, addonCounts) +
    getTotal(meals, mealCounts);

  return (
    <div className="planner">
      <h1>Conference Expense Planner</h1>

      <section>
        <h2>Room Selection</h2>
        {rooms.map((room, i) => (
          <div key={i} className="item-row">
            <img src={room.image} alt={room.name} className="item-img" />
            <div className="item-info">
              <span>{room.name}</span>
              <span className="price">${room.price}</span>
            </div>
            <div className="counter">
              <button onClick={() => handleDecrement(setRoomCounts, i)}>-</button>
              <span>{roomCounts[i]}</span>
              <button onClick={() => handleIncrement(setRoomCounts, i)}>+</button>
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2>Add-ons</h2>
        {addons.map((addon, i) => (
          <div key={i} className="item-row">
            <img src={addon.image} alt={addon.name} className="item-img" />
            <div className="item-info">
              <span>{addon.name}</span>
              <span className="price">${addon.price}</span>
            </div>
            <div className="counter">
              <button onClick={() => handleDecrement(setAddonCounts, i)}>-</button>
              <span>{addonCounts[i]}</span>
              <button onClick={() => handleIncrement(setAddonCounts, i)}>+</button>
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2>Meals</h2>
        {meals.map((meal, i) => (
          <div key={i} className="item-row">
            <img src={meal.image} alt={meal.name} className="item-img" />
            <div className="item-info">
              <span>{meal.name}</span>
              <span className="price">${meal.price}</span>
            </div>
            <input
              type="number"
              min="0"
              value={mealCounts[i]}
              onChange={(e) => handleMealChange(i, parseInt(e.target.value) || 0)}
              className="meal-input"
            />
          </div>
        ))}
      </section>

      <div className="total">
        <h2>Total Cost: ${totalCost}</h2>
      </div>
    </div>
  );
};

export default ConferenceExpensePlanner;
