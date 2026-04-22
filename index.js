const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const songs = [
  {
    id: 1,
    title: "Eraserheads - Ang Huling El Bimbo (Official Music Video)",
    artist: "Eraserheads",
    year: 1993,
    thumbnail: "https://img.youtube.com/vi/lajnSJZpI34/mqdefault.jpg",
    url: "https://www.youtube.com/watch?v=lajnSJZpI34",
    channelName: "Eraserheads",
    channelAvatar: "https://ui-avatars.com/api/?name=Eraserheads&background=111&color=fff",
    views: "58M views",
    timestamp: "12 years ago",
    duration: "7:29",
  },
  {
    id: 2,
    title: "Parokya Ni Edgar - Harana (Official Music Video)",
    artist: "Parokya ni Edgar",
    year: 1997,
    thumbnail: "https://img.youtube.com/vi/4uzgcpSR-_4/mqdefault.jpg",
    url: "https://www.youtube.com/watch?v=4uzgcpSR-_4",
    channelName: "Parokya ni Edgar",
    channelAvatar: "https://ui-avatars.com/api/?name=Parokya+Ni+Edgar&background=E50914&color=fff",
    views: "82M views",
    timestamp: "14 years ago",
    duration: "3:16",
  },
  {
    id: 3,
    title: "Rivermaya - 214 (Official Lyric Video)",
    artist: "Rivermaya",
    year: 1997,
    thumbnail: "https://img.youtube.com/vi/d59MC-PEJK0/mqdefault.jpg",
    url: "https://www.youtube.com/watch?v=d59MC-PEJK0",
    channelName: "Rivermaya",
    channelAvatar: "https://ui-avatars.com/api/?name=Rivermaya&background=0D8ABC&color=fff",
    views: "24M views",
    timestamp: "6 years ago",
    duration: "4:30",
  },
  {
    id: 4,
    title: "Eraserheads - With A Smile (Official Music Video)",
    artist: "Eraserheads",
    year: 1994,
    thumbnail: "https://img.youtube.com/vi/TtqAUOxwh-k/mqdefault.jpg",
    url: "https://www.youtube.com/watch?v=TtqAUOxwh-k",
    channelName: "Eraserheads",
    channelAvatar: "https://ui-avatars.com/api/?name=Eraserheads&background=111&color=fff",
    views: "35M views",
    timestamp: "8 years ago",
    duration: "4:41",
  },
  {
    id: 5,
    title: "Parokya Ni Edgar - Gitara (Official Music Video)",
    artist: "Parokya ni Edgar",
    year: 2004,
    thumbnail: "https://img.youtube.com/vi/LIwV5bPxVPM/mqdefault.jpg",
    url: "https://www.youtube.com/watch?v=LIwV5bPxVPM",
    channelName: "Parokya ni Edgar",
    channelAvatar: "https://ui-avatars.com/api/?name=Parokya+Ni+Edgar&background=E50914&color=fff",
    views: "44M views",
    timestamp: "9 years ago",
    duration: "4:48",
  },
  {
    id: 6,
    title: "Rivermaya - Kisapmata (Official Music Video)",
    artist: "Rivermaya",
    year: 1997,
    thumbnail: "https://img.youtube.com/vi/yuKpS02pKuA/mqdefault.jpg",
    url: "https://www.youtube.com/watch?v=yuKpS02pKuA",
    channelName: "Rivermaya",
    channelAvatar: "https://ui-avatars.com/api/?name=Rivermaya&background=0D8ABC&color=fff",
    views: "18M views",
    timestamp: "5 years ago",
    duration: "4:42",
  },
  {
    id: 7,
    title: "Eraserheads - Ligaya (Official Lyric Video)",
    artist: "Eraserheads",
    year: 1993,
    thumbnail: "https://img.youtube.com/vi/z69SUwuucHQ/mqdefault.jpg",
    url: "https://www.youtube.com/watch?v=z69SUwuucHQ",
    channelName: "Eraserheads",
    channelAvatar: "https://ui-avatars.com/api/?name=Eraserheads&background=111&color=fff",
    views: "21M views",
    timestamp: "10 years ago",
    duration: "4:32",
  },
  {
    id: 8,
    title: "Parokya ni Edgar - Buloy (Official Music Video)",
    artist: "Parokya ni Edgar",
    year: 2001,
    thumbnail: "https://img.youtube.com/vi/qdGtuXTqpxs/mqdefault.jpg",
    url: "https://www.youtube.com/watch?v=qdGtuXTqpxs",
    channelName: "Parokya ni Edgar",
    channelAvatar: "https://ui-avatars.com/api/?name=Parokya+Ni+Edgar&background=E50914&color=fff",
    views: "30M views",
    timestamp: "12 years ago",
    duration: "4:15",
  },
];

app.get('/mandap/songs', (req, res) => {
  res.json(songs);
});

app.get('/', (req, res) => {
  res.send('Song API is running!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
