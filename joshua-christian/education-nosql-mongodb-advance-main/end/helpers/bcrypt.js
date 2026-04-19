import bcrypt from 'bcryptjs'

const hashPassword = (pass) => {
    return bcrypt.hashSync(pass)
}

const comparePassword = (pass, hashedPass) => {
    return bcrypt.compareSync(pass, hashedPass)
}

export { hashPassword, comparePassword }