import { ObjectId } from "mongodb";
import { getDB } from "../mongodb.js"
import { comparePassword, hashPassword } from "../helpers/bcrypt.js";
import { signToken } from "../helpers/jwt.js";

export default class User {
    static getCollection() {
        const db = getDB()
        const collection = db.collection('users');

        return collection
    }


    static async findAll() {
        const collection = User.getCollection()
        // diconvert jadi array karena hasil datanya find adalah cursor
        const users = await collection.find().toArray()

        return users
    }

    static async findOne(userId) {
        const collection = User.getCollection()

        // karena userId type string, sedangkan id di mongoDb typenya ObjectId
        const objectId = new ObjectId(userId)

        const user = await collection.findOne({ _id: objectId })

        if (!user) throw new Error(`Error fetching user with ID: ${userId} from the database`)

        return user
    }

    static async register(payload) {
        const collection = User.getCollection()
        const { email, password } = payload

        if (!email | !password) throw new Error("Please input email & password")

        const user = await collection.findOne({ email })

        if (user) throw new Error("Email already taken")
        if (password.length < 5) throw new Error("Password min 5 characters")

        const hashedPass = hashPassword(password)
        const body = {
            email,
            password: hashedPass,
            createdAt: new Date(),
            updatedAt: new Date()
        }

        const newUser = await collection.insertOne(body)

        return {
            _id: newUser.insertedId,
            ...body
        }
    }

    static async login(payload) {
        const collection = User.getCollection()
        const { email, password } = payload

        if (!email | !password) throw new Error("Please input email & password")

        const user = await collection.findOne({ email })

        if (!user) throw new Error("Invalid email/password")

        if (!comparePassword(password, user.password)) throw new Error("Invalid email/password")

        const access_token = signToken({
            id: user._id,
            email: user.email
        })

        return {
            access_token
        }
    }
}

