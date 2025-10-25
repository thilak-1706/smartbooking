import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import RestaurantCard from './RestaurantCard';

const restaurants = [
  { id: 1, name: "Annaporna Restaurant", rating: 4.3, location: "RS Puram, Coimbatore", phone: "0422-7654321", cuisine: "South Indian Cuisine, Dosa, Idli" },
  { id: 2, name: "Guru Amuthas", rating: 4.2, location: "Saravanampatti, Coimbatore", phone: "0422-266 3344", cuisine: "South Indian Vegetarian, Breakfast & Meals" },
  { id: 3, name: "Haribhavanam", rating: 4.6, location: "Avinashi Road, Coimbatore", phone: "0422-224 3417", cuisine: "Non-Vegetarian, Kongu Cuisine, Biryani, Meals" },
  { id: 4, name: "Junior Kuppanna", rating: 4.3, location: "Ram Nagar, Coimbatore", phone: "0422-223 6333", cuisine: "Kongu Style Non-Vegetarian, Biryani, Meals" },
  { id: 5, name: "Kovai Kitchen (Fairfield by Marriott)", rating: 4.4, location: "Airport Road, Coimbatore", phone: "0422-664 6600", cuisine: "South Indian & International Buffet, Fine Dining" },
  { id: 6, name: "Kovai RR Kochai Varuval", rating: 4.4, location: "Avinashi Road, Coimbatore", phone: "0422-245 5544", cuisine: "Kongu Style Non-Veg, Spicy Varuval, Chettinad Dishes" },
  { id: 7, name: "Le Méridien Coimbatore", rating: 5, location: "Avinashi Road, Coimbatore", phone: "0422-236 4343", cuisine: "Multi-Cuisine, Fine Dining, 5-Star Luxury Hotel Restaurant" },
  { id: 8, name: "Park Elanza Coimbatore", rating: 4.5, location: "Ram Nagar, Coimbatore", phone: "0422-435 0000", cuisine: "Rooftop Dining, Multi-Cuisine, Buffet, Fine Dining" },
  { id: 9, name: "Shree Anandhaas", rating: 4.5, location: "Avinashi Road, Coimbatore", phone: "0422-262 2888", cuisine: "Vegetarian, South Indian, Meals, Breakfast Specials" },
  { id: 10, name: "SS Hyderabad", rating: 4.3, location: "Gandhipuram", phone: "0422-7654321", cuisine: "North Indian Cuisine, Biryani, Veg" },
  { id: 11, name: "The Residency Towers", rating: 4.7, location: "P N Palayam, Coimbatore", phone: "0422-224 1411", cuisine: "5-Star Hotel, Multi-Cuisine Restaurants (Pavilion, Chin Chin, Bike & Barrel)" },
  { id: 12, name: "Welcomhotel by ITC Hotels", rating: 4.8, location: "Race Course Road, Coimbatore", phone: "0422-222 2201", cuisine: 'Luxury 5-Star Dining, Indian & Continental, "WelcomCafe Kovai"' },
];

export default function RestaurantList({ onBookTable, onBookingCreated }) {
  return (
    <section className="py-5 py-md-6 text-center">
      <Container>
        <h2
          className="mb-5 fw-bold"
          style={{
            fontSize: '28px',
            color: '#333',
            letterSpacing: '1px',
          }}
        >
          CHOOSE THE RESTAURANT
        </h2>

        <Row className="g-4" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          {restaurants.map((rest) => (
            <Col
              key={rest.id}
              xs={6} // 👈 Exactly 2 columns on all screen sizes
            >
              <RestaurantCard
                restaurant={rest}
                onBook={onBookingCreated}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}