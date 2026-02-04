const express = require("express"); // importa o servidor express 
const cors = require("cors"); 

require("dotenv").config(); //importa dados do .env

const app = express (); // inicia o servidor 

const db = require("./db"); // importamos a conexão com o banco

app.use( cors() );
app.use( express.json() ); 



// Criar as rotas de acesso 

/**
 * Rotas que entrenga as tarefas cadastradas no banco de dados
 * 
 */
app.get( "/tarefas",(req, res) =>{
    // o que entregar quando a rota for acessada 
   // res.send('<h1> Servidor rodando <h1>');
    let comando = "SELECT * FROM tarefas_t103.tarefas"; 
    
    db.query(comando, (erro, dados) => {
        
        if(erro){

         return res.status(500).json(erro);
        }
        else
        {
            res.json ( dados );
        }
    });

});



app.listen (process.env.PORT, () => {
        console.log ("Servidor rodando na porta " + process.env.PORT )
});
