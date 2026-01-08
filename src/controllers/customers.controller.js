import pool from "../db/config.js";

const GET = async (req, res) => {
  try {
    const { full_name, age, contact } = req.query;
    let query = "SELECT * FROM customers WHERE 1=1";
    const values = [];

    if (full_name) {
      values.push(`%${full_name}%`);
      query += ` AND full_name ILIKE $${values.length}`;
    }
    if (age) {
      values.push(age);
      query += ` AND age = $${values.length}`;
    }
    if (contact) {
      values.push(contact);
      query += ` AND contact = $${values.length}`;
    }

    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

const GET_BY_ID = async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM customers WHERE id=$1",
    [req.params.id]
  );
  res.json(result.rows);
};

const POST = async (req, res) => {
  const { full_name, age, contact } = req.body;
  if (!full_name || !age || !contact)
    return res.status(400).json({ message: "all fields required" });

  await pool.query(
    "INSERT INTO customers(full_name,age,contact) VALUES($1,$2,$3)",
    [full_name, age, contact]
  );

  res.status(201).json({ message: "customer created" });
};

const PUT = async (req, res) => {
  const { full_name, age, contact } = req.body;

  await pool.query(
    "UPDATE customers SET full_name=$1,age=$2,contact=$3 WHERE id=$4",
    [full_name, age, contact, req.params.id]
  );

  res.json({ message: "customer updated" });
};

const DELETE = async (req, res) => {
  await pool.query("DELETE FROM customers WHERE id=$1", [req.params.id]);
  res.json({ message: "customer deleted" });
};

export default { GET, GET_BY_ID, POST, PUT, DELETE };
