import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { userTypeDefs, userResolvers } from './schemas/userSchema.js';
import { bookTypeDefs, bookResolvers } from './schemas/bookSchema.js';
import { authentication } from './middlewares/authentication.js';

const server = new ApolloServer({
    typeDefs: [userTypeDefs, bookTypeDefs],
    resolvers: [userResolvers, bookResolvers],
});

const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
    context: async ({ req }) => {
        return {
            authN: () => authentication(req)
        }
    }
});

console.log(`🚀  Server ready at: ${url}`);