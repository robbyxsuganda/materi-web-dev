import { ObjectId } from "mongodb"
import { verifyToken } from "../helpers/jwt.js"

const authentication = (req) => {
    const { authorization } = req.headers

    if (!authorization) throw new Error('Please login first')

    const access_token = authorization.split(" ")[1]

    const decoded = verifyToken(access_token)
    decoded.id = new ObjectId(decoded.id)

    return decoded
}

export {
    authentication
}