const http = require('http');
const fs = require('fs');
const { log, error } = require('console');

const host = '127.0.0.1'
const port =7000

const server = http.createServer((req, res)=>{
    switch(true){
        case req.url==='/'&& req.method ==='GET': 
            res.setHeader('content-type', 'application/json;charset:utf-8')
            res.writeHead(200)
            res.end(JSON.stringify({message:'Hello'}))
            break
        case req.url ==='/actors' && req.method==="GET":
            fs.readFile('./actors.json', (err, file)=> {
                if(err){
                    res.setHeader('content-type', 'application/json;charset:utf-8')
                    res.writeHead(500);
                    res.end(JSON.stringify({error: 'Szerver hiba a fajl olvasásakor'
                        
                    }))
                    return
                }
                res.setHeader('content-type', 'application/json;charset:utf-8')
                res.writeHead(200)
                res.end(file)
            });
            break;
        
        case req.url==='/actorts' && req.method ==='POST':
            let body =''

            req.on('date', (chunk)=>{
                body += chunk.toString()
            })

            req.on('end', ()=>{
                const newActor = JSON.parse(body)

                fs.readFile('./actors.json', (err, file) =>{
                    if(!body.trim()){
                    res.statusCode=400
                    res.end(JSON.stringify({
                    error:"Hianytó tőrzs (body)"
                    }))
                    return
                }
                let newActor
                newActor = JSON.parse(body)
                })

                const actors = JSON.parse(file)

                fs.readFile('./actors.json', (err, file)=>{
                    if (err){
                        res.statusCode=500
                        res.end(JSON.stringify({
                            error: 'Szerver hiba a fájl olvasásakor'
                        }))
                        return
                    }
                    const actors = JSON.parse(file)

                    let maxID=0
                    for(const actor of actors){
                        if ( actor.id>maxID){
                            maxID=actor.id
                        }
                    }
                    
                    newActor.id=maxID+1
                    actors.push(newActor)

                    fs.writeFile('./actors.json', actors, ()=>{
                        res.end(JSON.stringify(newActor))
                    } )

                })
            })
            
         

            break
        
        default:
            res.setHeader('content-type', 'application/json;charset:utf-8')
            res.writeHead(404)
            res.end(JSON.stringify({error:'404 - Nem elérhető'}))
        
    } 
});

server.listen(port, host, ()=>{
    console.log(`A szerver itt fut: http://${host}:${port}`)
})