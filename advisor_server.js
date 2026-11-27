const express = require('express');
const bodyParser = require('body-parser');
const app = express();

const multer = require("multer")

var flash = require('connect-flash');
app.use(flash());
const querystring = require('querystring');

const jwt = require('jsonwebtoken');
const otpGenerator = require('otp-generator');
const nodemailer = require('nodemailer');

const { PDFDocument } = require('pdf-lib');
const { readFile, writeFile } = require('fs/promises');

const fs = require("fs");


// const upload = multer({storage:multer.memoryStorage()});

app.use('/assets',express.static('views/assets'))
app.use('/pdfs',express.static('/pdfs'))

const connection = require('./connection');
const path = require('path');
const router = express.Router();

app.use(bodyParser.urlencoded({extended:false}));

app.set('views',path.join(__dirname,'views'))
app.set('view engine', 'ejs');




// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "pdfs/")
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + "-" + file.originalname)
//   },
// })
// const uploadStorage = multer({ storage: storage })
// // Single file
// app.post("/upload/single", uploadStorage.single("file"), (req, res) => {
//   console.log(req.file)
//   return res.send("Single file")
// })

 
async function createPDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('account_holder_last_name').setText(data.lastname);
		pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		pdfFieldNames.getTextField('Adresse').setText(data.address);
		pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		// pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');
		// req.flash('username', 'Gaurav Gupta')
  		// res.redirect('/sendfile');

			// const mail = "sonidhruvit7000@gmail.com"
			// query = "select email from advisor_user where email=?";
			// connection.query(query,[mail],(err,results)=>{
			// 	if(!err){
			// 			query = "update advisor_user set client_pdf=? where email=?";

			// 			connection.query(query,["PlanStreamer_Soni_Dhruvit.pdf",mail],(err,results)=>{
			// 				if(!err){
			// 					console.log("Successfully Update")

								
			// 					// return res.status(200).json({message:"Succesfully Update"});
			// 				}else{
			// 					console.log("Error")
			// 				}
			// 			});

			// 	}else{
			// 		return res.status(500).json(err);
			// 	}
			// });

	}catch(err){
		console.log(err)
	}
}



router.get('/ffffmakepdf',(req,res)=>{
	console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		const email = "sonidhruvit1000@gmail.com"
	console.log("userData");
	// console.log(user);
	query = "select id,firstname,lastname,contactNumber,email,dob,marital_status,address,postalcode,city,province,email,total_income,total_investments,total_debt,total_expenses,partner_name,partner_dob,childone_name,childone_dob,childtwo_name,childtwo_dob,childthree_name,childthree_dob,childfourth_name,childfourth_dob,childfifth_name,childfifth_dob,childsixth_name,childsixth_dob,childseventh_name,childseventh_dob,work_phone,secondary_email,profile_img from client_user where email=?";
	connection.query(query,[email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === email){


				const data = {
					id: results[0].id,
					firstname: results[0].firstname,
					lastname: results[0].lastname,
					contactNumber: results[0].contactNumber,
					dob: results[0].dob,
					email: results[0].email,
					marital_status: results[0].marital_status,
					address: results[0].address,
					postalcode: results[0].postalcode,
					city: results[0].city,
					province: results[0].province,
					email: results[0].email,
					total_income: results[0].total_income,
					total_investments: results[0].total_investments,
					total_debt: results[0].total_debt,
					total_expenses: results[0].total_expenses,
					partner_name: results[0].partner_name,
					partner_dob: results[0].partner_dob,
					childone_name: results[0].childone_name,
					childone_dob: results[0].childone_dob,
					childtwo_name: results[0].childtwo_name,
					childtwo_dob: results[0].childtwo_dob,
					childthree_name: results[0].childthree_name,
					childthree_dob: results[0].childthree_dob,
					childfourth_name: results[0].childfourth_name,
					childfourth_dob: results[0].childfourth_dob,
					childfifth_name: results[0].childfifth_name,
					childfifth_dob: results[0].childfifth_dob,
					childsixth_name: results[0].childsixth_name,
					childsixth_dob: results[0].childsixth_dob,
					childseventh_name: results[0].childseventh_name,
					childseventh_dob: results[0].childseventh_dob,
					work_phone: results[0].work_phone,
					secondary_email: results[0].secondary_email,
					profile_img: results[0].profile_img,
				}

				// req.flash('data', data)
				// req.flash('input_name', 'PlanStreamer_Input.pdf')
				// req.flash('output_name', 'PlanStreamer_Soni_Dhruvit.pdf')
				      // const query = querystring.stringify({
				      //     "input": 'PlanStreamer_Input.pdf',
				      //     "output": 'PlanStreamer_Soni_Dhruvit.pdf',
				      //     "data":data
				      // });
				      // res.redirect('/dada/?' + query);
  				// res.redirect("/dada/?data="+data);

				createPDF('PlanStreamer_Input.pdf','PlanStreamer_Soni_Dhruvit.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});


			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});




app.get(['/sendfile',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/PlanStreamer_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Client_Authorization_For_Electronic_Funds_Transfer_EN',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Electronic_Funds_Transfer_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Options_Application_Form_EN',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Options_Application_Form/Options_Application_Form_EN_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Trading_Authorization_EN',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Trading_Authorization/Trading_Authorization_EN_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Registered_Plan_Application_For_LockedIn_Plans_EN_Mar22',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Registered_Plan_Application_For_Locked-In_Plans/Registered_Plan_Application_For_LockedIn_Plans_EN_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Registered_Plan_Application_For_RIF_Plans_EN_Oct21',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Registered_Plan_Application_For_RIF_Plans/Registered_Plan_Application_For_RIF_Plans_EN_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Toronto_Transfer_Authorization_For_Registered_Account_EN',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Toronto_Transfer_Authorization_For_Registered_Account/Toronto_Transfer_Authorization_For_Registered_Account_EN_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Registered_Plan_Application_For_RSP_Plans_EN_Oct21',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Registered_Plan_Application_For_RSP_Plans/Registered_Plan_Application_For_RSP_Plans_EN_Oct21_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});




app.get(['/Tax-Free_Savings_Account_TFSA_Application_EN_Oct21',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Tax-Free_Savings_Account_TFSA_Application/Tax-Free_Savings_Account_TFSA_Application_EN_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Client_Account_Information_Joint_EN',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Client_Account_Information_Joint_EN/Client_Account_Information_Joint_EN_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Change_of_Address',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Change_of_Address/Change_of_Address_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Client_Account_Information_Update_Form_Individual_EN',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Client_Account_Information_Update_Form_Individual_EN/Client_Account_Information_Update_Form_Individual_EN_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Client_Account_Information_Update_Form_Joint_EN',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Client_Account_Information_Update_Form_Joint_EN/Client_Account_Information_Update_Form_Joint_EN_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Designation_And_Change_Of_Beneficiary_Canada_Except_Quebec_EN',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Designation_And_Change_Of_Beneficiary_Canada_Except_Quebec_ EN/Designation_And_Change_Of_Beneficiary_Canada_Except_Quebec_ EN_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/KYC_Update',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/KYC_Update/KYC_Update_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});



app.get(['/Pre-Authorized_Transaction_Form_PAC_EN',], (req, res) => {
	// let message = req.flash('username');
	const eemail = req.query.email;
	console.log("eemail : "+eemail);
    const filePath = `${__dirname}/pdfs/Pre-Authorized_Transaction_Form_PAC_EN/Pre-Authorized_Transaction_Form_PAC_EN_`+eemail+`.pdf`;

    fs.readFile(filePath, (err, file) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Could not download file');
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer_'+eemail+'.pdf"');

        res.send(file);
    });
});




app.get('/advisor/login', (req,res)=>{
			const email = "sonidhruvit7000@gmail.com"
			const outputfile = "plan_Dhruvit.pdf"
	console.log("userData");
	// console.log(user);
	query = "select * from advisor_user where email=?";
	connection.query(query,[email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === email){


							// return	res.download('PlanStreamer_Soni_Dhruvit.pdf');
				// const data = {
				// 	client_pdf: results[0].client_pdf
				// }
				 const row = results[0];
				// Got BLOB data:
				const data = row.client_pdf; 

				// const buf = new Buffer(data, "binary");
				    fs.writeFileSync(outputfile, data);
    				console.log("New file output:", outputfile);

				// createPDF('PlanStreamer_Input.pdf','PlanStreamer_Soni_Dhruvit.pdf',data);
				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	res.render('advisor_login');
});

app.get('/advisor/register', (req,res)=>{
	res.render('advisor_register');
});
app.get('/advisor/resetPassword', (req,res)=>{
	res.render('advisor_reset_password')
});

// router.get('/home',function(req,res){
//   res.sendFile(path.join(__dirname+'/views/advisor_auth_register.html'));
//   //__dirname : It will resolve to your project folder.
// });


router.post("/advisor/connection/login", function(req,res,next){
		const user = req.body;
	query = "select email,password from advisor_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].password !=user.password){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].password === user.password){
				console.log(user.email);
				const response = { email: results[0].email }
				const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: accessToken});
				res.render('advisor_reset_password');
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err,{server:"server down"});
		}
	});
});



router.post("/advisor/connection/register", function(req,res,next){
	// console.log(request.body);
	// var email = request.body.email;
	// var password = request.body.password;
	// console.log("Advisor Data : "+email+" "+password)



		let user = req.body;
	query = "select email,password from advisor_user where email=?"
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			if(results.length <=0){
				query = "insert into advisor_user(email,password,otp) values(?,?,'')";
				connection.query(query,[user.email,user.password],(err,results)=>{
					if(!err){

				const OTP = otpGenerator.generate(4, {
			        digits: true, alphabets: false, upperCase: false, specialChars: false
			    });
			    console.log("Verification Code is "+OTP);


				var transporter = nodemailer.createTransport({
				  service: 'gmail',
				  auth: {
				    user: 'paramsolutionsotp@gmail.com',
				    pass: 'lmukdngstebmywzd'
				  }
				});

				var mailOptions = {
				  from: 'paramsolutionsotp@gmail.com',
				  to: user.email,
				  subject: 'ParamSolutions.inc',
				  text: `Hello from ParamSolutions.inc Thanks to connect with our Team. Your Advisor OTP is `+OTP+`. This OTP will not used after 5 Minutes so Please Hurry up to Signin we will catch you there...`
				};


				transporter.sendMail(mailOptions, function(error, info){
				  if (error) {
				    console.log(error);
				  } else {
				    console.log('Email sent: ' + info.response);
				  }
				});



				otpquery = "update advisor_user set otp="+OTP+" where email=?";
				connection.query(otpquery,[user.email],(error,result)=>{
					if(!error){
						console.log("OTP saved Succesfully");
					}else{
						console.log("OTP not Saved");
					}
				});
				console.log(user.email);


				const response = { email: user.email }
				const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// return res.status(200).json({token: accessToken});
						res.render('advisor_login');
						// return res.status(200).json({message:"Succesfully Registered"});
					}else{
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



module.exports = router;

//add the router
app.use('/', router);
app.listen(3002);
 
console.log('Running at Port 3002');