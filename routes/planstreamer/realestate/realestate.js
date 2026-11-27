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






// Client side Authentication
router.post('/client/realestate', (req,res) => {
	console.log("usercontact");
	console.log(req.body.value);
	console.log(req.body.email);
	let user = req.body;
	let inflation = user.value.realestateinflationreateValue/100;
	let inflrate = inflation + 1;
	// query = "select email from client_user where email=?";
	// connection.query(query,[user.email],(err,results)=>{
	// 	if(!err){
			// if(results.length <=0){

				query = "insert into client_realEstate(email_id,realestate_type,realestate_details,realestate_value,selected_currency,outstanding_mortgage,amortization_period,interestRate,amortization_left,realinflationRate) values(?,?,?,?,?,?,?,?,?,?)";
				
	// console.log(user.value.accounttype);
				connection.query(query,[user.email,user.value.realestatetype,user.value.realestatedetails,user.value.value,user.value.currency,user.value.outstandingMortgage,user.value.amortizationPeriod,user.value.interestRate,user.value.amortizationLeft,inflrate],(err,results)=>{
					if(!err){
						return res.status(200).json({message:"Succesfully Added"});
					}else{
						return res.status(500).json(err);
					}
				});

			// }else{
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }
	// 	}else{
	// 		return res.status(500).json(err);
	// 	}
	// });
});



router.post('/client/getrealestatedata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	console.log("Investment Data");
	console.log(user);
	query = "select realestate_id,email_id,realestate_type,realestate_details,realestate_value,selected_currency,outstanding_mortgage,amortization_period,interestRate,amortization_left,realinflationRate from client_realEstate where email_id=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.email){


				const response = {
					realestate_id: results[0].realestate_id,
					email_id: results[0].email_id,
					realestate_type: results[0].realestate_type,
					realestate_details: results[0].realestate_details,
					realestate_value: results[0].realestate_value,
					selected_currency: results[0].selected_currency,
				}
				console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: results});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});

});





router.post('/client/notificationrealestateData', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select email_id,realestate_type,realestate_details,realestate_value,selected_currency,outstanding_mortgage,amortization_period from client_realEstate where email_id=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0){
				console.log("n")
				var data = JSON.parse(JSON.stringify(results))
				console.log(results.length);
				res.status(200).json({token: data});
			}
			else if(results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});

});





// Client side Authentication
router.post('/client/editrealestate', (req,res) => {
	let user = req.body;
	let a = user.inflationRate / 100;
	let inflrate = a+1;
	console.log("edit investment");
	console.log(user);
	query = "select email_id from client_realEstate where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_realEstate set realestate_type=?,realestate_details=?,realestate_value=?,selected_currency=?,outstanding_mortgage=?,amortization_period=?,interestRate=?,amortization_left=?,realinflationRate=? where realestate_id=? and email_id=?";

				connection.query(query,[user.realestate_type,user.realestate_details,user.realestate_value,user.selected_currency,user.realestateOutstanding,user.realestate_AmortizationPeriod,user.interestrate,user.amortization_left,inflrate,user.realestate_id,user.email],(err,results)=>{
					if(!err){
						return res.status(200).json({message:"Succesfully Update"});
					}else{
						return res.status(500).json(err);
					}
				});
		}else{
			return res.status(500).json(err);
		}
	});
});





router.post('/client/deleterealestate', (req,res) => {
	// console.log("hello");
	const user = req.body;
	console.log("Delete Real Estate Data");
	console.log(user);

	query = "select email_id from client_realEstate where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";

				// query = "update client_user set tsfa=?,rrsp=?,resp=?,stocks=?,real_estate=?,savings=?,trust_demds=?,insurances=?,total_investments=? where email=?";
				query = "delete from client_realEstate where realestate_id=? and email_id=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.id,user.email],(err,results)=>{
					if(!err){
						console.log("Deleted");
						return res.status(200).json({message:"Succesfully Delete"});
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






router.post('/client/getmorerealestatedata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	console.log("More Real Estate Id");
	console.log(user.id);
	query = "select realestate_id, realinflationRate,email_id,realestate_type,realestate_details,realestate_value,selected_currency,outstanding_mortgage,amortization_period,interestRate,amortization_left,mortgage_type from client_realEstate where realestate_id=?";
	connection.query(query,[user.id], (err,results)=>{
		if(!err){
			// if(results.length <= 0 || results[0].email_id !=user.email){
			// 	console.log("error");
			// 	return res.status(401).json({message: "Incorrect Username or Password"});
			// }else if(results[0].email_id === user.email){

			// console.log("reallllllllllllllllllll "+results[0].realestate_type)
				const response = {
					realestate_id: results[0].realestate_id,
					realinflationRate: results[0].realinflationRate,
					email_id: results[0].email_id,
					realestate_type: results[0].realestate_type,
					realestate_details: results[0].realestate_details,
					realestate_value: results[0].realestate_value,
					selected_currency: results[0].selected_currency,
					outstanding_mortgage: results[0].outstanding_mortgage,
					amortization_period: results[0].amortization_period,
					interestRate: results[0].interestRate,
					amortization_left: results[0].amortization_left
				}
				console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: response});
			// }else{
			// 	return res.status(400).json({message: "Something went Wrong"});
			// }
		}else{
			return res.status(500).json(err);
		}
	});

});






// Client side Authentication
router.post('/client/updatemorerealestate', (req,res) => {
	//console.log("usercontact");
	//console.log(req.body.value);
	//console.log(req.body.email);
	let user = req.body;
	// query = "select email from client_user where email=?";
	// connection.query(query,[user.id],(err,results)=>{
		// if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update client_realEstate set realestate_type=?,realestate_details=?,realestate_value=?,selected_currency=?,outstanding_mortgage=?,amortization_period=?,interest_rate=?,mortgage_type=?,property_tax=?,property_insurance=?,principal_amount=?,address=?,country=?,city=?,postal_code=? where realestate_id=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.RealEstateType,user.value.RealEstateDetails,user.value.AppralsedValue,user.value.Currency,user.value.OutstandingMortgage,user.value.AmortizationPeriod,user.value.InterestRate,user.value.MortgageType,user.value.PropertyTax,user.value.PropertyInsurance,user.value.PrincipalAmount,user.value.Address,user.value.Country,user.value.city,user.value.PostalCode,user.id],(err,results)=>{
					if(!err){
						return res.status(200).json({message:"Succesfully Update"});
					}else{
						return res.status(500).json(err);
					}
				});
			// }else{
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }
		// }else{
		// 	return res.status(500).json(err);
		// }
	// });
});




router.post('/client/getYearlyRealEstatedata',(req,res)=>{
		const user = req.body;
	console.log("Yearly real Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select YEAR(created_at) as yname, sum(realestate_value) as totalappraisled, sum(outstanding_mortgage) as totaloutstanding,interestRate,amortization_left,email_id from client_realEstate where email_id=? group by YEAR(created_at)";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.email){
				console.log("Get Year real");
				var data = JSON.parse(JSON.stringify(results))
				console.log(data);
				res.status(200).json({token: data});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
});




router.post('/client/getMonthlyRealEstatedata',(req,res)=>{
		const user = req.body;
	console.log("Monthly Real Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select MONTHNAME(created_at) as mname, sum(realestate_value) as totalappraisled, sum(outstanding_mortgage) as totaloutstanding,interestRate,amortization_left,email_id from client_realEstate where email_id=? group by MONTH(created_at)";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.email){
				console.log("Get Month RealEstate");
				var data = JSON.parse(JSON.stringify(results))
				console.log(data);
				res.status(200).json({token: data});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
});









router.post('/client/getDaillyRealEstatedata',(req,res)=>{
		const user = req.body;
	// console.log("Daily invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select DAY(created_at) as dname,MONTHNAME(created_at) as mname, sum(realestate_value) as totalappraisled, sum(outstanding_mortgage) as totaloutstanding,interestRate,amortization_left,email_id from client_realEstate where email_id=? group by DAY(created_at)";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.email){
				// console.log("Get Daily Investment");
				var data = JSON.parse(JSON.stringify(results))
				console.log(data);
				res.status(200).json({token: data});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
});




router.post('/client/addrealestatetouser',(req,res)=>{
	let user = req.body;
	console.log("edit in");
	console.log(user);
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_user set total_fixed_assets=? where email=?";

				connection.query(query,[user.fixed,user.email],(err,results)=>{
					if(!err){
						return res.status(200).json({message:"Succesfully Update"});
					}else{
						return res.status(500).json(err);
					}
				});
		}else{
			return res.status(500).json(err);
		}
	});
});




router.post('/client/addrealestatetousersecond',(req,res)=>{
	let user = req.body;
	console.log("edit in");
	console.log(user);
	query = "select client_email from invite_advisor where client_email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update invite_advisor set client_total_fixed_assets=? where client_email=?";

				connection.query(query,[user.fixed,user.email],(err,results)=>{
					if(!err){
						return res.status(200).json({message:"Succesfully Update"});
					}else{
						return res.status(500).json(err);
					}
				});
		}else{
			return res.status(500).json(err);
		}
	});
});








// Client side Authentication
router.post('/client/realinflationratechange', (req,res) => {
	let user = req.body;
	// console.log("edit investment");
	console.log(user);
	let preInflation = user.value.realestateinflationreateValue/100;
	let FinalInflation = preInflation + 1;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_user set realinflationRate=? where email=?";

				connection.query(query,[FinalInflation,user.email],(err,results)=>{
					if(!err){
						console.log("great")
						return res.status(200).json({message:"Succesfully Update"});
					}else{
						console.log("wrong")
						return res.status(500).json(err);
					}
				});
		}else{
			console.log("failllll")
			return res.status(500).json(err);
		}
	});
});





module.exports = router;