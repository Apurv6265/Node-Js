// const http = require("http");
// //http is used to create server.

// http.createServer((req,res)=>{
//        res.write("<h1> Welcome to First Node JS Program </h1>");
//        res.end();
// }).listen(8000);

// const http = require("http");
// http.createServer((req,res)=>{
//     res.write("<h1> Welcome to BHopal </h1>");
//     res.end( 'server end' );
// }).listen(9000);


// const http = require("http");
// http.createServer((req,res)=>{
//     res.write("<h1> hello world </h1>");
//     res.end("<h2> server end </h2>");
// }).listen(8080,()=>{
//     console.log("server running");
// });

const http = require("http");
http.createServer((req,res)=>{
       res.write("<h1>Hello Node Js</h1>");
       res.end("<h3> server end....</h3>");
}).listen(1000,()=>{
    console.log("server is running....")
});