import express from 'express';
import mainRoutes from './routes/mainRoutes';

const app = express();

app.use(express.static("public"));

app.use("/",mainRoutes)

const port = process.env.PORT || 3000;

app.listen(port, ()=>{
    console.log(`Rodando na porta ${port}`)
})