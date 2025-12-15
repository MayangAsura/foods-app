const JWT = require('jsonwebtoken')

module.exports = async (req, res, next) => {
    try {
        const token = req.headers['authorization'].split(' ')[1]
        JWT.verify(token, process.env.JWT_SECRET, (err, decode) => {
            if(err){
                res.status(500).send({
                    success:false,
                    message: 'Hak akses tidak dikenal'
                })
            }else{
                if(req.body){
                    req.body.id = decode.id
                }else{
                    // console.log(req.params.id, decode.id)
                    req.params.id = decode.id
                }
                next();
            }
        })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message: 'Kredensial tidak valid',
            error
        })
    }
}