import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const {Pool} = pg;

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
})
export default pool;

//Every field of the config object is entirely optional. 
// The config passed to the pool is also passed to every client
// instance within the pool when the pool creates that client