// npm install @apollo/server express graphql cors body-parser
import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@apollo/server/express4'
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer'
import express from 'express'
import http from 'http'
import cors from 'cors'
import bodyParser from 'body-parser'
import { readFileSync } from 'fs';
import setUpDB from './src/configBD/setupDB.js'
import resolvers from './src/apolloConfig/resolvers/index.js';
import { MacroProceso } from './src/apolloConfig/dataSouruce/macroProceso.js'
import { User } from './src/apolloConfig/dataSouruce/user.js'
import { validarToken } from './src/utils/AuthHelper.js'

const typeDefs = readFileSync('./schema.graphql', { encoding: 'utf-8' })

export interface MyContext {
  dataSources: {
    macroProcesoAPI: MacroProceso
    userAPI: User
  },
  user: any
}

const app = express()

const httpServer = http.createServer(app)
setUpDB()

const server = new ApolloServer<MyContext>({
  typeDefs,
  resolvers,
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
});
await server.start();

app.use(
  '/',
  cors<cors.CorsRequest>(),
  bodyParser.json(),
  // expressMiddleware accepts the same arguments:
  // an Apollo Server instance and optional configuration options
  expressMiddleware(server, {
    context: async ({ req }) => {
      let token: string
      let user = null
      if (req.headers.authorization) {
        token = req.headers.authorization ?? ''
        const payload = validarToken(token)
        user = payload
      }

      return {
        dataSources: {
          macroProcesoAPI: new MacroProceso(),
          procesoAPI: new MacroProceso(),
          userAPI: new User(),

        },
        user
      }
    },
  }),
);

// Modified server startup
await new Promise<void>((resolve) => httpServer.listen({ port: 4000 }, resolve));
console.log(`🚀 Server ready at http://localhost:4000/`);