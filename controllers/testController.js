const testUserController = (req, res) => {
    try {
        return res.status(200).send({success: true, message: "Test user data API"})
        // return res.status(200).send("<h1>Test User Data</h1>")
    } catch (error) {
        console.log('error in test API ', error)
    }
}

module.exports = {testUserController}
