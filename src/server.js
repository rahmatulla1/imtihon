import express from 'express'
import { carsRouter, customersRouter, ordersRouter, paymentsRouter } from './routes/index.js'
import { config } from 'dotenv'
config()

const server = express()
server.use(express.json())

server.use(carsRouter)
server.use(customersRouter)
server.use(ordersRouter)
server.use(paymentsRouter)

server.listen(process.env.PORT, ()=> console.log('server is running on port'))