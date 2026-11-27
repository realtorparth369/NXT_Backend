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
router.post('/client/expenses', (req,res) => {
	console.log("expenses all data");
	// console.log(req.body.value);
	// console.log(req.body.email);
	let user = req.body;
	console.log(user);
	// query = "select email from client_user where email=?";
	// connection.query(query,[user.email],(err,results)=>{
	// 	if(!err){
			// if(results.length <=0){

				query = "insert into client_expenses(email_id,expens_type,expens_detail,expens_value,expens_currency) values(?,?,?,?,?)";
				
	// console.log(user.value.accounttype);
				connection.query(query,[user.email,user.value.expensestype,user.value.expensesdetails,user.value.value,user.value.currency],(err,results)=>{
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





router.post('/client/notificationexpensesData', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select email_id,expens_type,expens_detail,expens_value,expens_currency from client_expenses where email_id=?";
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





router.post('/client/getexpensesdata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select expens_id,email_id,expens_type,expens_detail,expens_value,expens_currency,YEAR(created_at) as yname from client_expenses where email_id=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.email){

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
				console.log("Get Expenses");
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




// Client side Authentication
router.post('/client/editexpenses', (req,res) => {
	let user = req.body;
	// console.log("edit investment");
	console.log(user);
	query = "select email_id from client_expenses where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_expenses set expens_type=?,expens_detail=?,expens_value=?,expens_currency=? where expens_id=? and email_id=?";

				connection.query(query,[user.expenses_account_type,user.expenses_details,user.expenses_value,user.expenses_selected_currency,user.expenses_id,user.email],(err,results)=>{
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




router.post('/client/deleteexpensesdata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Delete Investment Data");
	// console.log(user);

	query = "select email_id from client_expenses where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";

				// query = "update client_user set tsfa=?,rrsp=?,resp=?,stocks=?,real_estate=?,savings=?,trust_demds=?,insurances=?,total_investments=? where email=?";
				query = "delete from client_expenses where expens_id=? and email_id=?";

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





router.post('/client/getYearlyexpensesdata',(req,res)=>{
		const user = req.body;
	console.log("Yearly expenses Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select YEAR(created_at) as yname, sum(expens_value) as total,email_id from client_expenses where email_id=? group by YEAR(created_at)";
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



router.post('/client/getMonthlyexpensesdata',(req,res)=>{
		const user = req.body;
	// console.log("Monthly invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select MONTHNAME(created_at) as mname, sum(expens_value) as total,email_id from client_expenses where email_id=? group by MONTH(created_at)";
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




router.post('/client/getDaillyexpensesdata',(req,res)=>{
		const user = req.body;
	// console.log("Daily invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

// select DAY(created_at) as dname,MONTHNAME(created_at) as mname, sum(investment_value) over (order by investment_id) as total,email_id from client_investment where email_id=? group by DAY(created_at)
	query = "select distinct DAY(created_at) as dname,MONTHNAME(created_at) as mname, YEAR(created_at) as yname, sum(expens_value) over (order by DAY(created_at)) as total,email_id from client_expenses where email_id=?";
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




module.exports = router;