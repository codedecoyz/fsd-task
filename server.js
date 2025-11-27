const express = require('express');
const app = express();
const port = 3000;

let movies = [
    { id: 1, title: "Inception", rating: 9 },
    { id: 2, title: "Interstellar", rating: 8.5 },
    { id: 3, title: "Dangal", rating: 8.4 }
];

app.get('/movies/search', (req, res) => {
    const query = req.query.title;

    if (!query) {
        return res.status(400).json({ error: "Title query parameter is required" });
    }

    const results = movies.filter(movie =>
        movie.title.toLowerCase().includes(query.toLowerCase())
    );

    res.json(results);
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
