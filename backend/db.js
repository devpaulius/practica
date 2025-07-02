const mysql = require('mysql');

const connection = mysql.createConnection({
    host: '127.0.0.1',
    user: 'sql_user',
    password: 'sql_pwd',
    database: 'events'
});

connection.connect(err => {
    if (err) {
        console.error('Nepavyko prisijungti prie DB:', err);
        return;
    }
    console.log('Prisijungta prie MySQL DB');
});

module.exports = connection;
