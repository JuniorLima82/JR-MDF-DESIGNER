import { Pool } from "pg";

const url = "postgresql://neondb_owner:npg_fNH9E3AnBKdv@ep-long-waterfall-acxfzbu7-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require";

const database = new Pool({
  connectionString: url,
});

export default database;
