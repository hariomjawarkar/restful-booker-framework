import mysql from 'mysql2/promise';

async function getConnection() {
  return await mysql.createConnection({
    host: process.env.DB_HOST as string,
    user: process.env.DB_USER as string,
    password: process.env.DB_PASS as string,
    database: process.env.DB_NAME as string,
  });
}

export async function queryDB(query: string) {
  const connection = await getConnection();
  const [rows] = await connection.execute(query);
  await connection.end();
  return rows;
}

export async function insertBooking(booking: any) {
  const connection = await getConnection();
  const query = `INSERT INTO bookings (firstname, lastname, totalprice, depositpaid) VALUES (?, ?, ?, ?)`;
  const [result] = await connection.execute(query, [
    booking.firstname,
    booking.lastname,
    booking.totalprice,
    booking.depositpaid
  ]);
  await connection.end();
  return result;
}

export async function getBookingByName(firstname: string) {
  const connection = await getConnection();
  const query = `SELECT * FROM bookings WHERE firstname = ?`;
  const [rows] = await connection.execute(query, [firstname]);
  await connection.end();
  return rows as any[];
}

export async function deleteBookingByName(firstname: string) {
  const connection = await getConnection();
  const query = `DELETE FROM bookings WHERE firstname = ?`;
  const [result] = await connection.execute(query, [firstname]);
  await connection.end();
  return result;
}