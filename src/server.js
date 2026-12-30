import http from 'http';import crypto from 'crypto';import fs from 'fs';
const models=JSON.parse(fs.readFileSync(new URL('../models.json',import.meta.url)));
const keys=new Map(); // hashed only in real Firebase plan
http.createServer((req,res)=>{res.setHeader('content-type','application/json');
if(req.url==='/health')return res.end(JSON.stringify({ok:true,models:models.models.length,hosted:false}));
if(req.url==='/v1/models')return res.end(JSON.stringify(models));
if(req.url==='/v1/chat/completions'&&req.method==='POST'){if(!req.headers.authorization)return res.writeHead(401).end(JSON.stringify({error:'missing api key'}));return res.writeHead(501).end(JSON.stringify({error:'model hosting not deployed yet'}));}
res.writeHead(404).end(JSON.stringify({error:'not found'}))}).listen(process.env.PORT||3000);
