const express = require('express');
const bodyParser = require('body-parser')


const database = require('./config/db');
const Routes = require('./routes/index')

const port = 3001;
const app = express();

database();

// body Parser

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.json())

app.use('/api', Routes)



app.listen(port, (err) => {
    if(!err) {
        console.log(`server started on http://localhost:${port}`);
    }
});