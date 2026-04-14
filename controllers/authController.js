const jwt = require('jsonwebtoken')

const accessTokenSecret = process.env.ACCES_TOKEN_SECRET || "unsecretoalfanumerico"

const users = [
  {username: 'data', password: 'password12345'},
  {username: 'carlos', password: 'password12345'}
]

const login = (req, res) => {
  const { username, password } = req.body

  if(!username || !password) {
    return res.status(400).json({message: "Necesitas el usuario y contraseña para entrar"})
  }
  const user = users.find(u => u.username === username && u.password === password)

  if(user) {
    const accessToken = jwt.sign({username: user.username}, accessTokenSecret, {expiresIn: '20m'})
    res.status(200).json({accessToken})
  } else {
    res.status(401).json({message: "usuario o password invalida"})
  }
}

module.exports = { login }