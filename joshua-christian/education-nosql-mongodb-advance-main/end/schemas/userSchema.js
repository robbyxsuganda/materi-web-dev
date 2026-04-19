import User from '../models/User.js'

const userTypeDefs = `#graphql
  # "Type"
  type User {
    _id : String
    email : String,
    password : String,
    createdAt : String,
    updatedAt : String
  }

  type Token {
    access_token : String
  }

  # "Query" 
  type Query {
    users: [User]
    user(userId : ID) : User
  }

  # "Input"  
  input UserInput {
    email : String,
    password : String
  }

  # "Mutation" 
  type Mutation {
    register(payload : UserInput): User
    login(payload : UserInput): Token
  }
`;

const userResolvers = {
  Query: {
    users: async () => {
      try {
        const users = await User.findAll()
        return users
      } catch (error) {
        throw error
      }
    },
    user: async (parent, args, contextValue, info) => {
      try {
        const { userId } = args
        const user = await User.findOne(userId)

        return user
      } catch (error) {
        throw error
      }
    }
  },
  Mutation: {
    register: async (parent, args, contextValue, info) => {
      try {
        const { payload } = args

        const newUser = await User.register(payload)

        return newUser
      } catch (error) {
        throw error
      }
    },
    login: async (parent, args, contextValue, info) => {
      try {
        const { payload } = args

        const token = await User.login(payload)

        return token
      } catch (error) {
        throw error
      }

    },
  }
};

export { userTypeDefs, userResolvers }