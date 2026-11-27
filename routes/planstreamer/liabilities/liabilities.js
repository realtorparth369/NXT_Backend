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
router.post('/client/liabilities', (req,res) => {
	console.log("Liabilities all data");
	console.log(req.body.value);
	console.log(req.body.email);
	let user = req.body;
	console.log(user);
	// query = "select email from client_user where email=?";
	// connection.query(query,[user.email],(err,results)=>{
	// 	if(!err){
			// if(results.length <=0){

				query = "insert into client_goodliabilities(email_id,goodDebt,liabilities_detail,liabilities_value,liabilities_currency) values(?,?,?,?,?)";
				
	// console.log(user.value.accounttype);
				connection.query(query,[user.email,user.value.debt,user.value.liabilitiesDetails,user.value.value,user.value.currency],(err,results)=>{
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



// Client side Authentication
router.post('/client/badliabilities', (req,res) => {
	console.log("BadLiabilities all data");
	console.log(req.body.value);
	console.log(req.body.email);
	let user = req.body;
	console.log(user);
	// query = "select email from client_user where email=?";
	// connection.query(query,[user.email],(err,results)=>{
	// 	if(!err){
			// if(results.length <=0){

				query = "insert into client_badliabilities(email_id,badDebt,institution,interest,badliabilities_value,badliabilities_currency) values(?,?,?,?,?,?)";
				
	// console.log(user.value.accounttype);
				connection.query(query,[user.email,user.value.baddebt,user.value.institution,user.value.interest,user.value.value,user.value.currency],(err,results)=>{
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




router.post('/client/notificationbaddebtData', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select email_id,badDebt,institution,interest,badliabilities_currency from client_badliabilities where email_id=?";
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




router.post('/client/notificationgooddebtData', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select email_id,goodDebt,liabilities_detail,liabilities_value,liabilities_currency from client_goodliabilities where email_id=?";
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




router.post('/client/getgoodliabilitydata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select liabilities_id,email_id,goodDebt,liabilities_detail,liabilities_value,liabilities_currency,YEAR(created_at) as yname from client_goodliabilities where email_id=?";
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
				console.log("Get Good liability");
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
router.post('/client/editGoodLiabilities', (req,res) => {
	let user = req.body;
	// console.log("edit investment");
	// console.log(user);
	query = "select email_id from client_goodliabilities where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_goodliabilities set goodDebt=?,liabilities_detail=?,liabilities_value=?,liabilities_currency=? where liabilities_id=? and email_id=?";

				connection.query(query,[user.debt,user.detail,user.value,user.selected_currency,user.liability_id,user.email],(err,results)=>{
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




router.post('/client/deleteGoodLiabilitiesdata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Delete Investment Data");
	// console.log(user);

	query = "select email_id from client_goodliabilities where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";

				// query = "update client_user set tsfa=?,rrsp=?,resp=?,stocks=?,real_estate=?,savings=?,trust_demds=?,insurances=?,total_investments=? where email=?";
				query = "delete from client_goodliabilities where liabilities_id=? and email_id=?";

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




router.post('/client/getbadliabilitydata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Investment Data");
	// console.log(user);
	query = "select badliabilities_id,email_id,badDebt,institution,interest,badliabilities_value,badliabilities_currency,YEAR(created_at) as yname from client_badliabilities where email_id=?";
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
				console.log("Get Good liability");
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
router.post('/client/editBadLiabilities', (req,res) => {
	let user = req.body;
	// console.log("edit investment");
	// console.log(user);
	query = "select email_id from client_badliabilities where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_badliabilities set badDebt=?,institution=?,interest=?,badliabilities_value=?,badliabilities_currency=? where badliabilities_id=? and email_id=?";

				connection.query(query,[user.baddebt,user.institution,user.interest,user.badliabilityvalue,user.badLiabilityCurrency,user.badliabilities_id,user.email],(err,results)=>{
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




router.post('/client/deleteBadLiabilitiesdata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("Delete Investment Data");
	// console.log(user);

	query = "select email_id from client_badliabilities where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";

				// query = "update client_user set tsfa=?,rrsp=?,resp=?,stocks=?,real_estate=?,savings=?,trust_demds=?,insurances=?,total_investments=? where email=?";
				query = "delete from client_badliabilities where badliabilities_id=? and email_id=?";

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




router.post('/client/getDaillyGooddebtdata',(req,res)=>{
		const user = req.body;
	// console.log("Daily invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

// select DAY(created_at) as dname,MONTHNAME(created_at) as mname, sum(investment_value) over (order by investment_id) as total,email_id from client_investment where email_id=? group by DAY(created_at)
	query = "select distinct DAY(created_at) as dname,MONTHNAME(created_at) as mname, YEAR(created_at) as yname, sum(liabilities_value) over (order by DAY(created_at)) as total,email_id from client_goodliabilities where email_id=?";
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




router.post('/client/getMonthlyGooddebtdata',(req,res)=>{
		const user = req.body;
	// console.log("Monthly invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select MONTHNAME(created_at) as mname, sum(liabilities_value) as total,email_id from client_goodliabilities where email_id=? group by MONTH(created_at)";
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





router.post('/client/getYearlyGooddebtdata',(req,res)=>{
		const user = req.body;
	console.log("Yearly invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select YEAR(created_at) as yname, sum(liabilities_value) as total,email_id from client_goodliabilities where email_id=? group by YEAR(created_at)";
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





router.post('/client/getGooddebtdata',(req,res)=>{
		const user = req.body;
	console.log("gggggggggggoooooooooooooooddddddddddddd");
	// console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

// select DAY(created_at) as dname,MONTHNAME(created_at) as mname, sum(investment_value) over (order by investment_id) as total,email_id from client_investment where email_id=? group by DAY(created_at)
	query = "select sum(liabilities_value) as total,sum(liabilities_value) as grandtotal,email_id from client_goodliabilities where email_id=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			// if(results.length <= 0 || results[0].email_id !=user.email){
				// return res.status(401).json({message: "Incorrect Username or Password"});
			// }else if(results[0].email_id === user.email){
				// console.log("Get Daily Investment");
				var data = JSON.parse(JSON.stringify(results))
				console.log("good");
				// console.log(data);
				console.log(data.grandtotal)
				res.status(200).json({token: data});
			// }else{
			// 	return res.status(400).json({message: "Something went Wrong"});
			// }
		}else{
			return res.status(500).json(err);
		}
	});
});




router.post('/client/getDaillyBaddebtdata',(req,res)=>{
		const user = req.body;
	// console.log("Daily invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

// select DAY(created_at) as dname,MONTHNAME(created_at) as mname, sum(investment_value) over (order by investment_id) as total,email_id from client_investment where email_id=? group by DAY(created_at)
	query = "select distinct DAY(created_at) as dname,MONTHNAME(created_at) as mname, YEAR(created_at) as yname, sum(badliabilities_value) over (order by DAY(created_at)) as total,email_id from client_badliabilities where email_id=?";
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




router.post('/client/getMonthlyBaddebtdata',(req,res)=>{
		const user = req.body;
	// console.log("Monthly invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select MONTHNAME(created_at) as mname, sum(badliabilities_value) as total,email_id from client_badliabilities where email_id=? group by MONTH(created_at)";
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



router.post('/client/getYearlyBaddebtdata',(req,res)=>{
		const user = req.body;
	console.log("Yearly invest Data");
	console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select YEAR(created_at) as yname, sum(badliabilities_value) as total,email_id from client_badliabilities where email_id=? group by YEAR(created_at)";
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






router.post('/client/getBaddebtdata',(req,res)=>{
		const user = req.body;
	// console.log("Daily invest Data");
	// console.log(user);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

// select DAY(created_at) as dname,MONTHNAME(created_at) as mname, sum(investment_value) over (order by investment_id) as total,email_id from client_investment where email_id=? group by DAY(created_at)
	query = "select  sum(badliabilities_value) as total,sum(badliabilities_value) as grandtotal,email_id from client_badliabilities where email_id=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.email){
				// console.log("Get Daily Investment");
				var data = JSON.parse(JSON.stringify(results))
				console.log("bad");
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