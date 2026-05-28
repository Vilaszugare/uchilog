import pkg from 'pg';
const { Client } = pkg;

const connectionString = 'postgresql://postgres.owqawwhhuhzcuqjudjqx:ZugareVilas@aws-1-ap-south-1.pooler.supabase.com:6543/postgres';

async function checkDB() {
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  try {
    await client.connect();
    console.log('Connected to DB');
    
    const res = await client.query('SELECT * FROM folders');
    console.log('Current folders:', res.rows);
    
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.end();
  }
}

checkDB();
