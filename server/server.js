const express = require("express");
const app = express();
require('dotenv').config();
const cors = require("cors");
const bodyParser = require('body-parser');
const port = 3002;
const Razorpay = require('razorpay')
const path = require('path');

const SignUpRoute = require("./src/signup/SignUpRoute");
const AdminSignUpRoute = require("./src/adminSignup/AdminSignUpRoute")
const signInRoute = require('./src/signin/SignInRoute');
const UserRoute = require("./src/user/UserRoute");
const AdminRoute = require('./src/admin/AdminRoute');
const ForgotPasswordRoute = require("./src/forgotpassword/ForgotPasswordRoute");
const GoogleSignupRoute = require("./src/googleSignup/GoogleSignupRoute")
const AboutMeRoute = require('./src/aboutme/AboutMeRoute')
const ServiceRoute = require('./src/service/ServiceRoute')
const QRCodeRoute = require('./src/qrcode/QRCodeRoute')
const ContactRoute = require('./src/contact/ContactRoute')
const ProfileRoute = require('./src/profilePicture/ProfileRoute')
const VcfRoute = require('./src/vcf/VcfRoute');
const PaymentRoute = require('./src/payment/PaymentRoute');
const PublicDataRoute = require('./src/publicData/PublicDataRoute')
const PhoneVerifyRoute = require('./src/phoneVerification/PhoneVerifyRoute');
const CompanyInfoRoute = require('./src/companyInfo/CompanyInfoRoute');
const BusinesscardRoute = require('./src/businessCard/BusinessCardRoute')
const Middleware =  require('./src/middlerware/MiddleWare');
const { error } = require("console");

// Serve static files from 'uploads' directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Middleware to parse JSON bodies
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:3000', // Replace with your client URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(bodyParser.json());
app.use('/signup', SignUpRoute);
app.use('/admin-signup', AdminSignUpRoute);
app.use('/signin', signInRoute);
app.use('/auth', GoogleSignupRoute);
app.use('/newPassword', ForgotPasswordRoute);
app.use('/payment', PaymentRoute);
app.use('/public', PublicDataRoute);
app.use('/public', PublicDataRoute);
app.use('/verify-phone', PhoneVerifyRoute);
app.use(Middleware);
app.use('/admin', AdminRoute);
app.use('/user', UserRoute);
app.use('/companyinfo', CompanyInfoRoute);
app.use('/businesscard', BusinesscardRoute);
app.use('/aboutme', AboutMeRoute);  
app.use('/service', ServiceRoute);
app.use('/qr-code', QRCodeRoute);
app.use('/contact', ContactRoute);
app.use('/profile-picture', ProfileRoute); 
app.use('/vcf', VcfRoute);
  
app.get('/api/get-razorpay-key', (req, res) => {
  const razorpayKey = process.env.RAZORPAY_KEY; // Ensure this is set in your .env file
  if (razorpayKey) {
      res.json({ key: razorpayKey });
      console.log("Razorpay Key", razorpayKey);
  } else {
      res.status(500).json({ error: 'Razorpay key not found' });
      console.log("Razorpay Key error", error);
  }
});   
   
app.get('/', (req, res) => {  
  res.send('Welcome to my server!');       
});

app.listen(port, () => {   
  console.log(`Server is running on http://localhost:${port}`);   
});  
     