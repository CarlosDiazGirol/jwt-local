const jwt = require('jsonwebtoken')

const accessTokenSecret = process.env.ACCES_TOKEN_SECRET || "unsecretoalfanumerico"

const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization

  if(authHeader) {
    const token = authHeader.split(' ')[1] 

    jwt.verify(token, accessTokenSecret, (err, user) => {
      if(err) {
        return res.status(403).json({message: "forbidden"})
      }
      req.user = user
      next()
    })
  } else {
    res.status(401).json({message: 'unauthorized'})
  }
}

module.exports = authenticateJWT

