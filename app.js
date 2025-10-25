import express from "express";

//create express app
const app = express();

//middleware
app.use(express.json());

const port = 5000;

try{
    app.listen(port, ()=>{
        console.log('Listening to port 5000...');
    });
}catch(e){
    console.log(e);
}

app.get('/Hazel', async (request, response) =>{
    response.status(200).json({message: "Hello Im Hazel!"});
});