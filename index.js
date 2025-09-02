const express = require('express');
const app = express();
const port = 3000;

app.get('/profiles' , (req, res) => {
    const UserProfiles = {
        id: 'user01',
        name: 'John',
        email: 'john.doe@example.com',
        role: 'user'
    };

    res.status(200).json(UserProfiles);
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});