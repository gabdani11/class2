let express = require("express")
let app = express()
app.get('/',(req,res)=>{
    res.send("Hello World")
})
app.get('/about',(req,res)=>{
    res.send("Hello from about ")
})
app.get('/pages',(req,res)=>{
    res.send("Hello from pages")
})
app.listen(3000);