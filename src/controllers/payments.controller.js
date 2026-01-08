import pool from "../db/config.js";

const GET = async (req, res) => {
  const result = await pool.query("SELECT * FROM payments");
  res.json(result.rows);
};

const POST = async (req, res) => {
  const { order_id, amount } = req.body;

  if (!order_id || !amount)
    return res.status(400).json({ message: "all fields required" });

  await pool.query(
    "INSERT INTO payments(order_id,amount) VALUES($1,$2)",
    [order_id, amount]
  );

  res.status(201).json({ message: "payment created" });
};

export default { GET, POST };
