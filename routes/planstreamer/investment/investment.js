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
router.post('/client/investment', (req,res) => {
	console.log("Investment all data");
	console.log(req.body.value);
	console.log(req.body.email);
	let user = req.body;
	console.log(user);
	// query = "select email from client_user where email=?";
	// connection.query(query,[user.email],(err,results)=>{
	// 	if(!err){
			// if(results.length <=0){

				query = "insert into client_investment(email_id,investment_account_type,investment_institution,investment_value,investment_rateofreturn,investment_selected_currency,date) values(?,?,?,?,?,?,?)";
				
	// console.log(user.value.accounttype);
				connection.query(query,[user.email,user.value.accounttype,user.value.institution,user.value.value,user.value.rateofreturn,user.value.currency,user.date],(err,results)=>{
					if(!err){
						console.log("succcc")
						return res.status(200).json({message:"Succesfully Added"});
					}else{
						console.log(err);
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



router.post('/client/getinvestmentdata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select investment_id,email_id,investment_account_type,investment_institution,investment_value,investment_rateofreturn,investment_selected_currency,date,YEAR(created_at) as yname,month from client_investment where email_id=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id == user.email){

			// 	for(i=0; i<results.length; i++){

				
			// 	const response = {
			// 		investment_id: results[i].investment_id,
			// 		email_id: results[i].email_id,
			// 		investment_account_type: results[i].investment_account_type,
			// 		investment_institution: results[i].investment_institution,
			// 		investment_value: results[i].investment_value,
			// 		investment_selected_currency: results[i].investment_selected_currency,
			// 	}
			// }
				console.log("Get Investment");
				var data = JSON.parse(JSON.stringify(results))
				console.log(data);
				// res.send(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: data});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});

});




router.post('/client/notificationinvestmentData', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select investment_id,email_id,investment_account_type,investment_institution,investment_value,investment_selected_currency from client_investment where email_id=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0){
				console.log("n")
				var data = JSON.parse(JSON.stringify(results))
				console.log(results.length);
				res.status(200).json({token: data});
			}else if(results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else 
			if(results[0].email_id === user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else
			{
				return res.status(200).json({message: "Something went Wrong"});
			}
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
router.post('/client/editinvestments', (req,res) => {
	let user = req.body;
	console.log("edit investment");
	console.log(user);
	query = "select email_id from client_investment where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_investment set investment_account_type=?,investment_institution=?,investment_value=?,investment_selected_currency=?,investment_rateofreturn=?,date=? where investment_id=? and email_id=?";

				connection.query(query,[user.investment_account_type,user.investment_institution,user.investment_value,user.investment_selected_currency,user.investment_rate_of_return,user.date,user.investment_id,user.email],(err,results)=>{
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





router.post('/client/getmoreinvestmentdata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("More Real Estate Id");
	console.log(user.id);
	query = "select investment_id,email_id,investment_account_type,investment_institution,investment_value,investment_rateofreturn,investment_selected_currency from client_investment where investment_id=?";
	connection.query(query,[user.id], (err,results)=>{
		if(!err){
			// if(results.length <= 0 || results[0].email_id !=user.email){
			// 	console.log("error");
			// 	return res.status(401).json({message: "Incorrect Username or Password"});
			// }else if(results[0].email_id === user.email){


				const response = {
					investment_id: results[0].investment_id,
					email_id: results[0].email_id,
					investment_account_type: results[0].investment_account_type,
					investment_institution: results[0].investment_institution,
					investment_value: results[0].investment_value,
					investment_rateofreturn: results[0].investment_rateofreturn,
					investment_selected_currency: results[0].investment_selected_currency
					// interest_rate: results[0].interest_rate,
					// mortgage_type: results[0].mortgage_type,
					// property_tax: results[0].property_tax,
					// property_insurance: results[0].property_insurance,
					// principal_amount: results[0].principal_amount,
					// address: results[0].address,
					// country: results[0].country,
					// city: results[0].city,
					// postal_code: results[0].postal_code,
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




router.post('/client/deleteinvestmentdata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	console.log("Delete Investment Data");
	console.log(user);

	query = "select email_id from client_investment where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";

				// query = "update client_user set tsfa=?,rrsp=?,resp=?,stocks=?,real_estate=?,savings=?,trust_demds=?,insurances=?,total_investments=? where email=?";
				query = "delete from client_investment where investment_id=? and email_id=?";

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




router.post('/client/getYearlyinvestmentdata',(req,res)=>{
		const user = req.body;
	console.log("Yearly invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select YEAR(created_at) as yname, sum(investment_value) as total,email_id from client_investment where email_id=? group by YEAR(created_at)";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.email){
				console.log("Get Year Investment");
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



router.post('/client/getMonthlyinvestmentdata',(req,res)=>{
		const user = req.body;
	// console.log("Monthly invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select MONTHNAME(created_at) as mname, sum(investment_value) as total,email_id from client_investment where email_id=? group by MONTH(created_at)";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.email){
				// console.log("Get Month Investment");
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



router.post('/client/getDaillyinvestmentdata',(req,res)=>{
		const user = req.body;
	// console.log("Daily invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

// select DAY(created_at) as dname,MONTHNAME(created_at) as mname, sum(investment_value) over (order by investment_id) as total,email_id from client_investment where email_id=? group by DAY(created_at)
	query = "select distinct DAY(created_at) as dname,MONTHNAME(created_at) as mname, YEAR(created_at) as yname, sum(investment_value) over (order by DAY(created_at)) as total,email_id from client_investment where email_id=?";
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




router.post('/client/addinvesttouser',(req,res)=>{
	let user = req.body;
	console.log("edit in");
	console.log(user);
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_user set total_investments=? where email=?";

				connection.query(query,[user.total,user.email],(err,results)=>{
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




router.post('/client/addinvesttousersecond',(req,res)=>{
	let user = req.body;
	console.log("edit in");
	console.log(user);
	query = "select client_email from invite_advisor where client_email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update invite_advisor set client_total_investments=? where client_email=?";

				connection.query(query,[user.total,user.email],(err,results)=>{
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
router.post('/client/addStockdata', (req,res) => {
	console.log("Investment all data");
	console.log(req.body.formData);
	console.log(req.body.email);
	let user = req.body;
	console.log(user);
	// query = "select email from client_user where email=?";
	// connection.query(query,[user.email],(err,results)=>{
	// 	if(!err){
			// if(results.length <=0){

				query = "insert into all_User_Stocks(user_email,investment_id,stock_name,no_of_shares,usd_price,cad_price,dividend,monthly_cf,annual_cf) values(?,?,?,?,?,?,?,?,?)";
				
				connection.query(query,[user.email,user.id,user.formData.stock_name,user.formData.no_of_shares,user.formData.usd_price,user.formData.cad_price,user.formData.dividend,user.formData.monthly_cf,user.formData.annual_cf],(err,results)=>{
					if(!err){
						console.log("succcc")
						return res.status(200).json({message:"Succesfully Added"});
					}else{
						console.log(err);
						return res.status(500).json(err);
					}
				});
});



router.post('/client/getStockdata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select id,investment_id,user_email,stock_name,no_of_shares,usd_price,cad_price,dividend,monthly_cf,annual_cf from all_User_Stocks where investment_id=? and user_email=?";
	connection.query(query,[user.id,user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].user_email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].user_email === user.email){

			// 	for(i=0; i<results.length; i++){

				
			// 	const response = {
			// 		investment_id: results[i].investment_id,
			// 		email_id: results[i].email_id,
			// 		investment_account_type: results[i].investment_account_type,
			// 		investment_institution: results[i].investment_institution,
			// 		investment_value: results[i].investment_value,
			// 		investment_selected_currency: results[i].investment_selected_currency,
			// 	}
			// }
				console.log("Get Stock Data");
				var data = JSON.parse(JSON.stringify(results))
				console.log(data);
				// res.send(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: data});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});

});





router.post('/client/deletestockdata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	console.log("Delete Investment Data");
	console.log(user);

	query = "select user_email from all_User_Stocks where user_email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";

				// query = "update client_user set tsfa=?,rrsp=?,resp=?,stocks=?,real_estate=?,savings=?,trust_demds=?,insurances=?,total_investments=? where email=?";
				query = "delete from all_User_Stocks where id=? and user_email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.investment_id,user.email],(err,results)=>{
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





// Client side Authentication
router.post('/client/editstocks', (req,res) => {
	let user = req.body;
	// console.log("edit investment");
	// console.log(user);
	query = "select user_email from all_User_Stocks where user_email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update all_User_Stocks set stock_name=?,no_of_shares=?,usd_price=?,cad_price=?,dividend=?,monthly_cf=?,annual_cf=? where investment_id=? and id=? and user_email=?";

				connection.query(query,[user.stock_name,user.no_of_shares,user.usd_price,user.cad_price,user.dividend,user.monthly_cf,user.annual_cf,user.investment_id,user.id,user.email],(err,results)=>{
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





module.exports = router;