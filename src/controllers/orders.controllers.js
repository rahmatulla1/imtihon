import pool from "../db/config.js";

const GET = async (req, res) => {
  const result = await pool.query("SELECT * FROM orders");
  res.json(result.rows);
};

const GET_BY_ID = async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM orders WHERE id=$1",
    [req.params.id]
  );
  res.json(result.rows);
};

const POST = async (req, res) => {
  const { car_id, customer_id, end_date, month_count, payment_date } = req.body;

  if (!car_id || !customer_id || !end_date || !month_count || !payment_date)
    return res.status(400).json({ message: "all fields required" });

  await pool.query(
    `INSERT INTO orders(car_id,customer_id,end_date,month_count,payment_date)
     VALUES($1,$2,$3,$4,$5)`,
    [car_id, customer_id, end_date, month_count, payment_date]
  );

  res.status(201).json({ message: "order created" });
};

const PUT = async (req, res) => {
  const { car_id, customer_id, end_date, month_count, payment_date } = req.body;

  await pool.query(
    `UPDATE orders SET car_id=$1,customer_id=$2,end_date=$3,
     month_count=$4,payment_date=$5 WHERE id=$6`,
    [car_id, customer_id, end_date, month_count, payment_date, req.params.id]
  );

  res.json({ message: "order updated" });
};

const DELETE = async (req, res) => {
  await pool.query("DELETE FROM orders WHERE id=$1", [req.params.id]);
  res.json({ message: "order deleted" });
};

export default { GET, GET_BY_ID, POST, PUT, DELETE };
