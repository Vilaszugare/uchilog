import pkg from 'pg';
const { Client } = pkg;

const connectionString = 'postgresql://postgres.owqawwhhuhzcuqjudjqx:ZugareVilas@aws-1-ap-south-1.pooler.supabase.com:6543/postgres';

async function testConnection() {
  const client = new Client({ connectionString });
  try {
    await client.connect();
    console.log('Connected to database successfully!');
    
    // Create folders table
    await client.query(`
      CREATE TABLE IF NOT EXISTS folders (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        "dateString" VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL
      );
    `);
    
    // Create tasks table
    await client.query(`
      CREATE TABLE IF NOT EXISTS tasks (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        "folderId" UUID REFERENCES folders(id) ON DELETE CASCADE,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        type VARCHAR(255),
        comments TEXT,
        "docUploaded" BOOLEAN DEFAULT FALSE,
        "docFileName" VARCHAR(255),
        "mandatoryUpload" BOOLEAN DEFAULT FALSE,
        completed BOOLEAN DEFAULT FALSE
      );
    `);
    
    console.log('Tables created successfully!');
  } catch (err) {
    console.error('Error connecting to the database:', err);
  } finally {
    await client.end();
  }
}

testConnection();
