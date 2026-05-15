const http = require('http');

const fs = require('fs');

const server = http.createServer(function(req, res){

    if(req.url == '/'){

        fs.readFile('index.html', function(error, data){

            res.writeHead(200, {'Content-Type': 'text/html'});

            res.write(data);
            res.end();
        });
    }

    else if(req.url == '/style.css'){

        fs.readFile('style.css', function(error, data){

            res.writeHead(200, {'Content-Type': 'text/css'});

            res.write(data);
            res.end();
        });
    }
});

server.listen(3000);

console.log("Server running on port 3000");