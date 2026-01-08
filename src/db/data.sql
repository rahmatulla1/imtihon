CREATE DATABASE avtomarket;

\c avtomerket;

CREATE TABLE cars(
  id SERIAL PRIMARY KEY,
  name VARCHAR(50),
  price INT,
  color VARCHAR(10),
  year VARCHAR(10)
);

CREATE TABLE customers(
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(50),
  age INT,
  contact VARCHAR(13)
);


CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  car_id INT REFERENCES cars(id),
  customer_id INT REFERENCES customers(id),
  start_date DATE DEFAULT CURRENT_DATE, 
  end_date DATE,                         
  month_count INT,                       
  payment_date DATE                       
);

CREATE TABLE payments (
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id),
  created_at DATE DEFAULT CURRENT_DATE, 
  amount INT                       
);