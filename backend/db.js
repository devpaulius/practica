const mysql = require('mysql');

const connection = mysql.createConnection({
    host: '127.0.0.1',
    user: 'sql_user',
    password: 'sql_pwd',
    database: 'events'
});

connection.connect(err => {
    if (err) {
        console.error('Something went wrong:', err);
        return;
    }
    console.log('MySQL is working!');
});

module.exports = connection;
