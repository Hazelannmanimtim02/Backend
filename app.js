/*import express from "express";
import 'dotenv/config.js';
import bookRoutes from "./routers/BookRoutes.js";
import cors from "cors";

//create express app
const app = express();


//enable cors tp fronted
let corsOptions = {
    origin: process.env.ORIGIN
}

//middleware
app.use(express.json());
app.use(cors(corsOptions));





//middleware
app.use(express.json());

//this is use to log the request on the console
app.use((req, res, next)=>{
    console.log(req.path, req.method);
    next();
})

const port = 5000;

app.use('/book',bookRoutes);

try{
    app.listen(process.env.PORT|| 3000, ()=>{
        console.log(`Listening to port ${process.env.PORT || 3000}...`);
    });
}catch(e){
    console.log(e);
}*/






import express from "express";
import 'dotenv/config.js';
import studentRoutes from "./routers/studentRoutes.js";
import cors from "cors";

//create express app
const app = express();

//enable cors to fronted
let corsOptions = {
    origin: process.env.ORIGIN
}

//middleware
app.use(express.json());
app.use(cors(corsOptions));


//middleware
app.use(express.json());

const port = 5000;
app.use('/student',studentRoutes);

try{
    app.listen(process.env.PORT|| 3000, ()=>{
        console.log(`Listening to port ${process.env.PORT || 3000}...`);
    });
}catch(e){
    console.log(e);
}

