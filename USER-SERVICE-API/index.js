const express = require('express');
const app = express();

app.get('/', (req, res) => {
    const users = [
        {
            name: 'Alice',
            email: 'alices@hotmail.com'
        },
        {
            name: 'Bob',
            email: 'bob@gmail.com'
        },
        {
            name: 'Charlie',
            email: 'charlie@yahoo.com'
        },
        {
            name: 'Maria',
            email: 'maria@yahoo.com.uk'
        }
    ];

    res.send({
        message: 'User Service API Running',
        users: users
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});