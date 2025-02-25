import express from 'express'

const app = express()
app.use(express.json())

const PORT = 3000

app.get('/ping', (_req, res) =>{
    console.log('index.ts is ping ✅')
    res.send('index.ts es ping ✅')
})

app.listen(PORT, ()=>{
    console.log(`Server runnning on port ${PORT} ✅`)
})
