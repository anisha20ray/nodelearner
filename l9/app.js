//serve html files i.e export html files from the server i.e backend to the client i.e frontend

const http=require('http');
const path=require('path');
const fs=require('fs');

const server=http.createServer((req,res)=>{
res.writeHead(200,{'Content-Type':'text/html'})
const filePath=__dirname+'/index.html';

//const dirPath=path.join(__dirname,'index.html');  //__dirname is the current directory path

const htmlContent=fs.readFileSync(filePath,'utf-8');  //fs.readFileSync(__dirname+'/index.html')
//const htmlContent=fs.readFileSync(dirPath,'utf-8');
res.end(htmlContent);
});

server.listen(3000);