const express = require('express')
const app = express()
const userRouter = require('./router/userRouter')
const path = require('path')
const PORT = 3000


app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use('/',userRouter)


app.listen(PORT,(error)=>{
    if(error) 
        console.log(error)
    else{

        console.log(`server is running in http://localhost:${PORT}`)
    }
})

