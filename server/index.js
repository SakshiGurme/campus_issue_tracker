require('dotenv').config();
const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');

const app=express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API is running..');
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/complaints', require('./routes/complaints'));

mongoose.connect(process.env.MONGO_URI)
.then(() =>
{
    console.log('MongoDB connected');
    app.listen(process.env.PORT || 5000,() => {
        console.log('Server running on port ' +(process.env.PORT || 5000));
    });
    
})
.catch((err)=> console.log('DB connection error:', err.message));