const mysql = require('mysql');

const pool = mysql.createPool({
    connectionLimit: 10,
    host: '127.0.0.1',
    user: 'sql_user',
    password: 'sql_pwd',
    database: 'events',
    charset: 'utf8mb4',
    timezone: 'Z'
});

pool.getConnection((err, connection) => {
    if (err) {
        console.error('Database connection error:', err);
        return;
    }
    console.log('Connected to MySQL database.');
    connection.release();
});

module.exports = pool;