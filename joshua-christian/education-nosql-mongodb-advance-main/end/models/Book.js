import { ObjectId } from "mongodb";
import { getDB } from "../mongodb.js"

export default class Book {
    static getCollection() {
        const db = getDB()
        const collection = db.collection('books');

        return collection
    }


    static async findAll() {
        const collection = Book.getCollection()
        // diconvert jadi array karena hasil datanya find adalah cursor
        const books = await collection.find().toArray()

        return books
    }

    static async findOne(bookId) {
        const collection = Book.getCollection()

        // karena bookId type string, sedangkan id di mongoDb typenya ObjectId
        const objectId = new ObjectId(bookId)

        const book = await collection.findOne({ _id: objectId })

        if (!book) throw new Error(`Error fetching book with ID: ${bookId} from the database`)

        return book
    }

    static async create(payload, userId) {
        const collection = Book.getCollection()
        const { title, author } = payload

        if (!title | !author) throw new Error("Please input title & author")

        const body = {
            title,
            author,
            userId,
            createdAt: new Date(),
            updatedAt: new Date()
        }

        const newBook = await collection.insertOne(body)

        return {
            _id: newBook.insertedId,
            ...body
        }
    }

    static async findAuthor(authorName) {
        const collection = Book.getCollection()

        const books = await collection.aggregate(
            [
                { $match: { author: authorName } },
                {
                    $lookup: {
                        from: 'users',
                        localField: 'userId',
                        foreignField: '_id',
                        as: 'userDetail'
                    }
                },
                { $unwind: { path: '$userDetail' } },
                { $project: { 'userDetail.password': 0 } }
            ]
        ).toArray()

        return books
    }
}

