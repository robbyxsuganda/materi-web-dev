import jwt from 'jsonwebtoken'
const secretKey = 'secret'

const signToken = (payload) => {
    return jwt.sign(payload, secretKey)
}

const verifyToken = (token) => {
    return jwt.verify(token, secretKey)
}

export { signToken, verifyToken }