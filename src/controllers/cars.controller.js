import pool from "../db/config.js";

const GET = async (req, res) => {
  try {
    const { name, price, color, year } = req.query;

    let conditions = [];
    let values = [];

    if (name) {
      values.push(`%${name}%`);
      conditions.push(`name ILIKE $${values.length}`);
    }

    if (price) {
      values.push(price);
      conditions.push(`price = $${values.length}`);
    }

    if (color) {
      values.push(color);
      conditions.push(`color = $${values.length}`);
    }

    if (year) {
      values.push(year);
      conditions.push(`year = $${values.length}`);
    }

    let query = "SELECT * FROM cars";
    if (conditions.length) {
      query += " WHERE " + conditions.join(" AND ");
    }

    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};


const GET_BY_ID = async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM cars WHERE id=$1",
    [req.params.id]
  );
  res.json(result.rows);
};

const POST = async (req, res) => {
  try {
    const { name, price, color, year } = req.body;
    if (!name || !price || !color || !year)
      return res.status(400).json({ message: "all fields required" });

    await pool.query(
      "INSERT INTO cars(name,price,color,year) VALUES($1,$2,$3,$4)",
      [name, price, color, year]
    );

    res.status(201).json({ message: "car created" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

const PUT = async (req, res) => {
  try {
    const { name, price, color, year } = req.body;

    await pool.query(
      "UPDATE cars SET name=$1,price=$2,color=$3,year=$4 WHERE id=$5",
      [name, price, color, year, req.params.id]
    );

    res.json({ message: "car updated" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

const DELETE = async (req, res) => {
  await pool.query("DELETE FROM cars WHERE id=$1", [req.params.id]);
  res.json({ message: "car deleted" });
};

export default { GET, GET_BY_ID, POST, PUT, DELETE };
