import fs from 'fs';
import path from 'path';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '..', '.env') });
const schemaPath = path.resolve(__dirname, '..', '..', '..', 'panel template', 'server', 'config', 'schema.sql');
let schema = fs.readFileSync(schemaPath, 'utf8');
schema = schema.replace(/cork_admin/g, process.env.DB_NAME || 'recep');
const conn = await mysql.createConnection({
  host: process.env.DB_HOST, port: Number(process.env.DB_PORT||3306), user: process.env.DB_USER, password: process.env.DB_PASSWORD, multipleStatements:true, charset:'utf8mb4'
});
await conn.query(schema);
await conn.changeUser({database: process.env.DB_NAME||'recep'});
const hash = await bcrypt.hash('Recep123!',10);
await conn.query("UPDATE users SET first_name='Recep',last_name='Öztürk',username='recep',email='ozturkrecep8118@gmail.com',phone='05345206939',password_hash=?,avatar='/uploads/recep.jpg' WHERE username='admin'",[hash]);
await conn.end();
console.log('db initialized');
