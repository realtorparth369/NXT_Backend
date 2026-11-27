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
router.post('/client/otheraddincome', (req,res) => {
	console.log("BadLiabilities all data");
	console.log(req.body.value);
	console.log(req.body.email);
	let user = req.body;
	console.log(user);
	// query = "select email from client_user where email=?";
	// connection.query(query,[user.email],(err,results)=>{
	// 	if(!err){
			// if(results.length <=0){

				query = "insert into client_otherincome(email_id,otherincometype,otherincome_details,otherincome_value,otherincome_currency) values(?,?,?,?,?)";
				
	// console.log(user.value.accounttype);
				connection.query(query,[user.email,user.value.incometype,user.value.incomedetails,user.value.value,user.value.currency],(err,results)=>{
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




router.post('/client/notificationemploymentincomeData', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select email_id,employer,occupation,annual_income,number_pay_periods,take_home_income_per_period,value,currency from client_employmentincome where email_id=?";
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





router.post('/client/notificationotherincomeData', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select email_id,otherincometype,otherincome_details,otherincome_value,otherincome_currency from client_otherincome where email_id=?";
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




router.post('/client/getotherincomedata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select otherincome_id,email_id,otherincometype,otherincome_details,sum(otherincome_value) as grandtotal,otherincome_currency,YEAR(created_at) as yname from client_otherincome where email_id=?";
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
				// console.log("Get Good liability");
				var data = JSON.parse(JSON.stringify(results))
				console.log("other income "+data);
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
router.post('/client/editOtherIncome', (req,res) => {
	let user = req.body;
	// console.log("edit investment");
	console.log(user);
	query = "select email_id from client_otherincome where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_otherincome set otherincometype=?,otherincome_details=?,otherincome_value=?,otherincome_currency=? where otherincome_id=? and email_id=?";

				connection.query(query,[user.incometype,user.incomeDetails,user.value,user.selected_currency,user.otherincome_id,user.email],(err,results)=>{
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







router.post('/client/deleteOtherIncomedata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Delete Investment Data");
	// console.log(user);

	query = "select email_id from client_otherincome where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";

				// query = "update client_user set tsfa=?,rrsp=?,resp=?,stocks=?,real_estate=?,savings=?,trust_demds=?,insurances=?,total_investments=? where email=?";
				query = "delete from client_otherincome where otherincome_id=? and email_id=?";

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





// Client side Authentication
router.post('/client/employmentaddincome', (req,res) => {
	// console.log("BadLiabilities all data");
	// console.log(req.body.value);
	console.log("Employment data");
	let user = req.body;
	console.log(user);
	// query = "select email from client_user where email=?";
	// connection.query(query,[user.email],(err,results)=>{
	// 	if(!err){
			// if(results.length <=0){

				query = "insert into client_employmentincome(email_id,employer,occupation,annual_income,number_pay_periods,take_home_income_per_period,value,currency) values(?,?,?,?,?,?,?,?)";
				
	// console.log(user.value.accounttype);
				connection.query(query,[user.email,user.value.employer,user.value.occupation,user.value.annual_income,user.value.number_pay_period,user.net,user.gross,user.value.currency],(err,results)=>{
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





router.post('/client/getemploymentincomedata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select employmentincome_id,email_id,employer,occupation,annual_income,number_pay_periods,take_home_income_per_period,value,currency,projectRetirementIncome,YEAR(created_at) as yname from client_employmentincome where email_id=?";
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
				// console.log("Get Good liability");
				var data = JSON.parse(JSON.stringify(results))
				// console.log(data);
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
router.post('/client/inflationratechange', (req,res) => {
	let user = req.body;
	// console.log("edit investment");
	console.log(user);
	let preInflation = user.value.inflationreateValue/100;
	let FinalInflation = preInflation + 1;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_user set inflationRate=? where email=?";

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





// Client side Authentication
router.post('/client/editemploymentIncome', (req,res) => {
	let user = req.body;
	// console.log("edit investment");
	console.log(user);
	query = "select email_id from client_employmentincome where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_employmentincome set employer=?,occupation=?,annual_income=?,number_pay_periods=?,take_home_income_per_period=?,value=?,currency=? where employmentincome_id=? and email_id=?";

				connection.query(query,[user.employer,user.occupation,user.annualincome,user.numberpayperiods,user.takegomeperperiod,user.value,user.selected_currency,user.employmentincome_id,user.email],(err,results)=>{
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




router.post('/client/deleteemploymentIncomedata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Delete Investment Data");
	// console.log(user);

	query = "select email_id from client_employmentincome where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";

				// query = "update client_user set tsfa=?,rrsp=?,resp=?,stocks=?,real_estate=?,savings=?,trust_demds=?,insurances=?,total_investments=? where email=?";
				query = "delete from client_employmentincome where employmentincome_id=? and email_id=?";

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




router.post('/client/getDaillyEmploymentdata',(req,res)=>{
		const user = req.body;
	// console.log("Daily invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

// select DAY(created_at) as dname,MONTHNAME(created_at) as mname, sum(investment_value) over (order by investment_id) as total,email_id from client_investment where email_id=? group by DAY(created_at)
	query = "select distinct DAY(created_at) as dname,MONTHNAME(created_at) as mname, YEAR(created_at) as yname, sum(annual_income) over (order by DAY(created_at)) as total,email_id from client_employmentincome where email_id=?";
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




router.post('/client/getMonthlyEmploymentdata',(req,res)=>{
		const user = req.body;
	// console.log("Monthly invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select MONTHNAME(created_at) as mname, sum(annual_income) as total,email_id from client_employmentincome where email_id=? group by MONTH(created_at)";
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




router.post('/client/getYearlyEmploymentdata',(req,res)=>{
		const user = req.body;
	console.log("Yearly invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select YEAR(created_at) as yname, sum(annual_income) as total,email_id from client_employmentincome where email_id=? group by YEAR(created_at)";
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




router.post('/client/getDaillyOtherIncomedata',(req,res)=>{
		const user = req.body;
	// console.log("Daily invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

// select DAY(created_at) as dname,MONTHNAME(created_at) as mname, sum(investment_value) over (order by investment_id) as total,email_id from client_investment where email_id=? group by DAY(created_at)
	query = "select distinct DAY(created_at) as dname,MONTHNAME(created_at) as mname, YEAR(created_at) as yname, sum(otherincome_value) over (order by DAY(created_at)) as total,email_id from client_otherincome where email_id=?";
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




router.post('/client/getMonthlyOtherdata',(req,res)=>{
		const user = req.body;
	// console.log("Monthly invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select MONTHNAME(created_at) as mname, sum(otherincome_value) as total,email_id from client_otherincome where email_id=? group by MONTH(created_at)";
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



router.post('/client/getYearlyOtherdata',(req,res)=>{
		const user = req.body;
	console.log("Yearly invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select YEAR(created_at) as yname, sum(otherincome_value) as total,email_id from client_otherincome where email_id=? group by YEAR(created_at)";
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




router.post('/client/getEmployerIncomedata',(req,res)=>{
		const user = req.body;
	// console.log("Daily invest Data");
	// console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

// select DAY(created_at) as dname,MONTHNAME(created_at) as mname, sum(investment_value) over (order by investment_id) as total,email_id from client_investment where email_id=? group by DAY(created_at)
	query = "select sum(annual_income) as total,sum(annual_income) as grandtotal,email_id from client_employmentincome where email_id=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			// if(results.length <= 0 || results[0].email_id !=user.email){
				// return res.status(401).json({message: "Incorrect Username or Password"});
			// }else if(results[0].email_id === user.email){
				// console.log("Get Daily Investment");
				var data = JSON.parse(JSON.stringify(results))
				console.log("good");
				console.log(data);
				res.status(200).json({token: data});
			// }else{
			// 	return res.status(400).json({message: "Something went Wrong"});
			// }
		}else{
			return res.status(500).json(err);
		}
	});
});





router.post('/client/getOtherIIIncomedata',(req,res)=>{
		const user = req.body;
	// console.log("Daily invest Data");
	// console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

// select DAY(created_at) as dname,MONTHNAME(created_at) as mname, sum(investment_value) over (order by investment_id) as total,email_id from client_investment where email_id=? group by DAY(created_at)
	query = "select sum(otherincome_value) as total,sum(otherincome_value) as grandtotal,email_id from client_otherincome where email_id=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			// if(results.length <= 0 || results[0].email_id !=user.email){
				// console.log("not other")
				// return res.status(401).json({message: "Incorrect Username or Password"});
			// }else if(results[0].email_id === user.email){
				// console.log("Get Daily Investment");
				var data = JSON.parse(JSON.stringify(results))
				// console.log("good");
				console.log("other income total "+data.total);
				res.status(200).json({token: data});
			// }else{
			// 	console.log("2 not other")
			// 	return res.status(400).json({message: "Something went Wrong"});
			// }
		}else{
			console.log("3 not other")
			return res.status(500).json(err);
		}
	});
});




router.post('/client/prejectedIncome',(req,res)=>{
	// console.log("usercontact");
	let user = req.body;
	let incomeRetirement = req.body.value.retirementIncome/100;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_user set projectRetirementIncome=? where email=?";

				connection.query(query,[incomeRetirement,user.email],(err,results)=>{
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