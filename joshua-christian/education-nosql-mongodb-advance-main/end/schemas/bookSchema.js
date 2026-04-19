import Book from "../models/Book.js";

const bookTypeDefs = `#graphql
  # "Type" 
  type Book {
    _id : ID 
    title: String
    author: String
    userDetail : UserDetail
    createdAt : String
    updatedAt : String
  }

  type UserDetail {
    _id : String
    email : String,
    password : String,
    createdAt : String,
    updatedAt : String
  }

  # "Query"
  type Query {
    books: [Book]
    book(bookId : ID) : Book
    bookAuthor(authorName : String) : [Book]
  }

  # "Input" 
  input BookInput {
    title: String
    author: String
  }

  # "Mutation" 
  type Mutation {
    addBook(payload : BookInput): Book
  }
`;

const bookResolvers = {
  Query: {
    books: async (parent, args, contextValue, info) => {
      try {
        // untuk authentication
        contextValue.authN()

        const books = await Book.findAll()
        return books
      } catch (error) {
        throw error
      }

    },
    book: async (parent, args, contextValue, info) => {
      try {
        // untuk authentication
        contextValue.authN()

        const { bookId } = args
        const book = await Book.findOne(bookId)

        return book
      } catch (error) {
        throw error
      }
    },
    bookAuthor: async (parent, args, contextValue, info) => {
      try {
        // untuk authentication
        contextValue.authN()

        const { authorName } = args
        const books = await Book.findAuthor(authorName)

        return books
      } catch (error) {
        throw error
      }
    }
  },
  Mutation: {
    addBook: async (parent, args, contextValue, info) => {
      try {
        // untuk authentication
        const user = contextValue.authN()

        const { payload } = args
        const newBook = await Book.create(payload, user.id)

        return newBook
      } catch (error) {
        throw error
      }
    }
  }
};

export { bookTypeDefs, bookResolvers }