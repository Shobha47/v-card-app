 async function GoogleSignUp (req, res) {

    try {
        // Extract user info from the Google response
        const { sub, email, name, picture } = googleResponse.data;

        console.log("Google data", {googleResponse})
        // Return the JWT and user information to the client
        res.status(200).json({ token: userJwt, user: { id: sub, email, name, picture } });
    } catch (error) {
        console.error('Error verifying Google token:', error);
        res.status(401).json({ error: 'Invalid Google token' });
    }
};

module.exports = {
    GoogleSignUp
}
