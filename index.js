const express = require('express');
const app = express();
const port = 4000;
const userRouter = require('./routes/userRoute');
const sequelize = require('./utils/db');
const path = require('path');
const cors = require('cors');


// Middleware to parse JSON requests    
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: '*',   // allow all origins (dev only)
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));
app.use('/users', userRouter);
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

sequelize.sync().then(() => {
    console.log('Database & tables created!');
    app.listen(port, () => {
        console.log(`Server is running at http://localhost:${port}`);
    }
    );
});

