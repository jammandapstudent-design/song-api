const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const songs = [
    { id: 1, title: "Ang Huling El Bimbo", artist: "Eraserheads", year: 1993 },
    { id: 2, title: "Harana", artist: "Parokya ni Edgar", year: 1997 },
    { id: 3, title: "214", artist: "Rivermaya", year: 1997 },
    { id: 4, title: "With A Smile", artist: "Eraserheads", year: 1994 },
    { id: 5, title: "Gitara", artist: "Parokya ni Edgar", year: 2004 },
    { id: 6, title: "Kisapmata", artist: "Rivermaya", year: 1997 },
    { id: 7, title: "Ligaya", artist: "Eraserheads", year: 1993 },
    { id: 8, title: "Buloy", artist: "Parokya ni Edgar", year: 2001 },
];

// GET /yourname/songs  ← replace "yourname" with your actual name/username
app.get('/mandap/songs', (req, res) => {
    res.json(songs);
});

app.get('/', (req, res) => {
    res.send('Song API is running!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
