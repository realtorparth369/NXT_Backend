const express = require('express');
const connection = require('../../../connection');
const router = express.Router();
const jwt = require('jsonwebtoken');
require('dotenv').config();
const otpGenerator = require('otp-generator');
const nodemailer = require('nodemailer');
const multer = require('multer');

const app = express();
const fs = require("fs");

const upload = multer({storage:multer.memoryStorage()});





// Advisor side Authentication
router.post('/signup', (req,res) => {
	// console.log("Hello")
	console.log(req.body);
	let user = req.body;
	query = "select email,password from user where email=?"
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			if(results.length <=0){
				query = "insert into user(firstname,lastname,contactNumber,email,password,companyassociatedwith,otp) values(?,?,?,?,?,?,'')";
				connection.query(query,[user.firstname,user.lastname,user.contactNumber,user.email,user.password,user.companyassociatedwith],(err,results)=>{
					if(!err){
						return res.status(200).json({message:"Succesfully Registered"});
					}else{
						return res.status(500).json(err);
					}
				});
			}else{
				return res.status(400).json({message:"Email Already Exist"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
});




router.post('/verification',(req,res)=>{
	const user = req.body;
	console.log(user);
	query = "select otp from user where otp=?";
	connection.query(query,[user.otp], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].otp !=user.otp){
				return res.status(401).json({message: "Incorrect OTP"});
			}else if(results[0].otp === user.otp){

				const response = { otp: results[0].otp }
				res.status(200).json({message: "Successfully Loged In"});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
});





router.post('/client/secure/gateway/login', (req,res) => {
	console.log("hello");
	const user = req.body;
	// query = "select email,password from client_user where email=?";
	// connection.query(query,[user.email], (err,results)=>{
		// if(!err){
			if(user.password != "JOE1973!$$" || user.email != "PlanNXTstream"){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(user.password === "JOE1973!$$" || user.email ==="PlanNXTstream"){



				
				console.log(user.email);


				// const response = { email: results[0].email }
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({message: "Success"});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		// }else{
		// 	return res.status(500).json(err,{server:"server down"});
		// }
	// });

});


const crypto = require('crypto');

// Key and initialization vector (IV)
const algorithm = 'aes-256-cbc';
// const key = crypto.randomBytes(32); // 256-bit key
// const iv = crypto.randomBytes(16);  // 128-bit IV

const key = Buffer.from('12345678901234567890123456789012', 'utf8'); // 32 bytes for AES-256
const iv = Buffer.from('1234567890123456', 'utf8');                  // 16 bytes for AES

// Encrypt function
function encrypt(text) {
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return encrypted;
}

// Decrypt function
function decrypt(encryptedText) {
    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
}

// Example usage
// const message = 'Hello, World!';
// const encryptedMessage = encrypt(message);
// const decryptedMessage = decrypt(encryptedMessage);

// console.log('Original Message:', message);
// console.log('Encrypted Message:', encryptedMessage);
// console.log('Decrypted Message:', decryptedMessage);







const { promisify } = require('util');

const queryAsync = promisify(connection.query).bind(connection);

const twilio = require('twilio')(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

router.post('/clientsignup', async (req, res) => {
  try {
    const user = req.body;
    const client = user?.value;

    if (
      !client?.firstname ||
      !client?.lastname ||
      !client?.email ||
      !client?.password ||
      !user?.number
    ) {
      return res.status(400).json({
        message: 'Please provide all required signup details'
      });
    }

    const email = client.email.trim().toLowerCase();
    const mobileNumber = String(user.number).trim();

    const existingUsers = await queryAsync(
      'SELECT email FROM client_user WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        message: 'Email Already Exist'
      });
    }

    const encryptedClientPassword = encrypt(client.password);

    const emailOTP = otpGenerator.generate(4, {
      digits: true,
      alphabets: false,
      upperCase: false,
      specialChars: false
    });

    const mobileOTP = otpGenerator.generate(4, {
      digits: true,
      alphabets: false,
      upperCase: false,
      specialChars: false
    });

    await queryAsync(
      `INSERT INTO client_user
      (firstname, lastname, contactNumber, email, password, companyassociatedwith, otp, mobile_otp)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        client.firstname,
        client.lastname,
        mobileNumber,
        email,
        encryptedClientPassword,
        client.companyassociatedwith || '',
        emailOTP,
        mobileOTP
      ]
    );

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'ParamSolutions.inc - Email Verification',
      text: `Dear ${client.firstname} ${client.lastname},

Your verification code is:

${emailOTP}

If you did not recently attempt to sign up for PlanStreamer and are concerned about the security of your account, please contact our Customer Service Team immediately.

Sincerely,
PlanStreamer.`
    };

    const emailPromise = transporter.sendMail(mailOptions);

    const smsPromise = twilio.messages.create({
      from: process.env.TWILIO_PHONE_NUMBER,
      to: mobileNumber,
      body: `Your verification code from www.PlanStreamer.com is ${mobileOTP}. Don't share this code with anyone; our employees will never ask for this code.`
    });

    const [emailResult, smsResult] = await Promise.allSettled([
      emailPromise,
      smsPromise
    ]);

    if (emailResult.status === 'rejected') {
      console.error('Signup email delivery failed:', emailResult.reason);
    }

    if (smsResult.status === 'rejected') {
      console.error('Signup SMS delivery failed:', smsResult.reason);
    }

    const response = { email };

    const accessToken = jwt.sign(
      response,
      process.env.ACCESS_TOKEN,
      { expiresIn: '7d' }
    );

    return res.status(200).json({
      token: accessToken,
      message: 'Registration successful. Verification codes have been generated.',
      emailSent: emailResult.status === 'fulfilled',
      mobileOTPSent: smsResult.status === 'fulfilled'
    });

  } catch (error) {
    console.error('Client signup error:', error);

    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        message: 'Email Already Exist'
      });
    }

    return res.status(500).json({
      message: 'Unable to register client. Please try again.'
    });
  }
});










// Client side Authentication
router.post('/advisorthrough/clientsignup', (req,res) => {
	console.log("signupclient")
	console.log(req.body);
	let user = req.body;



	// **************************************

			query = "insert into invite_advisor(client_email,advisor_email) values(?,?)";
			connection.query(query,[user.value.email,user.uniqueEmail],(err,results)=>{






				query = "select email,password from client_user where email=?"
				connection.query(query,[user.email],(err,results)=>{
					if(!err){
						if(results.length <=0){

							const encryptedClientPassword = encrypt(user.value.password);
							query = "insert into client_user(firstname,lastname,contactNumber,email,password,companyassociatedwith) values(?,?,?,?,?,?)";
							connection.query(query,[user.value.firstname,user.value.lastname,user.number,user.value.email,encryptedClientPassword,user.value.companyassociatedwith],(err,results)=>{
								if(!err){

					console.log("inside")

							const OTP = otpGenerator.generate(4, {
						        digits: true, alphabets: false, upperCase: false, specialChars: false
						    });
						    console.log("Verification Code is "+OTP);
						    const OTP1 = otpGenerator.generate(4, {
						        digits: true, alphabets: false, upperCase: false, specialChars: false
						    });
						    console.log("Verification Code is "+OTP1);

							var transporter = nodemailer.createTransport({
							  service: 'gmail',
							  auth: {
							    user: process.env.EMAIL_USER,
							    pass: process.env.EMAIL_PASS
							  }
							});

							var mailOptions = {
							  from: process.env.EMAIL_USER,
							  to: user.value.email,
							  subject: 'ParamSolutions.inc',
							  text: `Dear `+user.value.firstname+` `+user.value.lastname+`, 

			Your verification code is:

			`+OTP+`

			If you Did not recently attempt to Sign Up for PlanStreamer and are concerned about the security of your account, please contact our Customer Service Team immediatly

			Sincerely

			PlanStreamer.`
							};
							  // text: `Hello from ParamSolutions.inc Thanks to connect with our Team. Your OTP is `+OTP+`. This OTP will not used after 5 Minutes so Please Hurry up to Signin we will catch you there...`


							transporter.sendMail(mailOptions, function(error, info){
							  if (error) {
							    console.log(error);
							  } else {
							    console.log('Email sent: ' + info.response);
							  }
							});



							otpquery = "update client_user set otp="+OTP+" where email=?";
							connection.query(otpquery,[user.value.email],(error,result)=>{
								if(!error){
									console.log("OTP saved Succesfully");
								}else{
									console.log("OTP not Saved");
								}
							});
							// console.log(user.email);
							var secret_mobile_id = process.env.TWILIO_ACCOUNT_SID;
							var mobile_auth_token = process.env.TWILIO_AUTH_TOKEN;
							var twilio = require('twilio')(secret_mobile_id,mobile_auth_token)
							twilio.messages.create({
								from: process.env.TWILIO_PHONE_NUMBER,
								to: user.number,
								body: "Your verification code from www.PlanStreamer.com is "+OTP1+". Don't Share this code with anyone; our Employees will Never ask for this code."
							})
							.then((res)=>console.log("message sent"))
							.catch((err)=> {console.log(err)});
							
								// body: "Hello "+user.value.firstname+" "+user.value.lastname+" , Your One Time Password from PlanStreamer is "+OTP1+"."


							otpquery2 = "update client_user set mobile_otp="+OTP1+" where email=?";
							connection.query(otpquery2,[user.value.email],(error,result)=>{
								if(!error){
									console.log("OTP1 saved Succesfully");
								}else{
									console.log("OTP1 not Saved");
								}
							});

							const response = { email: user.value.email }
							const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
							return res.status(200).json({token: accessToken});
									// return res.status(200).json({message:"Succesfully Registered"});
								}else{
									console.log(err);
									return res.status(500).json(err);
								}
							});
						}else{
							return res.status(400).json({message:"Email Already Exist"});
						}
					}else{
						return res.status(500).json(err,{server:"server down"});
					}
				});
							




			});
			
		



	// **************************************



});









router.post('/clientlogin', (req,res) => {
	console.log("hello");
	const user = req.body;
	query = "select email,password from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			// const decryptedInputPassword = decrypt(user.password);
			const decryptedOutputPassword = decrypt(results[0].password);
			// console.log(decryptedOutputPassword)
			if(results.length <= 0 || decryptedOutputPassword !=user.password){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(decryptedOutputPassword === user.password){



				console.log(user.email);
				var secret_mobile_id = process.env.TWILIO_ACCOUNT_SID;
				var mobile_auth_token = process.env.TWILIO_AUTH_TOKEN;
				var twilio = require('twilio')(secret_mobile_id,mobile_auth_token)
				twilio.messages.create({
					from: process.env.TWILIO_PHONE_NUMBER,
					to: process.env.TWILIO_PHONE_NUMBER_TO,
					body: "Hello "+user.email+" , this is from planstreamer"
				})
				.then((res)=>console.log("message sent"))
				.catch((err)=> {console.log(err)});

				const response = { email: results[0].email }
				const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: accessToken});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err,{server:"server down"});
		}
	});

});





router.post('/clientverification',(req,res)=>{
	const user = req.body;
	console.log(user);
	query = "select otp from client_user where otp=?";
	connection.query(query,[user.otp], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].otp !=user.otp){
				return res.status(401).json({message: "Incorrect OTP"});
			}else if(results[0].otp = user.otp){

				const response = { otp: results[0].otp }
				res.status(200).json({message: "Successfully Loged In"});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
});







router.post('/clientmobileotpverification',(req,res)=>{
	const user = req.body;
	console.log(user);
	query = "select mobile_otp from client_user where mobile_otp=?";
	connection.query(query,[user.mobile_otp], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].mobile_otp !=user.mobile_otp){
				return res.status(401).json({message: "Incorrect OTP"});
			}else if(results[0].mobile_otp = user.mobile_otp){

				const response = { mobile_otp: results[0].mobile_otp }
				res.status(200).json({message: "Successfully Loged In"});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
});




router.post('/clientresetpassword',(req,res)=>{
	const user = req.body;
	console.log(user);
	query = "select email,id from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			if(results.length <= 0){
				return res.status(401).json({err: "Incorrect Email"});
			}else if(results[0].email === user.email){
				var transporter = nodemailer.createTransport({
				  service: 'gmail',
				  auth: {
				    user: process.env.EMAIL_USER,
				    pass: process.env.EMAIL_PASS
				  }
				});

				var mailOptions = {
				  from: process.env.EMAIL_USER,
				  to: user.email,
				  subject: 'ParamSolutions.inc',
				  text: `Reset Password Go to this Link : http://www.planstreamer.com/client/resetp/`+results[0].id+``
				};


				transporter.sendMail(mailOptions, function(error, info){
				  if (error) {
				    console.log(error);
				  } else {
				    console.log('Email sent: ' + info.response);
				  }
				});
				res.status(200).json({message: "Successfully Loged In"});
			}else{
				return res.status(400).json({err: "Incorrect Email"});
			}
				
				// query = "update client_user set password=? where email=?";
				// connection.query(query,[user.password,user.email],(err,results)=>{
				// 	if(!err){
						// return res.status(200).json({message:"Succesfully Update"});
				// 	}else{
				// 		return res.status(500).json(err);
				// 	}
				// });
		}else{
			return res.status(500).json({err: "Server has Down"});
		}
	});
});






router.post('/newresetpassword',(req,res)=>{
	const user = req.body;
	console.log("new password");
	console.log(user.id);
	query = "select email,id from client_user where id=?";
	connection.query(query,[user.id],(err,results)=>{
		if(!err){
			if(results.length <= 0){
				return res.status(401).json({message: "Incorrect Username"});
			}else if(results[0].id = user.id){
				
				const encryptedClientPassword = encrypt(user.pass);
				query = "update client_user set password=? where id=?";
				connection.query(query,[encryptedClientPassword,user.id],(err,results)=>{	
					return res.status(200).json({message:"Succesfully Update"});
				});
			}else{
				return res.status(400).json(err);
			}
		}else{
			return res.status(500).json(err);
		}
	});
});




router.post('/client/personalinfo',(req,res)=>{
	const user = req.body.email;
	// console.log("personalInfo");
	// console.log(req.body.email);
	query = "select firstname from client_user where email=?";

	connection.query(query,[user], (err,results)=>{
		if(!err){
			if(results.length <= 0){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].firstname !== null){

				// console.log("Empty nathiiiii");
				return res.status(400).json({message: "Firstname is Not Available"});

			}else if(results[0].firstname === null){

				// console.log("Empty che");

				// const response = { email: results[0].email }
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: "Firstname is not Available"});
			}else{
				// console.log("empty che pan kaik bhul che");
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			// console.log("data nathi malto");
			return res.status(500).json(err);
		}
	});
});






router.post('/client/contactsinfo',(req,res)=>{
	const user = req.body.email;
	// console.log("contactsInfo");
	// console.log(req.body.email);
	query = "select address from client_user where email=?";

	connection.query(query,[user], (err,results)=>{
		if(!err){
			if(results.length <= 0){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].address !== null){

				// console.log("Empty nathiiiii");
				return res.status(400).json({message: "Firstname is Not Available"});

			}else if(results[0].address === null){

				// console.log("Empty che");

				// const response = { email: results[0].email }
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: "Firstname is not Available"});
			}else{
				// console.log("empty che pan kaik bhul che");
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			// console.log("data nathi malto");
			return res.status(500).json(err);
		}
	});
});




// Client side Authentication
router.post('/client/personal', (req,res) => {
	console.log("personal");
	console.log(req.body.value);
	console.log(req.body.email);
	let user = req.body;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0 || results[0].firstname !== null){
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }else if(results[0].firstname == null){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update client_user set firstname=?,lastname=?,dob=?,marital_status=? where email=?";

				// query = "insert into client_user(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.firstname,user.value.lastname,user.value.dob,user.value.maritalstatus,user.email],(err,results)=>{
					if(!err){
						return res.status(200).json({message:"Succesfully Update"});
					}else{
						return res.status(500).json(err);
					}
				});
			// }else{
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }
		}else{
			return res.status(500).json(err);
		}
	});
});





// Client side Authentication
router.post('/client/usercontact', (req,res) => {
	console.log("usercontact");
	// console.log(req.body.value);
	// console.log(req.body.email);
	let user = req.body;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0 || results[0].address !== null){				
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }else if(results[0].email = user.email){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update client_user set contactNumber=?,address=?,postalcode=?,city=?,province=? where email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.contactNumber,user.value.address,user.value.postalcode,user.value.city,user.value.province,user.email],(err,results)=>{
					if(!err){
						return res.status(200).json({message:"Succesfully Update"});
					}else{
						return res.status(500).json(err);
					}
				});
			// }else{
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }
		}else{
			return res.status(500).json(err);
		}
	});
});














module.exports = router;