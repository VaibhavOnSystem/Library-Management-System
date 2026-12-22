// const express = require('express'); 
// const app = express(); 
// const cors = require('cors'); 
// const mongoose = require("mongoose");
// require('dotenv').config();
// const users = require("./routes/user.js") 
// const books = require("./routes/books.js")
// const admin = require("./routes/admin.js")
// const librarian = require("./routes/librarian.js")
// const home = require("./routes/home.js")

// const allowedOrigins = [
//   "http://localhost:5173",
//   process.env.FRONTEND_URL
// ].filter(Boolean);

// app.use(express.json()); // Parse JSON
// app.use(cors({
//   origin: function (origin, callback) {
//     if (!origin || allowedOrigins.includes(origin)) {
//       callback(null, true);
//     } else {
//       callback(new Error('Not allowed by CORS'));
//     }
//   },
//   credentials: true,
// }));
// app.use("/users",users);
// app.use("/books",books);
// app.use("/admin",admin);
// app.use("/librarian",librarian);
// app.use("/home",home);

// app.get("/", (req, res) => {
//     res.send("API is running...");
//   });
  
// const uri = process.env.MONGO_URI;

//  /* app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`)
//      mongoose.connect(uri);
     
//      console.log("DB Connected")
//   });*/
//   const PORT = process.env.PORT || 5000;

// async function startServer() {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("MongoDB Connected");

//     app.listen(PORT, "0.0.0.0", () => {
//       console.log(`Server running on ${PORT}`);
//     });
//   } catch (error) {
//     console.error("Database connection failed:", error);
//     process.exit(1);
//   }
// }

// startServer();


const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const users = require('./routes/user.js');
const books = require('./routes/books.js');
const admin = require('./routes/admin.js');
const librarian = require('./routes/librarian.js');
const home = require('./routes/home.js');

const normalizeOrigin = (url) => url.trim().replace(/\/+$/, '');

const allowedOrigins = new Set(
  [
    'http://localhost:5173',
    'https://library-management-system-1-pj2b.onrender.com',
    process.env.FRONTEND_URL,
  ]
    .filter(Boolean)
    .map(normalizeOrigin)
);

const corsOptions = {
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.has(normalizeOrigin(origin))) {
      return callback(null, true);
    }
    return callback(null, false);
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};

// Mount CORS before express.json() and routes
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json());

app.use('/users', users);
app.use('/books', books);
app.use('/admin', admin);
app.use('/librarian', librarian);
app.use('/home', home);

app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on ${PORT}`);
    });
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
}

startServer();
