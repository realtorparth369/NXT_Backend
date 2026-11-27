const express = require('express');
const connection = require('../connection');
const router = express.Router();
const jwt = require('jsonwebtoken');
require('dotenv').config();
const otpGenerator = require('otp-generator');
const nodemailer = require('nodemailer');
const multer = require('multer');

const app = express();
const fs = require("fs");

const upload = multer({storage:multer.memoryStorage()});
const axios = require('axios');




const API_KEY = '62Z7TA3M4RBEY302'; // Replace with your actual API key
const SYMBOL = 'tsla'; // Replace with the desired stock symbol



// const axios = require('axios');



router.post('/abcd', (req, res) => {
	console.log("abcdefghijklmnopqrstuvwxyz")
})

router.get('/api/stock', async (req, res) => {

// const options = {
//   method: 'GET',
//   url: 'https://apidojo-yahoo-finance-v1.p.rapidapi.com/auto-complete',
//   params: {
//     q: 'tesla',
//     region: 'US'
//   },
//   headers: {
//     'X-RapidAPI-Key': '4fac7ae10fmsh82dc4acb28cd2eep1a3cecjsn28d88759e47f',
//     'X-RapidAPI-Host': 'apidojo-yahoo-finance-v1.p.rapidapi.com'
//   }
// };
// try {
// 	const response = await axios.request(options);
// 	console.log(response.data);
// } catch (error) {
// 	console.error(error);
// }




	// const axios = require('axios');

const options = {
  method: 'GET',
  url: 'https://alpha-vantage.p.rapidapi.com/query',
  params: {
    interval: '1hour',
    function: 'TIME_SERIES_INTRADAY',
    symbol: 'MSFT',
    datatype: 'json',
    output_size: 'compact'
  },
  headers: {
    'X-RapidAPI-Key': '4fac7ae10fmsh82dc4acb28cd2eep1a3cecjsn28d88759e47f',
    'X-RapidAPI-Host': 'alpha-vantage.p.rapidapi.com'
  }
};

try {
	const response = await axios.request(options);
	console.log(response.data);
	res.json(response.data);
} catch (error) {
	console.error(error);
}




  // try {
// 	console.log("its coming111")
  //   const response = await axios.get(
  //   	`https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=IBM&apikey=62Z7TA3M4RBEY302`
  //   );
  //   // var url = 'https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=IBM&interval=5min&apikey=demo';
// 	console.log("its coming222")

  //   const stockData = {
  //     symbol: response.data.symbol,
  //     price: response.data.latestPrice,
  //   };
 // 	console.log(stockData)
  //   res.json(stockData);
  // } catch (error) {
  //   console.error('Error fetching stock data:', error.message);
  //   res.status(500).json({ error: 'Internal Server Error' });
  // }
});


router.post('/advisor/getadvisordata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	console.log("userData");
	// console.log(user);
	query = "select * from advisor_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


				const response = {
					id: results[0].id,
					firstname: results[0].firstname,
					lastname: results[0].lastname,
					contactNumber: results[0].contactNumber,
					dob: results[0].dob,
					email: results[0].email,
					profile_img: results[0].profile_img,
					secondary_email: results[0].secondary_email,
					work_phone: results[0].work_phone,
					address: results[0].address,
					postalcode: results[0].postalcode,
					city: results[0].city,
					province: results[0].province,
				}
				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: response});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});

});




router.post('/advisor/profileimage',(req,res)=>{
	console.log("profileimage");
	// console.log(req.body);
	// console.log(req.body.email);
	let user = req.body;
	query = "select email from advisor_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update advisor_user set profile_img=? where email=?";

				connection.query(query,[user.value.toString('base64'),user.email],(err,results)=>{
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




router.post('/advisor/updatedetails',(req,res)=>{
	// console.log("usercontact");
	// console.log(req.body.value);
	// console.log(req.body.email);
	let user = req.body;
	query = "select email from advisor_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0 || results[0].address !== null){				
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }else if(results[0].email = user.email){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update advisor_user set dob=?,address=?,city=?,province=?,postalcode=? where email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.dob,user.value.address,user.value.city,user.value.province,user.value.postalcode,user.email],(err,results)=>{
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



router.post('/advisor/ncafClientLanguageData',(req,res)=>{
	console.log("usercontact");
	// console.log(req.body.value);
	console.log(req.body);
	let user = req.body;
	query = "select client_email,advisor_email from invite_advisor where client_email=? and advisor_email=?";
	connection.query(query,[user.email,user.advisor_email],(err,results)=>{
		if(!err){
				query = "update invite_advisor set client_newclient=?,client_repaper=?,client_addserviceoraccount=?,client_iachange=?,client_kycupdate=?,client_ncaflanguage=? where client_email=? and advisor_email=?";

				connection.query(query,[user.value.newclient,user.value.repaper,user.value.addServiceorAccount,user.value.IAChange,user.value.kycUpdate,user.value.Language,user.email,user.advisor_email],(err,results)=>{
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



router.post('/advisor/investknowledgeandexperience',(req,res)=>{
	// console.log("usercontact");
	// console.log(req.body.value);
	console.log(req.body);
	let user = req.body;
	query = "select client_email,advisor_email from invite_advisor where client_email=? and advisor_email=?";
	connection.query(query,[user.email,user.advisoremail],(err,results)=>{
		if(!err){
			console.log("done")
				// query = "update invite_advisor set clientId=?,bestDescribesYou=?,yearsExperience=?,moneyMarketInstruments=?,gics=?,bondsOrdebentures=?,commonshare=?,nonconvertiblePreferredShares=?,Warrents=?,TrustUnits=?,MutualFunds=?,ConvertiblePreferredShares=?,flowThroughShares=?,ExchangeTradedFunds=?,options=?,privatePlacements=?,newIssuesIPOs=?,foreignExchanges=?,structuredProductsHedgeFunds=?,LeveragedETFsorInverseETFs=?,reporting_insider=?,reporting_insider_ifyes=?,significant_shareholder=?,significant_shareholder_ifyes=?,authority_over_the_account=?,authority_over_the_account_ifyes=?,financial_interest=?,financial_interest_ifyes=?,guarantee_the_accounts=?,guarantee_the_accounts_ifyes=?,member_of_your_family=?,member_of_your_family_ifyes=?,advisor_have_direct_or_indirect_interestrate=?,advisor_have_direct_or_indirect_interestrate_ifyes=?,trade_or_intend_to_trade=?,trade_or_intend_to_trade_ifyes=?,have_any_other_accounts_with_us=?,have_any_other_accounts_with_us_ifyes=?,foreign_politically_exposed_person=?,domestic_politically_exposed_person=?,head_of_international_organization=?,if_yes=?,Beneficial_Ownership=?,Security_Holder_Materials=?,iAPW_Affilitates=?,Disclosure_Regarding_Sharing=?,Verification_of_Identity=?,Known_Your_Client=?,face_to_face=?,were_you_introduced=?,IA_registered=?,Referral_Account=?,Initial_Proposed=?,initial_orders=?,inpersoneVerification=?,other=?,document_number=?,expiry_date=?,issuing_jurisdiction=?,file_no=?,Canadian_Credit_Bureau=?,pass_fail=?,doc_name_type=?,reference_number=?,second_doc_name_type=?,second_reference_number=?,Purpose_of_Account=?,Purpose_of_Account_other=?,time_horizon=?,Cash_Equiv=?,income_investment_objectives=?,Growth_investment_objectives=?,Speculation_investment_objectives=?,low_risk_tolerance=?,med_risk_tolerance=?,high_risk_tolerance=?,low_risk_capacity=?,med_risk_capacity=?,high_risk_capacity=?,fee_stuctured=?,addons=?,source_of_funds=?,source_of_funds_other=?,advisor_code=? where email=?";
				query = "update invite_advisor set authority_over_another_iAPW=?,authority_over_another_iAPW_ifyes=?,advisor_fname=?,advisor_lname=?,client_clientId=?,client_bestDescribesYou=?,client_yearsExperience=?,client_moneyMarketInstruments=?,client_gics=?,client_bondsOrdebentures=?,client_commonshare=?,client_nonconvertiblePreferredShares=?,client_Warrents=?,client_TrustUnits=?,client_MutualFunds=?,client_ConvertiblePreferredShares=?,client_flowThroughShares=?,client_ExchangeTradedFunds=?,client_options=?,client_privatePlacements=?,client_newIssuesIPOs=?,client_foreignExchanges=?,client_structuredProductsHedgeFunds=?,client_LeveragedETFsorInverseETFs=?,client_reporting_insider=?,client_reporting_insider_ifyes=?,client_significant_shareholder=?,client_significant_shareholder_ifyes=?,client_authority_over_the_account=?,client_authority_over_the_account_ifyes=?,client_financial_interest=?,client_financial_interest_ifyes=?,client_guarantee_the_accounts=?,client_guarantee_the_accounts_ifyes=?,client_member_of_your_family=?,client_member_of_your_family_ifyes=?,client_advisor_have_direct_or_indirect_interestrate=?,client_advisor_have_direct_or_indirect_interestrate_ifyes=?,client_trade_or_intend_to_trade=?,client_trade_or_intend_to_trade_ifyes=?,client_have_any_other_accounts_with_us=?,client_have_any_other_accounts_with_us_ifyes=?,client_foreign_politically_exposed_person=?,client_domestic_politically_exposed_person=?,client_head_of_international_organization=?,client_if_yes=?,client_Beneficial_Ownership=?,client_Security_Holder_Materials=?,client_iAPW_Affilitates=?,client_Disclosure_Regarding_Sharing=?,client_Verification_of_Identity=?,client_Known_Your_Client=?,client_face_to_face=?,client_were_you_introduced=?,client_IA_registered=?,client_Referral_Account=?,client_Initial_Proposed=?,client_initial_orders=?,client_inpersoneVerification=?,client_other=?,client_document_number=?,client_expiry_date=?,client_issuing_jurisdiction=?,client_file_no=?,client_Canadian_Credit_Bureau=?,client_pass_fail=?,client_doc_name_type=?,client_reference_number=?,client_second_doc_name_type=?,client_second_reference_number=?,client_Purpose_of_Account=?,client_Purpose_of_Account_other=?,client_time_horizon=?,client_Cash_Equiv=?,client_income_investment_objectives=?,client_Growth_investment_objectives=?,client_Speculation_investment_objectives=?,client_low_risk_tolerance=?,client_med_risk_tolerance=?,client_high_risk_tolerance=?,client_low_risk_capacity=?,client_med_risk_capacity=?,client_high_risk_capacity=?,client_fee_stuctured=?,client_addons=?,client_source_of_funds=?,client_source_of_funds_other=?,client_advisor_code=? where client_email=? and advisor_email=?";

				connection.query(query,[user.value.authority_over_another_iAPW,user.value.authority_over_another_iAPW_ifyes,user.fname,user.lname,user.value.clientId,user.value.bestDescribesYou,user.value.yearsExperience,user.value.moneyMarketInstruments,user.value.gics,user.value.bondsOrdebentures,user.value.commonshare,user.value.nonconvertiblePreferredShares,user.value.Warrents,user.value.TrustUnits,user.value.MutualFunds,user.value.ConvertiblePreferredShares,user.value.flowThroughShares,user.value.ExchangeTradedFunds,user.value.options,user.value.privatePlacements,user.value.newIssuesIPOs,user.value.foreignExchanges,user.value.structuredProductsHedgeFunds,user.value.LeveragedETFsorInverseETFs,user.value.reporting_insider,user.value.reporting_insider_ifyes,user.value.significant_shareholder,user.value.significant_shareholder_ifyes,user.value.authority_over_the_account,user.value.authority_over_the_account_ifyes,user.value.financial_interest,user.value.financial_interest_ifyes,user.value.guarantee_the_accounts,user.value.guarantee_the_accounts_ifyes,user.value.member_of_your_family,user.value.member_of_your_family_ifyes,user.value.advisor_have_direct_or_indirect_interestrate,user.value.advisor_have_direct_or_indirect_interestrate_ifyes,user.value.trade_or_intend_to_trade,user.value.trade_or_intend_to_trade_ifyes,user.value.other_accounts_with_us,user.value.other_accounts_with_us_ifyes,user.value.foreign_politically_exposed_person,user.value.domestic_politically_exposed_person,user.value.head_of_international_organization,user.value.ifyes,user.value.Beneficial_Ownership,user.value.Security_Holder_Materials,user.value.iAPW_Affilitates,user.value.Disclosure_Regarding_Sharing,user.value.Verification_of_Identity,user.value.Known_Your_Client,user.value.face_to_face,user.value.were_you_introduced,user.value.IA_registered,user.value.Referral_Account,user.value.Initial_Proposed,user.value.initial_orders,user.value.inpersoneVerification,user.value.other,user.value.document_number,user.value.expiry_date,user.value.issuing_jurisdiction,user.value.file_no,user.value.Canadian_Credit_Bureau,user.value.pass_fail,user.value.doc_name_type,user.value.reference_number,user.value.second_doc_name_type,user.value.second_reference_number,user.value.Purpose_of_Account,user.value.Purpose_of_Account_other,user.value.time_horizon,user.value.Cash_Equiv,user.value.income_investment_objectives,user.value.Growth_investment_objectives,user.value.Speculation_investment_objectives,user.value.low_risk_tolerance,user.value.med_risk_tolerance,user.value.high_risk_tolerance,user.value.low_risk_capacity,user.value.med_risk_capacity,user.value.high_risk_capacity,user.value.fee_stuctured,user.value.addons,user.value.source_of_funds,user.value.source_of_funds_other,user.value.advisor_code,user.email,user.advisoremail],(err,results)=>{
					if(!err){

						return res.status(200).json({message:"Succesfully Update"});
					}else{
						console.log(err);
						return res.status(500).json(err);
					}
				});
		}else{
			console.log(err)
			return res.status(500).json(err);
		}
	});
});




router.post('/advisor/additionaldetails',(req,res)=>{
	console.log("additionaldetails");
	console.log(req.body.value);
	// console.log(req.body.email);
	let user = req.body;
	query = "select email from advisor_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0 || results[0].address !== null){				
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }else if(results[0].email = user.email){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update advisor_user set secondary_email=?,work_phone=? where email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.email,user.value.contactNumber,user.email],(err,results)=>{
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








router.post('/client/inviteAdvisor', (req,res) => {
	const data = req.body;

	// console.log(req.body);
	// let user = req.body;
	query = "select advisor_email from invite_advisor where advisor_email=?"
	connection.query(query,[data.inviteemail],(err,results)=>{
		if(!err){
			var alldata = JSON.parse(JSON.stringify(results))
				// console.log(alldata);
			// console.log("Results : "+alldata.advisor_email);
			if(data.email === data.inviteemail){
				console.log("You can not invite to your Self.")
				return res.status(401).json({message: "Advisor already Invited"});
			}
			else if(alldata.length <= 0 || alldata[0].advisor_email !== data.inviteemail || alldata[0].advisor_email === data.inviteemail){
				// console.log("is null")
				query = "insert into invite_advisor(client_email,client_id,advisor_email) values(?,?,?)";
				connection.query(query,[data.email,data.id,data.inviteemail],(err,results)=>{
					// if(!err){


				var transporter = nodemailer.createTransport({
				  service: 'gmail',
				  auth: {
				    user: 'paramsolutionsotp@gmail.com',
				    pass: 'lmukdngstebmywzd'
				  }
				});

				var mailOptions = {
				  from: 'paramsolutionsotp@gmail.com',
				  to: data.inviteemail,
				  subject: 'ParamSolutions.inc',
				  text: `Hello from PlanStreamer. You Invite by your Friend (`+data.fname+` `+data.lname+`)  Check this Link:  http://clientstreamer.s3-website-us-east-1.amazonaws.com/advisor/loginbyid/`+data.id+``
				};
				// http://www.clientstreamer.com
				
// http://www.clientstreamer.ca.s3-website-us-east-1.amazonaws.com/advisor/loginbyid/

				transporter.sendMail(mailOptions, function(error, info){
				  if (error) {
				    console.log(error);
			 		return res.status(500).json(err);

				  } else {
				    console.log('Email sent: ' + info.response);
				    return res.status(200).json({message:"Succesfully Registered"});

				  }
				});
				// }else{
				// 	return res.status(500).json(err);
				// }
				return res.status(200).json({message: "Successfully Loged In"});
			});
			}
			// else if(alldata[0].advisor_email === data.inviteemail){
			// 	console.log("Advisor Already Invited")
			// 	return res.status(401).json({message: "Advisor already Invited"});

			// }
			else{
				console.log("Something Wrong")
				return res.status(400).json({message: "Something went Wrong"});
			}



			// if(results.length <=0){

			// }else{
			// 	return res.status(400).json({message:"Email Already Exist"});
			// }
		}else{
			return res.status(500).json(err,{server:"server down"});
		}
	});


});





router.post('/client/inviteClient', (req,res) => {
	const data = req.body;

	// console.log(req.body);
	// let user = req.body;
	query = "select advisor_email from invite_advisor where advisor_email=?"
	connection.query(query,[data.inviteemail],(err,results)=>{
		if(!err){
			var alldata = JSON.parse(JSON.stringify(results))
				// console.log(alldata);
			// console.log("Results : "+alldata.advisor_email);
			if(data.email === data.inviteemail){
				console.log("You can not invite to your Self.")
				return res.status(401).json({message: "Advisor already Invited"});
			}
			else if(alldata.length <= 0 || alldata[0].advisor_email !== data.inviteemail || alldata[0].advisor_email === data.inviteemail){
				// console.log("is null")
				query = "insert into invite_advisor(client_email,advisor_email) values(?,?)";
				connection.query(query,[data.email,data.inviteemail],(err,results)=>{
					// query = "insert into client_user(email,"
					// if(!err){


				var transporter = nodemailer.createTransport({
				  service: 'gmail',
				  auth: {
				    user: 'paramsolutionsotp@gmail.com',
				    pass: 'lmukdngstebmywzd'
				  }
				});

				var mailOptions = {
				  from: 'paramsolutionsotp@gmail.com',
				  to: data.inviteemail,
				  subject: 'ParamSolutions.inc',
				  text: `Hello from ClientStreamer. You Invite by your Advisor (`+data.fname+` `+data.lname+`)  Check this Link:  http://www.planstreamer.com/client/request/login`
				};
// http://www.clientstreamer.ca.s3-website-us-east-1.amazonaws.com/advisor/loginbyid/

				transporter.sendMail(mailOptions, function(error, info){
				  if (error) {
				    console.log(error);
			 		return res.status(500).json(err);

				  } else {
				    console.log('Email sent: ' + info.response);
				    return res.status(200).json({message:"Succesfully Registered"});

				  }
				});
				// }else{
				// 	return res.status(500).json(err);
				// }
				return res.status(200).json({message: "Successfully Loged In"});
			});
			}
			// else if(alldata[0].advisor_email === data.inviteemail){
			// 	console.log("Advisor Already Invited")
			// 	return res.status(401).json({message: "Advisor already Invited"});

			// }
			else{
				console.log("Something Wrong")
				return res.status(400).json({message: "Something went Wrong"});
			}



			// if(results.length <=0){

			// }else{
			// 	return res.status(400).json({message:"Email Already Exist"});
			// }
		}else{
			return res.status(500).json(err,{server:"server down"});
		}
	});


});




router.post('/client/get_your_client', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("ghghghghghgh")
	// console.log("get Advisor Email");
	query = "select client_email from invite_advisor where advisor_email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			// if(results.length <= 0 || results[0].email_id !=user.email){
				// console.log("error1");
			// 	return res.status(401).json({message: "Incorrect Username"});
			// }else if(results[0].email_id === user.email){


				// const response = {
				// 	investment_id: results[0].investment_id,
				// 	email_id: results[0].email_id,
				// 	investment_account_type: results[0].investment_account_type,
				// 	investment_institution: results[0].investment_institution,
				// 	investment_value: results[0].investment_value,
				// 	investment_selected_currency: results[0].investment_selected_currency,
				// }
				// console.log(results);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: results});
			// }else{
			// 	return res.status(400).json({message: "Something went Wrong"});
			// }
		}else{
			// console.log("error3");
			return res.status(500).json(err);
		}
	});

});




router.post('/client/get_your_advisor', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("ghghghghghgh")
	// console.log("get Advisor Email");
	query = "select advisor_email from invite_advisor where client_email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			// if(results.length <= 0 || results[0].email_id !=user.email){
				// console.log("error1");
			// 	return res.status(401).json({message: "Incorrect Username"});
			// }else if(results[0].email_id === user.email){


				// const response = {
				// 	investment_id: results[0].investment_id,
				// 	email_id: results[0].email_id,
				// 	investment_account_type: results[0].investment_account_type,
				// 	investment_institution: results[0].investment_institution,
				// 	investment_value: results[0].investment_value,
				// 	investment_selected_currency: results[0].investment_selected_currency,
				// }
				// console.log(results);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: results});
			// }else{
			// 	return res.status(400).json({message: "Something went Wrong"});
			// }
		}else{
			// console.log("error3");
			return res.status(500).json(err);
		}
	});

});




router.post('/advisor/getclientdata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("get Client Data")
	// console.log(user.Cid);
	query = "select * from client_user where id=?";
	connection.query(query,[user.Cid], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].id !=user.Cid){
				// console.log("error1");
				return res.status(401).json({message: "Incorrect Username"});
			}else if(results[0].id == user.Cid){

				// var data = JSON.parse(JSON.stringify(results[0]))

				const response = {
					firstname: results[0].firstname,
					lastname: results[0].lastname,
					dob: results[0].dob,
					email: results[0].email,
					contactNumber: results[0].contactNumber,
					marital_status: results[0].marital_status,
					partner_name: results[0].partner_name,
					partner_dob: results[0].partner_dob,
					address: results[0].address,
					city: results[0].city,
					postalcode: results[0].postalcode,
					province: results[0].province,
					profile_img: results[0].profile_img,
				}
				// console.log(results);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// console.log(results)
				res.status(200).json({token: response});
			}else{
				console.log("error2");
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			// console.log("error3");
			return res.status(500).json(err);
		}
	});

});



router.post('/advisor/getclientrealestatedata',(req,res)=>{
		const user = req.body;
	// console.log("real Data");
	// console.log(user.Cemail);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select * from client_realEstate where email_id=?";
	connection.query(query,[user.Cemail], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.Cemail){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.Cemail){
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




router.post('/advisor/getclientinvestmentdata',(req,res)=>{
		const user = req.body;
	// console.log("real Data");
	// console.log(user.Cemail);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select * from client_investment where email_id=?";
	connection.query(query,[user.Cemail], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.Cemail){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.Cemail){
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






router.post('/client/addSomeDatatoclient',(req,res)=>{
		const user = req.body;
	console.log("All Client Data");
	console.log(user.cashfloaw+" dddddddddddd");
	console.log(user.totalNetworth+" dddddddddddd");
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";

	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			// q = "update "
				// res.status(200).json({token: data});
			query = "update client_user set cashflow=?,total_networth=? where email=?";
			connection.query(query,[user.cashfloaw,user.totalNetworth,user.email],(err,results)=>{

						query = "select * from invite_advisor where client_email=?";
						connection.query(query,[user.email], (err,results)=>{
						// q = "update "
						// res.status(200).json({token: data});
						query = "update invite_advisor set cashflow=?,total_networth=? where client_email=?";
						connection.query(query,[user.cashfloaw,user.totalNetworth,user.email],(err,results)=>{	
					});
			
				});

				return res.status(200).json({message:"Succesfully Update"});
			});
		}else{
			return res.status(500).json(err);
		}
	});
});

router.post('/advisor/filter',(req,res)=>{
	const user = req.body;
	console.log(user);

	query = "select * from invite_advisor where advisor_email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			// const clemails = [];
			if(results.length <= 0 || results[0].advisor_email !=user.email){
				console.log("incorrect Email")
				return res.status(401).json({message: "Incorrect Username"});
			}else if(results[0].advisor_email === user.email){
				query = "select * from invite_advisor where "
				var data = JSON.parse(JSON.stringify(results))
				res.status(200).json({token: data});
			}else{
				console.log("Something Wrong")
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
});



router.post('/advisor/getallclientdata',(req,res)=>{
		const user = req.body;
	console.log("All Client Data");
	console.log(user.email);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	// query = "select investment_id,email_id,investment_value,year from client_investment where year=?";
	query = "select * from invite_advisor where advisor_email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			const clemails = [];
			if(results.length <= 0 || results[0].advisor_email !=user.email){
				console.log("incorrect Email")
				return res.status(401).json({message: "Incorrect Username"});
			}else if(results[0].advisor_email === user.email){
				console.log("Get Year real");
				var data = JSON.parse(JSON.stringify(results))
				// console.log(results.client_email);
				// for(let i = 0; i < this.InvestdataValue.length; i++){

				// }
				// clemails.push(data.client_email)
				// console.log("client_emails :"+results.client_email)
				res.status(200).json({token: data});
			}else{
				console.log("Something Wrong")
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
});





router.post('/advisor/getclientdatabyid',(req,res)=>{
		const user = req.body;
	console.log("all Client Data");
	console.log(user.email);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				// console.log("error1");
				return res.status(401).json({message: "Incorrect Username"});
			}else if(results[0].email == user.email){

				// var data = JSON.parse(JSON.stringify(results[0]))

				// const response = {
				// 	firstname: results[0].firstname,
				// 	lastname: results[0].lastname,
				// 	dob: results[0].dob,
				// 	email: results[0].email,
				// 	contactNumber: results[0].contactNumber,
				// 	marital_status: results[0].marital_status,
				// 	partner_name: results[0].partner_name,
				// 	partner_dob: results[0].partner_dob,
				// 	address: results[0].address,
				// 	city: results[0].city,
				// 	postalcode: results[0].postalcode,
				// 	province: results[0].province,
				// 	profile_img: results[0].profile_img
				// }

				const response = {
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
					retireAt: results[0].retireAt,
					email: results[0].email,
					total_income: results[0].total_income,
					total_investments: results[0].total_investments,
					total_debt: results[0].total_debt,
					total_expenses: results[0].total_expenses,
					Spouse_is: results[0].Spouse_is,
					partner_name: results[0].partner_firstname,
					partner_lastname: results[0].partner_lastname,
					partner_dob: results[0].partner_dob,
					partnerRetireAt: results[0].partnerRetireAt,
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
					pancard_img: results[0].pancard_img,
					pancard_permission: results[0].pancard_permission,
					reporting_insider: results[0].reporting_insider,
				    clientId: results[0].clientId,
				    bestDescribesYou: results[0].bestDescribesYou,
				    yearsExperience: results[0].yearsExperience,
				    moneyMarketInstruments: results[0].moneyMarketInstruments,
				    gics: results[0].gics,
				    bondsOrdebentures: results[0].bondsOrdebentures,
				    commonshare: results[0].commonshare,
				    nonconvertiblePreferredShares: results[0].nonconvertiblePreferredShares,
				    Warrents: results[0].Warrents,
				    TrustUnits: results[0].TrustUnits,
				    MutualFunds: results[0].MutualFunds,
				    ConvertiblePreferredShares: results[0].ConvertiblePreferredShares,
				    flowThroughShares: results[0].flowThroughShares,
				    ExchangeTradedFunds: results[0].ExchangeTradedFunds,
				    options: results[0].options,
				    privatePlacements: results[0].privatePlacements,
				    newIssuesIPOs: results[0].newIssuesIPOs,
				    foreignExchanges: results[0].foreignExchanges,
				    structuredProductsHedgeFunds: results[0].structuredProductsHedgeFunds,
				    LeveragedETFsorInverseETFs: results[0].LeveragedETFsorInverseETFs,
				    reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,					
					newclient: results[0].newclient,
					repaper: results[0].repaper,
					addserviceoraccount: results[0].addserviceoraccount,
					iachange: results[0].iachange,
					kycupdate: results[0].kycupdate,
					ncaflanguage: results[0].ncaflanguage,
					Beneficial_Ownership: results[0].Beneficial_Ownership,
					Security_Holder_Materials: results[0].Security_Holder_Materials,
					iAPW_Affilitates: results[0].iAPW_Affilitates,
					Disclosure_Regarding_Sharing: results[0].Disclosure_Regarding_Sharing,
					Verification_of_Identity: results[0].Verification_of_Identity,
					Known_Your_Client: results[0].Known_Your_Client,
					face_to_face: results[0].face_to_face,
					were_you_introduced: results[0].were_you_introduced,
					IA_registered: results[0].IA_registered,
					Referral_Account: results[0].Referral_Account,
					Initial_Proposed: results[0].Initial_Proposed,
					initial_orders: results[0].initial_orders,
					inpersoneVerification: results[0].inpersoneVerification,
					other: results[0].other,
					document_number: results[0].document_number,
					expiry_date: results[0].expiry_date,
					issuing_jurisdiction: results[0].issuing_jurisdiction,
					file_no: results[0].file_no,
					Canadian_Credit_Bureau: results[0].Canadian_Credit_Bureau,
					pass_fail: results[0].pass_fail,
					doc_name_type: results[0].doc_name_type,
					reference_number: results[0].reference_number,
					second_doc_name_type: results[0].second_doc_name_type,
					second_reference_number: results[0].second_reference_number,
					name_of_bankAccount: results[0].name_of_bankAccount,
					institution_number: results[0].institution_number,
					transit_number: results[0].transit_number,
					account_number: results[0].account_number,
					employmentstatus: results[0].employmentstatus,
					type_of_business: results[0].type_of_business,
					job_title: results[0].job_title,
					years_with_employer: results[0].years_with_employer,
					current_number_of_dependent: results[0].current_number_of_dependent,
					income_from_all_sources: results[0].income_from_all_sources,
					Spouse_employmentstatus: results[0].Spouse_employmentstatus,
					Spouse_type_of_business: results[0].Spouse_type_of_business,
					Spouse_employerAddress: results[0].Spouse_employerAddress,
					Spouse_job_title: results[0].Spouse_job_title,
					Spouse_years_with_employer: results[0].Spouse_years_with_employer,
					Spouse_current_number_of_dependent: results[0].Spouse_current_number_of_dependent,
					Spouse_income_from_all_sources: results[0].Spouse_income_from_all_sources,
					Purpose_of_Account: results[0].Purpose_of_Account,
					Purpose_of_Account_other: results[0].Purpose_of_Account_other,
					time_horizon: results[0].time_horizon,
					Cash_Equiv: results[0].Cash_Equiv,
					income_investment_objectives: results[0].income_investment_objectives,
					Growth_investment_objectives: results[0].Growth_investment_objectives,
					Speculation_investment_objectives: results[0].Speculation_investment_objectives,
					low_risk_tolerance: results[0].low_risk_tolerance,
					med_risk_tolerance: results[0].med_risk_tolerance,
					high_risk_tolerance: results[0].high_risk_tolerance,
					low_risk_capacity: results[0].low_risk_capacity,
					med_risk_capacity: results[0].med_risk_capacity,
					high_risk_capacity: results[0].high_risk_capacity,
					fee_stuctured: results[0].fee_stuctured,
					addons: results[0].addons,
					source_of_funds: results[0].source_of_funds,
					source_of_funds_other: results[0].source_of_funds_other,
					advisor_code: results[0].advisor_code,
					projectRetirementIncome: results[0].projectRetirementIncome,
					inflationRate: results[0].inflationRate,
					realinflationRate: results[0].realinflationRate,
				}
				// console.log(results);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// console.log(results)
				res.status(200).json({token: response});
			}else{
				console.log("error2");
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			// console.log("error3");
			return res.status(500).json(err);
		}
	});
});





router.post('/advisor/getclientrealestatedatabyid',(req,res)=>{
		const user = req.body;
	// console.log("all Client Data");
	// console.log(user.email);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	query = "select * from client_realEstate where email_id=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.email){
				// console.log("Get Year real");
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





router.post('/advisor/getclientinvestmentdatabyid',(req,res)=>{
		const user = req.body;
	// console.log("all Client Data");
	// console.log(user.email);
	// let a = user.year - 4
	// let b = user.year
	// console.log(a+" "+b);

	query = "select * from client_investment where email_id=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email_id === user.email){
				// console.log("Get Year real");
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





router.post('/aadvisor/login', (req,res) => {
	const user = req.body;
	query = "select email,password from advisor_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].password !=user.password){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].password === user.password){



				const OTP = otpGenerator.generate(6, {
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
				  text: `Hello from ParamSolutions.inc Thanks to connect with our Team. Your OTP is `+OTP+`. This OTP will not used after 5 Minutes so Please Hurry up to Signin we will catch you there...`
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


				const response = { email: results[0].email }
				const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: accessToken});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});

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





// Client side Authentication
router.post('/advisor/signup', (req,res) => {
	console.log("Hello")
	console.log(req.body);
	let user = req.body;
	query = "select email,password from advisor_user where email=?"
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			if(results.length <=0){
				const encryptedAdvisorPassword = encrypt(user.password);
				query = "insert into advisor_user(firstname,lastname,contactNumber,email,password) values(?,?,?,?,?)";
				connection.query(query,[user.firstname,user.lastname,user.contactNumber,user.email,encryptedAdvisorPassword],(err,results)=>{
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
				  text: `Hello from ParamSolutions.inc Thanks to connect with our Team. Your OTP is `+OTP+`. This OTP will not used after 5 Minutes so Please Hurry up to Signin we will catch you there...`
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
				return res.status(200).json({token: accessToken});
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




router.post('/advisor/login', (req,res) => {
	console.log("hello");
	const user = req.body;
	query = "select email,password from advisor_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			
			const decryptedOutputPassword = decrypt(results[0].password);
			if(results.length <= 0 || decryptedOutputPassword !=user.password){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(decryptedOutputPassword === user.password){



				// const OTP = otpGenerator.generate(4, {
			 //        digits: true, alphabets: false, upperCase: false, specialChars: false
			 //    });
			 //    console.log("Verification Code is "+OTP);


				// var transporter = nodemailer.createTransport({
				//   service: 'gmail',
				//   auth: {
				//     user: 'paramsolutionsotp@gmail.com',
				//     pass: 'lmukdngstebmywzd'
				//   }
				// });

				// var mailOptions = {
				//   from: 'paramsolutionsotp@gmail.com',
				//   to: user.email,
				//   subject: 'ParamSolutions.inc',
				//   text: `Hello from ParamSolutions.inc Thanks to connect with our Team. Your OTP is `+OTP+`. This OTP will not used after 5 Minutes so Please Hurry up to Signin we will catch you there...`
				// };


				// transporter.sendMail(mailOptions, function(error, info){
				//   if (error) {
				//     console.log(error);
				//   } else {
				//     console.log('Email sent: ' + info.response);
				//   }
				// });



				// otpquery = "update client_user set otp="+OTP+" where email=?";
				// connection.query(otpquery,[user.email],(error,result)=>{
				// 	if(!error){
				// 		console.log("OTP saved Succesfully");
				// 	}else{
				// 		console.log("OTP not Saved");
				// 	}
				// });
				console.log(user.email);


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



router.post('/advisor/verification',(req,res)=>{
	const user = req.body;
	console.log(user);
	query = "select otp from advisor_user where otp=?";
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

router.post('/advisor/otpauthenticate',(req,res)=>{
	const user = req.body;
	console.log("Authenticate :"+user)
	query = "select email from advisor_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email !== user.email){
				return res.status(400).json({message: "email is Not Available"});
			}else if(results[0].email === user.email){
				return res.status(200).json({token: "email is Available"});
			}else{
				// console.log("empty che pan kaik bhul che");
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
});






router.post('/client/otpauthenticate',(req,res)=>{
	const user = req.body;
	console.log("Authenticate :"+user)
	query = "select email from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email !== user.email){
				return res.status(400).json({message: "email is Not Available"});
			}else if(results[0].email === user.email){
				return res.status(200).json({token: "email is Available"});
			}else{
				// console.log("empty che pan kaik bhul che");
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
});




router.post('/advisor/resetpassword',(req,res)=>{
	const user = req.body;
	console.log(user);
	query = "select email,id from advisor_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			if(results.length <= 0){
				return res.status(401).json({err: "Incorrect Email"});
			}else if(results[0].email === user.email){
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
				  text: `Reset Password Go to this Link : http://www.clientstreamer.com/advisor/resetp/`+results[0].id+``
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



router.post('/advisor/newresetpassword',(req,res)=>{
	const user = req.body;
	console.log("new password");
	console.log(user.id);
	query = "select email,id from advisor_user where id=?";
	connection.query(query,[user.id],(err,results)=>{
		if(!err){
			if(results.length <= 0){
				return res.status(401).json({message: "Incorrect Username"});
			}else if(results[0].id = user.id){
				
				const encryptedClientPassword = encrypt(user.pass);
				query = "update advisor_user set password=? where id=?";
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













router.post('/client/getuserdata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	console.log("userData");
	console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


				const response = {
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
					retireAt: results[0].retireAt,
					email: results[0].email,
					total_income: results[0].total_income,
					total_investments: results[0].total_investments,
					total_debt: results[0].total_debt,
					total_networth: results[0].total_networth,
					total_expenses: results[0].total_expenses,
					Spouse_is: results[0].Spouse_is,
					partner_firstname: results[0].partner_firstname,
					partner_lastname: results[0].partner_lastname,
					partner_dob: results[0].partner_dob,
					partnerRetireAt: results[0].partnerRetireAt,
					childone_name: results[0].childone_name,
					childone_dob: results[0].childone_dob,
					childeducation1: results[0].childeducation1,
					childtwo_name: results[0].childtwo_name,
					childtwo_dob: results[0].childtwo_dob,
					childeducation2: results[0].childeducation2,
					childthree_name: results[0].childthree_name,
					childthree_dob: results[0].childthree_dob,
					childeducation3: results[0].childeducation3,
					childfourth_name: results[0].childfourth_name,
					childfourth_dob: results[0].childfourth_dob,
					childeducation4: results[0].childeducation4,
					childfifth_name: results[0].childfifth_name,
					childfifth_dob: results[0].childfifth_dob,
					childeducation5: results[0].childeducation5,
					childsixth_name: results[0].childsixth_name,
					childsixth_dob: results[0].childsixth_dob,
					childeducation6: results[0].childeducation6,
					childseventh_name: results[0].childseventh_name,
					childseventh_dob: results[0].childseventh_dob,
					childeducation7: results[0].childeducation7,
					work_phone: results[0].work_phone,
					secondary_email: results[0].secondary_email,
					profile_img: results[0].profile_img,
					pancard_img: results[0].pancard_img,
					pancard_permission: results[0].pancard_permission,
					reporting_insider: results[0].reporting_insider,
				    clientId: results[0].clientId,
				    bestDescribesYou: results[0].bestDescribesYou,
				    yearsExperience: results[0].yearsExperience,
				    moneyMarketInstruments: results[0].moneyMarketInstruments,
				    gics: results[0].gics,
				    bondsOrdebentures: results[0].bondsOrdebentures,
				    commonshare: results[0].commonshare,
				    nonconvertiblePreferredShares: results[0].nonconvertiblePreferredShares,
				    Warrents: results[0].Warrents,
				    TrustUnits: results[0].TrustUnits,
				    MutualFunds: results[0].MutualFunds,
				    ConvertiblePreferredShares: results[0].ConvertiblePreferredShares,
				    flowThroughShares: results[0].flowThroughShares,
				    ExchangeTradedFunds: results[0].ExchangeTradedFunds,
				    options: results[0].options,
				    privatePlacements: results[0].privatePlacements,
				    newIssuesIPOs: results[0].newIssuesIPOs,
				    foreignExchanges: results[0].foreignExchanges,
				    structuredProductsHedgeFunds: results[0].structuredProductsHedgeFunds,
				    LeveragedETFsorInverseETFs: results[0].LeveragedETFsorInverseETFs,
				    reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,					
					newclient: results[0].newclient,
					repaper: results[0].repaper,
					addserviceoraccount: results[0].addserviceoraccount,
					iachange: results[0].iachange,
					kycupdate: results[0].kycupdate,
					ncaflanguage: results[0].ncaflanguage,
					Beneficial_Ownership: results[0].Beneficial_Ownership,
					Security_Holder_Materials: results[0].Security_Holder_Materials,
					iAPW_Affilitates: results[0].iAPW_Affilitates,
					Disclosure_Regarding_Sharing: results[0].Disclosure_Regarding_Sharing,
					Verification_of_Identity: results[0].Verification_of_Identity,
					Known_Your_Client: results[0].Known_Your_Client,
					face_to_face: results[0].face_to_face,
					were_you_introduced: results[0].were_you_introduced,
					IA_registered: results[0].IA_registered,
					Referral_Account: results[0].Referral_Account,
					Initial_Proposed: results[0].Initial_Proposed,
					initial_orders: results[0].initial_orders,
					inpersoneVerification: results[0].inpersoneVerification,
					other: results[0].other,
					document_number: results[0].document_number,
					expiry_date: results[0].expiry_date,
					issuing_jurisdiction: results[0].issuing_jurisdiction,
					file_no: results[0].file_no,
					Canadian_Credit_Bureau: results[0].Canadian_Credit_Bureau,
					pass_fail: results[0].pass_fail,
					doc_name_type: results[0].doc_name_type,
					reference_number: results[0].reference_number,
					second_doc_name_type: results[0].second_doc_name_type,
					second_reference_number: results[0].second_reference_number,
					name_of_bankAccount: results[0].name_of_bankAccount,
					institution_number: results[0].institution_number,
					transit_number: results[0].transit_number,
					account_number: results[0].account_number,
					employmentstatus: results[0].employmentstatus,
					type_of_business: results[0].type_of_business,
					job_title: results[0].job_title,
					years_with_employer: results[0].years_with_employer,
					current_number_of_dependent: results[0].current_number_of_dependent,
					income_from_all_sources: results[0].income_from_all_sources,
					Spouse_employmentstatus: results[0].Spouse_employmentstatus,
					Spouse_type_of_business: results[0].Spouse_type_of_business,
					Spouse_employerAddress: results[0].Spouse_employerAddress,
					Spouse_job_title: results[0].Spouse_job_title,
					Spouse_years_with_employer: results[0].Spouse_years_with_employer,
					Spouse_current_number_of_dependent: results[0].Spouse_current_number_of_dependent,
					Spouse_income_from_all_sources: results[0].Spouse_income_from_all_sources,
					Purpose_of_Account: results[0].Purpose_of_Account,
					Purpose_of_Account_other: results[0].Purpose_of_Account_other,
					time_horizon: results[0].time_horizon,
					Cash_Equiv: results[0].Cash_Equiv,
					income_investment_objectives: results[0].income_investment_objectives,
					Growth_investment_objectives: results[0].Growth_investment_objectives,
					Speculation_investment_objectives: results[0].Speculation_investment_objectives,
					low_risk_tolerance: results[0].low_risk_tolerance,
					med_risk_tolerance: results[0].med_risk_tolerance,
					high_risk_tolerance: results[0].high_risk_tolerance,
					low_risk_capacity: results[0].low_risk_capacity,
					med_risk_capacity: results[0].med_risk_capacity,
					high_risk_capacity: results[0].high_risk_capacity,
					fee_stuctured: results[0].fee_stuctured,
					addons: results[0].addons,
					source_of_funds: results[0].source_of_funds,
					source_of_funds_other: results[0].source_of_funds_other,
					advisor_code: results[0].advisor_code,
					projectRetirementIncome: results[0].projectRetirementIncome,
					inflationRate: results[0].inflationRate,
					realinflationRate: results[0].realinflationRate,
				}
				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: response});
			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});

});








router.post('/client/getuserdatafrominvitedadvisors', (req,res) => {
	// console.log("hello");
	const user = req.body;
	console.log("userData");
	console.log(user);
	query = "select * from invite_advisor where client_email=? and advisor_email=?";
	connection.query(query,[user.email,user.advisor_email], (err,results)=>{
		if(!err){
			// if(results.length <= 0 || results[0].client_email !=user.email){
			// 	return res.status(401).json({message: "Incorrect Username or Password"});
			// }else if(results[0].client_email === user.email){


				const response = {
					id: results[0].client_id,
					firstname: results[0].firstname,
					lastname: results[0].lastname,
					contactNumber: results[0].client_contactNumber,
					dob: results[0].client_dob,
					email: results[0].client_email,
					marital_status: results[0].client_marital_status,
					address: results[0].client_address,
					postalcode: results[0].client_postalcode,
					city: results[0].client_city,
					province: results[0].client_province,
					email: results[0].client_email,
					// total_income: results[0].total_income,
					// total_investments: results[0].total_investments,
					// total_debt: results[0].total_debt,
					// total_expenses: results[0].total_expenses,
					Spouse_is: results[0].client_spouse_is,
					partner_firstname: results[0].client_partner_fname,
					partner_lastname: results[0].client_partner_lname,
					partner_dob: results[0].client_partner_dob,
					childone_name: results[0].client_childone_name,
					childone_dob: results[0].client_childone_dob,
					childtwo_name: results[0].client_childtwo_name,
					childtwo_dob: results[0].client_childtwo_dob,
					childthree_name: results[0].client_childthree_name,
					childthree_dob: results[0].client_childthree_dob,
					childfourth_name: results[0].client_childfourth_name,
					childfourth_dob: results[0].client_childfourth_dob,
					childfifth_name: results[0].client_childfifth_name,
					childfifth_dob: results[0].client_childfifth_dob,
					childsixth_name: results[0].client_childsixth_name,
					childsixth_dob: results[0].client_childsixth_dob,
					childseventh_name: results[0].client_childseventh_name,
					childseventh_dob: results[0].client_childseventh_dob,
					// work_phone: results[0].work_phone,
					reporting_insider: results[0].client_reporting_insider,
				    clientId: results[0].client_clientId,
				    bestDescribesYou: results[0].client_bestDescribesYou,
				    yearsExperience: results[0].client_yearsExperience,
				    moneyMarketInstruments: results[0].client_moneyMarketInstruments,
				    gics: results[0].client_gics,
				    bondsOrdebentures: results[0].client_bondsOrdebentures,
				    commonshare: results[0].client_commonshare,
				    nonconvertiblePreferredShares: results[0].client_nonconvertiblePreferredShares,
				    Warrents: results[0].client_Warrents,
				    TrustUnits: results[0].client_TrustUnits,
				    MutualFunds: results[0].client_MutualFunds,
				    ConvertiblePreferredShares: results[0].client_ConvertiblePreferredShares,
				    flowThroughShares: results[0].client_flowThroughShares,
				    ExchangeTradedFunds: results[0].client_ExchangeTradedFunds,
				    options: results[0].client_options,
				    privatePlacements: results[0].client_privatePlacements,
				    newIssuesIPOs: results[0].client_newIssuesIPOs,
				    foreignExchanges: results[0].foreignExchanges,
				    structuredProductsHedgeFunds: results[0].client_structuredProductsHedgeFunds,
				    LeveragedETFsorInverseETFs: results[0].client_LeveragedETFsorInverseETFs,
				    reporting_insider: results[0].client_reporting_insider,
					reporting_insider_ifyes: results[0].client_reporting_insider_ifyes,
					significant_shareholder: results[0].client_significant_shareholder,
					significant_shareholder_ifyes: results[0].client_significant_shareholder_ifyes,
					authority_over_the_account: results[0].client_authority_over_the_account,
					authority_over_the_account_ifyes: results[0].client_authority_over_the_account_ifyes,
					financial_interest: results[0].client_financial_interest,
					financial_interest_ifyes: results[0].client_financial_interest_ifyes,
					guarantee_the_accounts: results[0].client_guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].client_guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].client_member_of_your_family,
					member_of_your_family_ifyes: results[0].client_member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].client_advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].client_advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].client_trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].client_trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].client_have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].client_have_any_other_accounts_with_us_ifyes,
					authority_over_another_iAPW: results[0].authority_over_another_iAPW,
					authority_over_another_iAPW_ifyes: results[0].authority_over_another_iAPW_ifyes,
					foreign_politically_exposed_person: results[0].client_foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].client_domestic_politically_exposed_person,
					head_of_international_organization: results[0].client_head_of_international_organization,
					if_yes: results[0].client_if_yes,					
					newclient: results[0].client_newclient,
					repaper: results[0].client_repaper,
					addserviceoraccount: results[0].client_addserviceoraccount,
					iachange: results[0].client_iachange,
					kycupdate: results[0].client_kycupdate,
					ncaflanguage: results[0].client_ncaflanguage,
					Beneficial_Ownership: results[0].client_Beneficial_Ownership,
					Security_Holder_Materials: results[0].client_Security_Holder_Materials,
					iAPW_Affilitates: results[0].client_iAPW_Affilitates,
					Disclosure_Regarding_Sharing: results[0].client_Disclosure_Regarding_Sharing,
					Verification_of_Identity: results[0].client_Verification_of_Identity,
					Known_Your_Client: results[0].client_Known_Your_Client,
					face_to_face: results[0].client_face_to_face,
					were_you_introduced: results[0].client_were_you_introduced,
					IA_registered: results[0].client_IA_registered,
					Referral_Account: results[0].client_Referral_Account,
					Initial_Proposed: results[0].client_Initial_Proposed,
					initial_orders: results[0].client_initial_orders,
					inpersoneVerification: results[0].client_inpersoneVerification,
					other: results[0].client_other,
					document_number: results[0].client_document_number,
					expiry_date: results[0].client_expiry_date,
					issuing_jurisdiction: results[0].client_issuing_jurisdiction,
					file_no: results[0].client_file_no,
					Canadian_Credit_Bureau: results[0].client_Canadian_Credit_Bureau,
					pass_fail: results[0].client_pass_fail,
					doc_name_type: results[0].client_doc_name_type,
					reference_number: results[0].client_reference_number,
					second_doc_name_type: results[0].client_second_doc_name_type,
					second_reference_number: results[0].client_second_reference_number,
					name_of_bankAccount: results[0].client_name_of_bankAccount,
					institution_number: results[0].client_institution_number,
					transit_number: results[0].client_transit_number,
					account_number: results[0].client_account_number,
					employmentstatus: results[0].client_employmentstatus,
					type_of_business: results[0].client_type_of_business,
					job_title: results[0].client_job_title,
					years_with_employer: results[0].client_years_with_employer,
					current_number_of_dependent: results[0].client_current_number_of_dependent,
					income_from_all_sources: results[0].client_income_from_all_sources,
					Spouse_employmentstatus: results[0].client_Spouse_employmentstatus,
					Spouse_type_of_business: results[0].client_Spouse_type_of_business,
					Spouse_employerAddress: results[0].client_Spouse_employerAddress,
					Spouse_job_title: results[0].client_Spouse_job_title,
					Spouse_years_with_employer: results[0].client_Spouse_years_with_employer,
					Spouse_current_number_of_dependent: results[0].client_Spouse_current_number_of_dependent,
					Spouse_income_from_all_sources: results[0].client_Spouse_income_from_all_sources,
					Purpose_of_Account: results[0].client_Purpose_of_Account,
					Purpose_of_Account_other: results[0].client_Purpose_of_Account_other,
					time_horizon: results[0].client_time_horizon,
					Cash_Equiv: results[0].client_Cash_Equiv,
					income_investment_objectives: results[0].client_income_investment_objectives,
					Growth_investment_objectives: results[0].client_Growth_investment_objectives,
					Speculation_investment_objectives: results[0].client_Speculation_investment_objectives,
					low_risk_tolerance: results[0].client_low_risk_tolerance,
					med_risk_tolerance: results[0].client_med_risk_tolerance,
					high_risk_tolerance: results[0].client_high_risk_tolerance,
					low_risk_capacity: results[0].client_low_risk_capacity,
					med_risk_capacity: results[0].client_med_risk_capacity,
					high_risk_capacity: results[0].client_high_risk_capacity,
					fee_stuctured: results[0].client_fee_stuctured,
					addons: results[0].client_addons,
					source_of_funds: results[0].client_source_of_funds,
					source_of_funds_other: results[0].client_source_of_funds_other,
					advisor_code: results[0].client_advisor_code,
				}
				// console.log(response);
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





router.post('/client/checkcriticaldetails', (req,res) => {
	console.log("hello");
	const user = req.body;
	console.log(user)
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
				// console.log("Results "+results[0].email);
		if(!err){
			if(results.length <= 0 ||  results[0].firstname != user.value.fname || results[0].lastname != user.value.lname || results[0].dob != user.value.dob){
				console.log("not Checked")
				return res.status(401).json({message: "Incorrect"});
			}else if(results[0].firstname === user.value.fname || results[0].lasttname === user.value.lname || results[0].dob === user.value.dob){




				// const response = { email: results[0].email }
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({message: "Checked"});
			}else{
				// console.log("not")
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			// console.log("Server down")
			return res.status(500).json(err,{server:"server down"});
		}
	});

});


router.post('/client/getclientcriticaldata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	console.log("userData");
	// console.log(user);
	query = "select * from client_critical_info where client_email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].client_email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].client_email === user.email){


				// const response = {
				// 	id: results[0].id,
				// 	image_type: results[0].image_type,
				// 	critical_image: results[0].critical_image,
				// 	permission: results[0].permission,
				// 	client_email: results[0].client_email,
				// }
				// console.log(response);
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




router.post('/client/permissioncheck',(req,res)=>{
	let data = req.body;
	query = "select * from permission_advisors where advisor_email=?";
	connection.query(query,[data.advisoremail],(err,results)=>{
		if(!err){
				// query = "select * from permission_advisors where email=?";

				// connection.query(query,[user.value.reporting_insider,user.value.reporting_insider_ifyes,user.value.significant_shareholder,user.value.significant_shareholder_ifyes,user.value.authority_over_the_account,user.value.authority_over_the_account_ifyes,user.value.financial_interest,user.value.financial_interest_ifyes,user.value.guarantee_the_accounts,user.value.guarantee_the_accounts_ifyes,user.value.member_of_your_family,user.value.member_of_your_family_ifyes,user.value.advisor_have_direct_or_indirect_interestrate,user.value.advisor_have_direct_or_indirect_interestrate_ifyes,user.value.trade_or_intend_to_trade,user.value.trade_or_intend_to_trade_ifyes,user.value.other_accounts_with_us,user.value.other_accounts_with_us_ifyes,user.value.foreign_politically_exposed_person,user.value.domestic_politically_exposed_person,user.value.head_of_international_organization,user.value.ifyes,user.email],(err,results)=>{
				// 	if(!err){
				// 		return res.status(200).json({message:"Succesfully Update"});
				// 	}else{
				// 		return res.status(500).json(err);
				// 	}
				// });
			console.log("No Permission")
				return res.status(200).json({message:"Succesfull"});
		}else{
			console.log("Permission Gived")
			return res.status(500).json(err);
		}
	});
});




router.post('/client/pancardimage',(req,res)=>{

		console.log("Investment all data");
	// console.log(req.body.value);
	// console.log(req.body.email);
	let user = req.body;
	console.log(user);
	for(let i=0; i<user.selectedAdvisor.length; i++){
		query = "insert into permission_advisors(email,advisor_email) values(?,?)";
				
				connection.query(query,[user.email,user.selectedAdvisor[i].item_text],(err,results)=>{
					// if(!err){
					// 	return res.status(200).json({message:"Succesfully Added"});
					// }else{
					// 	return res.status(500).json(err);
					// }
				});
	}
	// query = "select email from client_user where email=?";
	// connection.query(query,[user.email],(err,results)=>{
	// 	if(!err){
			// if(results.length <=0){

				query = "insert into client_critical_info(licenceName,documentNumber,expiryDate,IssuingJurisdiction,client_email,image_type,critical_image,permission) values(?,?,?,?,?,?,?,?)";
				
	// console.log(user.value.accounttype);
				connection.query(query,[user.permission.licenceName,user.permission.documentNumber,user.permission.expiryDate,user.permission.IssuingJurisdiction,user.email,user.permission.imageType,user.value,user.permission.permission],(err,results)=>{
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







router.post('/client/bankingreference',(req,res)=>{
	console.log("usercontact");
	// console.log(req.body.value);
	console.log(req.body);
	let user = req.body;
	query = "select client_email from invite_advisor where client_email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			console.log("not")
				query = "update invite_advisor set client_name_of_bankAccount=?,client_institution_number=?,client_transit_number=?,client_account_number=?,client_employmentstatus=?,client_type_of_business=?,client_job_title=?,client_years_with_employer=?,client_current_number_of_dependent=?,client_income_from_all_sources=?,client_Spouse_employmentstatus=?,client_Spouse_type_of_business=?,client_Spouse_employerAddress=?,client_Spouse_job_title=?,client_Spouse_years_with_employer=?,client_Spouse_income_from_all_sources=? where client_email=?";

				connection.query(query,[user.value.name_of_bankAccount,user.value.institution_number,user.value.transit_number,user.value.account_number,user.value.employmentstatus,user.value.type_of_business,user.value.job_title,user.value.years_with_employer,user.value.current_number_of_dependent,user.value.income_from_all_sources,user.value.Spouse_employmentstatus,user.value.Spouse_type_of_business,user.value.Spouse_employerAddress,user.value.Spouse_job_title,user.value.Spouse_years_with_employer,user.value.Spouse_income_from_all_sources,user.email],(err,results)=>{
					if(!err){
						console.log("ok")
						return res.status(200).json({message:"Succesfully Update"});
					}else{
						console.log("not ok")
						return res.status(500).json(err);
					}
				});
		}else{
			console.log(yes)
			return res.status(500).json(err);
		}
	});
});




router.post('/client/getuserbankingReferencedata', (req,res) => {
	const user = req.body;
	    console.log("regrewgewgrgewgwgegwegg4egewegdgwwgdsdfbgfdbfbvfbfbf")

	query = "select * from invite_advisor where client_email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){

			if(results.length <= 0 || results[0].client_email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].client_email === user.email){
				// const response = {
				// 	id: results[0].id,
				// 	dob: results[0].dob,
				// 	realInflationRate: results[0].realinflationRate
				// }
			console.log(results)
				var data = JSON.parse(JSON.stringify(results))
				res.status(200).json({token: data});
				}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});

});




router.post('/client/regulatory/information',(req,res)=>{
	console.log("profileimage");
	// console.log(req.body);
	// console.log(req.body.email);
	let user = req.body;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_user set reporting_insider=?,reporting_insider_ifyes=?,significant_shareholder=?,significant_shareholder_ifyes=?,authority_over_the_account=?,authority_over_the_account_ifyes=?,financial_interest=?,financial_interest_ifyes=?,guarantee_the_accounts=?,guarantee_the_accounts_ifyes=?,member_of_your_family=?,member_of_your_family_ifyes=?,advisor_have_direct_or_indirect_interestrate=?,advisor_have_direct_or_indirect_interestrate_ifyes=?,trade_or_intend_to_trade=?,trade_or_intend_to_trade_ifyes=?,have_any_other_accounts_with_us=?,have_any_other_accounts_with_us_ifyes=?,foreign_politically_exposed_person=?,domestic_politically_exposed_person=?,head_of_international_organization=?,if_yes=? where email=?";

				connection.query(query,[user.value.reporting_insider,user.value.reporting_insider_ifyes,user.value.significant_shareholder,user.value.significant_shareholder_ifyes,user.value.authority_over_the_account,user.value.authority_over_the_account_ifyes,user.value.financial_interest,user.value.financial_interest_ifyes,user.value.guarantee_the_accounts,user.value.guarantee_the_accounts_ifyes,user.value.member_of_your_family,user.value.member_of_your_family_ifyes,user.value.advisor_have_direct_or_indirect_interestrate,user.value.advisor_have_direct_or_indirect_interestrate_ifyes,user.value.trade_or_intend_to_trade,user.value.trade_or_intend_to_trade_ifyes,user.value.other_accounts_with_us,user.value.other_accounts_with_us_ifyes,user.value.foreign_politically_exposed_person,user.value.domestic_politically_exposed_person,user.value.head_of_international_organization,user.value.ifyes,user.email],(err,results)=>{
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



router.post('/client/profileimage',(req,res)=>{
	console.log("profileimage");
	// console.log(req.body);
	// console.log(req.body.email);
	let user = req.body;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_user set profile_img=? where email=?";

				connection.query(query,[user.value.toString('base64'),user.email],(err,results)=>{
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








router.post('/client/updatedetails',(req,res)=>{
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
				query = "update client_user set dob=?,retireAt=?,marital_status=?,address=?,city=?,province=?,postalcode=? where email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.dob,user.value.retireValue,user.value.maritalstatus,user.value.address,user.value.city,user.value.province,user.value.postalcode,user.email],(err,results)=>{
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







router.post('/client/familydetails',(req,res)=>{
	console.log("usercontact");
	let user = req.body;
	console.log(user.value.spouse_is);
	console.log(user.value.maritalstatus);
	console.log(req.body.email);
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0 || results[0].address !== null){				
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }else if(results[0].email = user.email){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update client_user set Spouse_is=?,partner_firstname=?,partner_lastname=?,partner_dob=?,partnerRetireAt=?,childone_name=?,childone_dob=?,childeducation1=?,childtwo_name=?,childtwo_dob=?,childeducation2=?,childthree_name=?,childthree_dob=?,childeducation3=?,childfourth_name=?,childfourth_dob=?,childeducation4=?,childfifth_name=?,childfifth_dob=?,childeducation5=?,childsixth_name=?,childsixth_dob=?,childeducation6=?,childseventh_name=?,childseventh_dob=?,childeducation7=?,marital_status=? where email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.spouse_is,user.value.partnerfirstname,user.value.partnerlastname,user.value.partnerdob,user.value.partnerRetireValue,user.value.childname1,user.value.childdob1,user.value.childeducation1,user.value.childname2,user.value.childdob2,user.value.childeducation2,user.value.childname3,user.value.childdob3,user.value.childeducation3,user.value.childname4,user.value.childdob4,user.value.childeducation4,user.value.childname5,user.value.childdob5,user.value.childeducation5,user.value.childname6,user.value.childdob6,user.value.childeducation6,user.value.childname7,user.value.childdob7,user.value.childeducation7,user.value.maritalstatus,user.email],(err,results)=>{
					if(!err){
						return res.status(200).json({message:"Succesfully Update"});
					}else{
						console.log(err)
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






router.post('/client/fromInviteadvisorsfamilydetails',(req,res)=>{
	console.log("usercontact");
	// console.log(req.body.value);
	// console.log(req.body.email);
	let user = req.body;
	query = "select client_email from invite_advisor where client_email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0 || results[0].address !== null){				
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }else if(results[0].email = user.email){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update invite_advisor set client_spouse_is=?,client_partner_fname=?,client_partner_lname=?,client_partner_dob=?,client_childone_name=?,client_childone_dob=?,client_childtwo_name=?,client_childtwo_dob=?,client_childthree_name=?,client_childthree_dob=?,client_childfourth_name=?,client_childfourth_dob=?,client_childfifth_name=?,client_childfifth_dob=?,client_childsixth_name=?,client_childsixth_dob=?,client_childseventh_name=?,client_childseventh_dob=?,client_marital_status=? where client_email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.spouse_is,user.value.partnerfirstname,user.value.partnerlastname,user.value.partnerdob,user.value.childname1,user.value.childdob1,user.value.childname2,user.value.childdob2,user.value.childname3,user.value.childdob3,user.value.childname4,user.value.childdob4,user.value.childname5,user.value.childdob5,user.value.childname6,user.value.childdob6,user.value.childname7,user.value.childdob7,user.value.maritalstatus,user.email],(err,results)=>{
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







router.post('/client/frominviteadvisorsupdatedetails',(req,res)=>{
	console.log("usercontact");
	// console.log(req.body.value);
	// console.log(req.body.email);
	let user = req.body;
	console.log(user.marital_status)
	query = "select client_email from invite_advisor where client_email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			console.log("no error")
			// if(results.length <=0 || results[0].address !== null){				
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }else if(results[0].email = user.email){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update invite_advisor set client_fname=?,client_lname=?,client_dob=?,client_marital_status=?,client_address=?,client_contactNumber=?,client_city=?,client_province=?,client_postalcode=? where client_email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.fname,user.lname,user.dob,user.marital_status,user.address,user.number,user.city,user.province,user.postalcode,user.email],(err,results)=>{
					if(!err){
						console.log("saved to advisor")
						return res.status(200).json({message:"Succesfully Update"});
					}else{
						console.log("not saved to advisor")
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




router.post('/client/updatedetails',(req,res)=>{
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
				query = "update client_user set dob=?,retireAt=?,marital_status=?,address=?,city=?,province=?,postalcode=? where email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.dob,user.value.retireValue,user.value.maritalstatus,user.value.address,user.value.city,user.value.province,user.value.postalcode,user.email],(err,results)=>{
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





router.post('/client/getdobandnetworthdata', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			// if(results.length <= 0 || results[0].email !=user.email){
			// 	return res.status(401).json({message: "Incorrect Username or Password"});
			// }else if(results[0].email === user.email){


				const response = {
					id: results[0].id,
					dob: results[0].dob,
					realInflationRate: results[0].realinflationRate
					
				}
				// console.log(response);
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




router.post('/client/familydetails',(req,res)=>{
	console.log("usercontact");
	console.log("Family "+req.body.value.partnerRetireAt);
	// console.log(req.body.email);
	let user = req.body;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0 || results[0].address !== null){				
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }else if(results[0].email = user.email){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update client_user set Spouse_is=?,partner_firstname=?,partner_lastname=?,partner_dob=?,partnerRetireAt=?,childone_name=?,childone_dob=?,childtwo_name=?,childtwo_dob=?,childthree_name=?,childthree_dob=?,childfourth_name=?,childfourth_dob=?,childfifth_name=?,childfifth_dob=?,childsixth_name=?,childsixth_dob=?,childseventh_name=?,childseventh_dob=?,marital_status=? where email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.spouse_is,user.value.partnerfirstname,user.value.partnerlastname,user.value.partnerdob,user.value.partnerRetireValue,user.value.childname1,user.value.childdob1,user.value.childname2,user.value.childdob2,user.value.childname3,user.value.childdob3,user.value.childname4,user.value.childdob4,user.value.childname5,user.value.childdob5,user.value.childname6,user.value.childdob6,user.value.childname7,user.value.childdob7,user.value.maritalstatus,user.email],(err,results)=>{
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




router.post('/client/additionaldetails',(req,res)=>{
	console.log("additionaldetails");
	console.log(req.body.value);
	// console.log(req.body.email);
	let user = req.body;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0 || results[0].address !== null){				
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }else if(results[0].email = user.email){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update client_user set secondary_email=?,work_phone=? where email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.email,user.value.contactNumber,user.email],(err,results)=>{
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





router.post('/client/frominviteadvisorsadditionaldetails',(req,res)=>{
	console.log("frominviteadvisorsadditionaldetails");
	console.log(req.body.value);
	// console.log(req.body.email);
	let user = req.body;
	query = "select client_email from invite_advisor where client_email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0 || results[0].address !== null){				
			// 	return res.status(400).json({message:"Email Does not Exist Exist"});
			// }else if(results[0].email = user.email){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update invite_advisor set client_work_phone=? where client_email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.contactNumber,user.email],(err,results)=>{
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
router.post('/client/howmuchmake', (req,res) => {
	console.log("usercontact");
	console.log(req.body.value);
	console.log(req.body.email);
	let user = req.body;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update client_user set earned_income=?,profit_income=?,interest_income=?,divided_income=?,rental_income=?,capital_gain_income=?,royalty_income=?,total_income=? where email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.earnedincome,user.value.profitincome,user.value.interestincome,user.value.dividedincome,user.value.rentalincome,user.value.capitalgain,user.value.royaltyincome,user.howMuchMakeTotal,user.email],(err,results)=>{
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




router.post('/client/addAdvisornotes', (req,res)=>{
	const user = req.body;
	console.log(user);
	query = "insert into advisor_notes(advisoremail,task_name,due_dates,categories,task_description) values(?,?,?,?,?)";
	connection.query(query,[user.email,user.value.taskName,user.value.duedate, user.value.category,user.value.taskdiscription],(err,results)=>{
		if(!err){
			console.log("no error")
			return res.status(200).json({message:"Succesfully Added"});
		}else{
			console.log(err);
			return res.status(500).json(err);
	}
});
});



// Client side Authentication
router.post('/client/updatetodo', (req,res) => {
	let user = req.body;
	console.log("edit note");
	console.log(user);
	query = "select advisoremail from advisor_notes where advisoremail=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update advisor_notes set task_name=?,due_dates=?,categories=?,task_description=? where id=? and advisoremail=?";

				connection.query(query,[user.taskname,user.duedate,user.category,user.discription,user.id,user.email],(err,results)=>{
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


router.post('/client/getAdvisornotes', (req,res) => {
	const user = req.body;
	query = "select * from advisor_notes where advisoremail=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].advisoremail !=user.email){
				return res.status(401).json({message: "Incorrect Username"});
			}else if(results[0].advisoremail === user.email){

				res.status(200).json({token: results});
			}else{
				// console.log("error2");
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			// console.log("error3");
			return res.status(500).json(err);
		}
	});
});




router.post('/client/deletetodo', (req,res) => {
	const user = req.body;
	query = "select advisoremail from advisor_notes where advisoremail=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "delete from advisor_notes where id=? and advisoremail=?";
				connection.query(query,[user.id,user.email],(err,results)=>{
					if(!err){
						console.log("Deleted");
						return res.status(200).json({message:"Succesfully Delete"});
					}else{
						return res.status(500).json(err);
					}
				});
		}else{
			return res.status(500).json(err);
		}
	});

});




router.post('/client/addnotes', (req,res)=>{
	const user = req.body;
	console.log(user);
	query = "insert into client_notes(email_id,note_detail) values(?,?)";
	connection.query(query,[user.email,user.value],(err,results)=>{
		if(!err){
			console.log("no error")
			return res.status(200).json({message:"Succesfully Added"});
		}else{
			console.log(err);
			return res.status(500).json(err);
	}
});
});


router.post('/client/getnotes', (req,res) => {
	// console.log("hello");
	const user = req.body;
	// console.log("ghghghghghgh")
	// console.log(user);
	query = "select email_id,note_id,note_detail from client_notes where email_id=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email_id !=user.email){
				// console.log("error1");
				return res.status(401).json({message: "Incorrect Username"});
			}else if(results[0].email_id === user.email){


				// const response = {
				// 	investment_id: results[0].investment_id,
				// 	email_id: results[0].email_id,
				// 	investment_account_type: results[0].investment_account_type,
				// 	investment_institution: results[0].investment_institution,
				// 	investment_value: results[0].investment_value,
				// 	investment_selected_currency: results[0].investment_selected_currency,
				// }
				// console.log(results);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				res.status(200).json({token: results});
			}else{
				// console.log("error2");
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			// console.log("error3");
			return res.status(500).json(err);
		}
	});

});




router.post('/client/deletenotes', (req,res) => {
	// console.log("hello");
	const user = req.body;
	console.log("Delete Investment Data");
	console.log(user);

	query = "select email_id from client_notes where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";

				// query = "update client_user set tsfa=?,rrsp=?,resp=?,stocks=?,real_estate=?,savings=?,trust_demds=?,insurances=?,total_investments=? where email=?";
				query = "delete from client_notes where note_id=? and email_id=?";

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
router.post('/client/editnote', (req,res) => {
	let user = req.body;
	console.log("edit note");
	console.log(user);
	query = "select email_id from client_notes where email_id=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
				query = "update client_notes set note_detail=? where note_id=? and email_id=?";

				connection.query(query,[user.value,user.id,user.email],(err,results)=>{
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
router.post('/client/tellusaboutinvestment', (req,res) => {
	//console.log("usercontact");
	//console.log(req.body.value);
	//console.log(req.body.email);
	let user = req.body;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update client_user set tsfa=?,rrsp=?,resp=?,stocks=?,real_estate=?,savings=?,trust_demds=?,insurances=?,total_investments=? where email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.tsfa,user.value.rrsp,user.value.resp,user.value.stocks,user.value.realestate,user.value.savings,user.value.trustdemds,user.value.insurances,user.tellUsAboutInvestmentTotal,user.email],(err,results)=>{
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
router.post('/client/tellusaboutdebt', (req,res) => {
	//console.log("usercontact");
	//console.log(req.body.value);
	//console.log(req.body.email);
	let user = req.body;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update client_user set mortgage=?,credit_card=?,student_loan=?,personal_loan=?,car_finance=?,secured_loan=?,heloc=?,unsecured_loan=?,total_debt=? where email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.mortgage,user.value.creditcard,user.value.studentloan,user.value.personalloan,user.value.carfinance,user.value.securedloan,user.value.heloc,user.value.unsecuredloan,user.tellUsAboutDebtTotal,user.email],(err,results)=>{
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
router.post('/client/tellusaboutyourexpenses', (req,res) => {
	//console.log("usercontact");
	//console.log(req.body.value);
	//console.log(req.body.email);
	let user = req.body;
	query = "select email from client_user where email=?";
	connection.query(query,[user.email],(err,results)=>{
		if(!err){
			// if(results.length <=0){
				// query = "insert into client_user(firstname,lastname,dob,marital_status) values(?,?,?,?) where ";
				query = "update client_user set property_tax=?,property_insurance=?,car_insurance=?,utilities=?,phone_bills=?,internet=?,gas=?,total_expenses=? where email=?";

				// query = "insert into client_user_data(email,password,otp) values(?,?,'')";
				connection.query(query,[user.value.propertytax,user.value.propertyinsurance,user.value.carinsurance,user.value.utilities,user.value.phonebills,user.value.internet,user.value.gas,user.tellUsAboutExpenses,user.email],(err,results)=>{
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





router.post('/client/howMuchMakeinfo',(req,res)=>{
	const user = req.body.email;
	// console.log("contactsInfo");
	// console.log(req.body.email);
	query = "select total_income from client_user where email=?";

	connection.query(query,[user], (err,results)=>{
		if(!err){
			if(results.length <= 0){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].total_income !== null){

				// console.log("Empty nathiiiii");
				return res.status(400).json({message: "Firstname is Not Available"});

			}else if(results[0].total_income === null){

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




router.post('/client/tellUsAboutDebtinfo',(req,res)=>{
	const user = req.body.email;
	// console.log("contactsInfo");
	// console.log(req.body.email);
	query = "select total_debt from client_user where email=?";

	connection.query(query,[user], (err,results)=>{
		if(!err){
			if(results.length <= 0){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].total_debt !== null){

				// console.log("Empty nathiiiii");
				return res.status(400).json({message: "Firstname is Not Available"});

			}else if(results[0].total_debt === null){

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



router.post('/client/tellUsAboutExpensesinfo',(req,res)=>{
	const user = req.body.email;
	// console.log("contactsInfo");
	// console.log(req.body.email);
	query = "select total_expenses from client_user where email=?";

	connection.query(query,[user], (err,results)=>{
		if(!err){
			if(results.length <= 0){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].total_expenses !== null){

				// console.log("Empty nathiiiii");
				return res.status(400).json({message: "Firstname is Not Available"});

			}else if(results[0].total_expenses === null){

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

router.post('/client/tellUsAboutInvestmentsinfo',(req,res)=>{
	const user = req.body.email;
	// console.log("contactsInfo");
	// console.log(req.body.email);
	query = "select total_investments from client_user where email=?";

	connection.query(query,[user], (err,results)=>{
		if(!err){
			if(results.length <= 0){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].total_investments !== null){

				// console.log("Empty nathiiiii");
				return res.status(400).json({message: "Firstname is Not Available"});

			}else if(results[0].total_investments === null){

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


const { PDFDocument } = require('pdf-lib');
const { readFile, writeFile } = require('fs/promises');


const path = require('path');
app.set('views',path.join(__dirname,'views'))
app.set('view engine', 'ejs');

async function createPDF(input, output, data) {
	try{
		const pd = await PDFDocument.load(await readFile(`PlanStreamer_sonidhruvit1000@gmail.com.pdf`))
		const fnamevalue = pd.getForm().getFields().map((f)=>f.getName());
		const pdfFieldNames1 = pd.getForm();


		const lnamevalue = pdfFieldNames1.getTextField('account_holder_last_name').getText();
		// console.log(lnamevalue);
		const marrieageStatus = pdfFieldNames1.getRadioGroup('Mar status').getSelected();
		// console.log(marrieageStatus)
		const newClient2 =	pdfFieldNames1.getCheckBox('New client').isChecked();
		// console.log(newClient2)
		const ser = pdfFieldNames1.getCheckBox('Add service or account').isChecked();
		// console.log(ser)
			// pdfFieldNames.getRadioGroup('Mar status').select('married');

		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		const pdfFieldNames = pdfDoc.getForm();

		if(data.lastname != "" && data.lastname != null){
			pdfFieldNames.getTextField('account_holder_last_name').setText(data.lastname);
		}


if(data.advisorfirstname != "" && data.advisorlastname != null){
			pdfFieldNames.getTextField('ia_full_names').setText(data.advisorfirstname+" "+data.advisorlastname);
		}
		if(data.firstname != "" && data.firstname != null){
			pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		}
		if(data.address !="" && data.address != null){
			pdfFieldNames.getTextField('Adresse').setText(data.address);
		}
		if(data.postalcode != "" && data.postalcode != null){
			pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		}
		if(data.dob !="" && data.dob != null){
			pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		}
		if(data.city !="" && data.city != null){
			pdfFieldNames.getTextField('Ville').setText(data.city);
		}
		if(data.province !="" && data.province != null){
			pdfFieldNames.getTextField('Prov').setText(data.province);
		}
		pdfFieldNames.getTextField('Pays').setText('Canada');
		if(data.email !="" && data.email != null){
			pdfFieldNames.getTextField('E-mail').setText(data.email);
		}

		if(data.marital_status !="" && data.marital_status != null){
			if(data.marital_status === 'single'){
				pdfFieldNames.getRadioGroup('Mar status').select('single');
			}
			if(data.marital_status === 'married'){
				pdfFieldNames.getRadioGroup('Mar status').select('married');
			}
			if(data.marital_status === 'common law'){
				pdfFieldNames.getRadioGroup('Mar status').select('common law');
			}
			if(data.marital_status === 'civil union'){
				pdfFieldNames.getRadioGroup('Mar status').select('civil union');
			}
			if(data.marital_status === 'separated'){
				pdfFieldNames.getRadioGroup('Mar status').select('separated');
			}
			if(data.marital_status === 'divorced'){
				pdfFieldNames.getRadioGroup('Mar status').select('divorced');
			}
			if(data.marital_status === 'widowed'){
				pdfFieldNames.getRadioGroup('Mar status').select('widowed');
			}
		}

		if(data.address != "" && data.address != null && data.city != "" && data.city != null && data.province != "" && data.province != null && data.postalcode != "" && data.postalcode != null){
			pdfFieldNames.getTextField('Courriel').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		}
		if(data.city !="" && data.city != null){
		pdfFieldNames.getTextField('city').setText(data.city);
		}
		if(data.province !="" && data.province != null){
		pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		}
		pdfFieldNames.getTextField('Country').setText('Canada');
		if(data.postalcode !="" && data.postalcode != null){
		pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		}
		if(data.city !="" && data.city != null){
		pdfFieldNames.getRadioGroup('Citizenship 1').select('button1');
		}
		if(data.firstname !="" && data.firstname != null && data.lastname !="" && data.lastname != null){
		pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		}
		if(data.contactNumber !="" && data.contactNumber != null){
		pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		}

		if(data.work_phone != "" && data.work_phone != null){
			pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		}
		if(data.address != "" && data.address != null && data.city != "" && data.city != null && data.province != "" && data.province != null && data.postalcode != "" && data.postalcode != null){
			pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		}
		if(data.partner_lastname != "" && data.partner_lastname != null){
		pdfFieldNames.getTextField('spouse_last_name').setText(data.partner_lastname);
		}
		if(data.partner_firstname !="" && data.partner_firstname != null){
		pdfFieldNames.getTextField('spouse_first_name').setText(data.partner_firstname);
		}

		if(data.Spouse_is != "" && data.Spouse_is != null){
			if(data.Spouse_is == 'Mr.'){
				pdfFieldNames.getRadioGroup("ACCOUNT HOLDER JOINT").select('Mr.sp')
			}
			if(data.Spouse_is == 'Mrs.'){
				pdfFieldNames.getRadioGroup("ACCOUNT HOLDER JOINT").select('Mrs.sp')
			}
			if(data.Spouse_is == 'Ms.'){
				pdfFieldNames.getRadioGroup("ACCOUNT HOLDER JOINT").select('Ms.sp')
			}
			if(data.Spouse_is == 'Miss'){
				pdfFieldNames.getRadioGroup("ACCOUNT HOLDER JOINT").select('MISS.sp')
			}
			if(data.Spouse_is == 'Dr.'){
				pdfFieldNames.getRadioGroup("ACCOUNT HOLDER JOINT").select('Dr.sp')
			}
		}
		if(data.partner_dob != "" && data.partner_dob != null){
		pdfFieldNames.getTextField('Spouse DOB').setText(data.partner_dob);
		}
		const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		if(data.total_investments != "" && data.total_investments != null){
		pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		}
		if(data.total_fixed_assets != "" && data.total_fixed_assets != null){
		pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		}
		if(estimate_total_networth != "" && estimate_total_networth != null){
		pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		}

		if(data.newclient != "" && data.newclient != null){
			if(data.newclient == '1'){
				pdfFieldNames.getRadioGroup('New client').select('button1');
			}
		}

		if(data.repaper != "" && data.repaper != null){
		if(data.repaper == '1'){
			pdfFieldNames.getRadioGroup('Repaper').select('button1');
		}
	}

		if(data.addserviceoraccount != "" && data.addserviceoraccount != null){
		if(data.addserviceoraccount == '1'){
			pdfFieldNames.getRadioGroup('Add service or account').select('button1');
		}
	}

	if(data.iachange != "" && data.iachange != null){
			if(data.iachange == '1'){
			pdfFieldNames.getRadioGroup('IA Change').select('button1');
		}	
	}

	// if(data.kycupdate != "" && data.kycupdate != null){
	// 	if(data.kycupdate == '1'){
	// 		pdfFieldNames.getCheckBox('KYC update').check();
	// 	}
	// }
	if(data.ncaflanguage != "" && data.ncaflanguage != null){
		if(data.ncaflanguage == 'English'){
			pdfFieldNames.getRadioGroup("Lang").select('EN')
		}
	
		if(data.ncaflanguage == 'French'){
			pdfFieldNames.getRadioGroup("Lang").select('FR')
		}
	}


	if(data.reporting_insider != "" && data.reporting_insider != null){
		if(data.reporting_insider == 'yes'){
			pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		}
		if(data.reporting_insider == 'no'){
			pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		}
	}

	if(data.reporting_insider_ifyes != "" && data.reporting_insider_ifyes != null){
		pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);
	}


	if(data.significant_shareholder != "" && data.significant_shareholder != null){
		if(data.significant_shareholder == 'yes'){
			pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		}
		if(data.significant_shareholder == 'no'){
			pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		}
	}

	if(data.significant_shareholder_ifyes != "" && data.significant_shareholder_ifyes != null){
		pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);
	}


	if(data.authority_over_the_account != "" && data.authority_over_the_account != null){
		if(data.authority_over_the_account == 'yes'){
			pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		}
		if(data.authority_over_the_account == 'no'){
			pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		}
	}

	if(data.authority_over_the_account_ifyes != "" && data.authority_over_the_account_ifyes != null){
		pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);
	}

	if(data.authority_over_the_account != "" && data.authority_over_the_account != null){
		if(data.authority_over_the_account == 'yes'){
			pdfFieldNames.getRadioGroup("section B authorize2").select('Choice1')
		}
		if(data.authority_over_the_account == 'no'){
			pdfFieldNames.getRadioGroup("section B authorize2").select('Choice2')
		}
	}

	if(data.authority_over_the_account_ifyes != "" && data.authority_over_the_account_ifyes != null){
		pdfFieldNames.getTextField('2A 1').setText(data.authority_over_the_account_ifyes);
	}

	if(data.financial_interest != "" && data.financial_interest != null){
		if(data.financial_interest == 'yes'){
			pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		}
		if(data.financial_interest == 'no'){
			pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		}
	}

	if(data.financial_interest_ifyes != "" && data.financial_interest_ifyes != null){
		pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);
	}


	if(data.guarantee_the_accounts != "" && data.guarantee_the_accounts != null){
		if(data.guarantee_the_accounts == 'yes'){
			pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		}
		if(data.guarantee_the_accounts == 'no'){
			pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		}
	}

	if(data.guarantee_the_accounts_ifyes != "" && data.guarantee_the_accounts_ifyes != null){
		pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);
	}

	if(data.member_of_your_family != "" && data.member_of_your_family != null){
		if(data.member_of_your_family == 'yes'){
			pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		}
		if(data.member_of_your_family == 'no'){
			pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		}
	}

	if(data.member_of_your_family_ifyes != "" && data.member_of_your_family_ifyes != null){
		pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);
	}


	if(data.advisor_have_direct_or_indirect_interestrate != "" && data.advisor_have_direct_or_indirect_interestrate != null){
		if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
			pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		}
		if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
			pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		}
	}

	if(data.advisor_have_direct_or_indirect_interestrate_ifyes != "" && data.advisor_have_direct_or_indirect_interestrate_ifyes != null){
		pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);
	}


	if(data.trade_or_intend_to_trade != "" && data.trade_or_intend_to_trade != null){
		if(data.trade_or_intend_to_trade == 'yes'){
			pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		}
		if(data.trade_or_intend_to_trade == 'no'){
			pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		}
	}

	if(data.trade_or_intend_to_trade_ifyes != "" && data.trade_or_intend_to_trade_ifyes != null){
		pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);
	}

	if(data.have_any_other_accounts_with_us != "" && data.have_any_other_accounts_with_us != null){
		if(data.have_any_other_accounts_with_us == 'yes'){
			pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		}
		if(data.have_any_other_accounts_with_us == 'no'){
			pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		}
	}

	if(data.have_any_other_accounts_with_us_ifyes != "" && data.have_any_other_accounts_with_us_ifyes != null){
		pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);
	}

	

	if(data.authority_over_another_iAPW != "" && data.authority_over_another_iAPW != null){
		if(data.authority_over_another_iAPW == 'yes'){
			pdfFieldNames.getRadioGroup("account_holder_authority").select('Yes')
		}
		if(data.authority_over_another_iAPW == 'no'){
			pdfFieldNames.getRadioGroup("account_holder_authority").select('No')
		}
	}

	if(data.authority_over_another_iAPW_ifyes != "" && data.authority_over_another_iAPW_ifyes != null){
		pdfFieldNames.getTextField('authority_account _number').setText(data.authority_over_another_iAPW_ifyes);
	}

	// if(data.foreign_politically_exposed_person != "" && data.foreign_politically_exposed_person != null){
	// 	if(data.foreign_politically_exposed_person == 'yes'){
	// 		pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
	// 	}
	// 	if(data.foreign_politically_exposed_person == 'no'){
	// 		pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
	// 	}
	// }

	if(data.domestic_politically_exposed_person != "" && data.domestic_politically_exposed_person != null){
		if(data.domestic_politically_exposed_person == 'yes'){
			pdfFieldNames.getRadioGroup("section B exposed").select('Yes')
		}
		if(data.domestic_politically_exposed_person == 'no'){
			pdfFieldNames.getRadioGroup("section B exposed").select('No')
		}
	}


	// if(data.head_of_international_organization != "" && data.head_of_international_organization != null){
	// 	if(data.head_of_international_organization == 'yes'){
	// 		pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
	// 	}
	// 	if(data.head_of_international_organization == 'no'){
	// 		pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
	// 	}
	// }

	if(data.if_yes != "" && data.if_yes != null){
		pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);
	}


	if(data.bestDescribesYou != "" && data.bestDescribesYou != null){
		if(data.bestDescribesYou == 'SOPHISTICATED'){
			pdfFieldNames.getRadioGroup("knowledge").select('sophisticated')
		}
		if(data.bestDescribesYou == 'GOOD'){
			pdfFieldNames.getRadioGroup("knowledge").select('good')
		}
		if(data.bestDescribesYou == 'LIMITED'){
			pdfFieldNames.getRadioGroup("knowledge").select('limited')
		}
		if(data.bestDescribesYou == 'LITTLE TO NONE'){
			pdfFieldNames.getRadioGroup("knowledge").select('poor/none')
		}
	}

	if(data.yearsExperience != "" && data.yearsExperience != null){
		if(data.yearsExperience == 'None'){
			pdfFieldNames.getRadioGroup("Yrs experience").select('none')
		}
		if(data.yearsExperience == '1to3Year'){
			pdfFieldNames.getRadioGroup("Yrs experience").select('1-3yrs')
		}
		if(data.yearsExperience == '3to7Year'){
			pdfFieldNames.getRadioGroup("Yrs experience").select('3-7yrs')
		}
		if(data.yearsExperience == 'MoreThan7Year'){
			pdfFieldNames.getRadioGroup("Yrs experience").select('+7yrs')
		}
	}




	if(data.moneyMarketInstruments != "" && data.moneyMarketInstruments != null){
		if(data.moneyMarketInstruments == '1'){
			pdfFieldNames.getCheckBox('cash 4').check();
		}
	}

	if(data.gics != "" && data.gics != null){
		if(data.gics == '1'){
			pdfFieldNames.getCheckBox('cash 4').check();
		}
	}

	if(data.bondsOrdebentures != "" && data.bondsOrdebentures != null){
		if(data.bondsOrdebentures == '1'){
			pdfFieldNames.getCheckBox('FI 1').check();
		}
	}

	if(data.commonshare != "" && data.commonshare != null){
		if(data.commonshare == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.nonconvertiblePreferredShares != "" && data.nonconvertiblePreferredShares != null){
		if(data.nonconvertiblePreferredShares == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.Warrents != "" && data.Warrents != null){
		if(data.Warrents == '1'){
			pdfFieldNames.getCheckBox('Alt 6').check();
		}
	}

	if(data.TrustUnits != "" && data.TrustUnits != null){
		if(data.TrustUnits == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.MutualFunds != "" && data.MutualFunds != null){
		if(data.MutualFunds == '1'){
			pdfFieldNames.getCheckBox('EQ 5').check();
		}
	}

	if(data.ConvertiblePreferredShares != "" && data.ConvertiblePreferredShares != null){
		if(data.ConvertiblePreferredShares == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.flowThroughShares != "" && data.flowThroughShares != null){
		if(data.flowThroughShares == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.ExchangeTradedFunds != "" && data.ExchangeTradedFunds != null){
		if(data.ExchangeTradedFunds == '1'){
			pdfFieldNames.getCheckBox('EQ 8').check();
		}
	}

	if(data.options != "" && data.options != null){
		if(data.options == '1'){
			pdfFieldNames.getCheckBox('Alt 6').check();
		}
	}

	if(data.privatePlacements != "" && data.privatePlacements != null){
		if(data.privatePlacements == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.newIssuesIPOs != "" && data.newIssuesIPOs != null){
		if(data.newIssuesIPOs == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.foreignExchanges != "" && data.foreignExchanges != null){
		if(data.foreignExchanges == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.structuredProductsHedgeFunds != "" && data.structuredProductsHedgeFunds != null){
		if(data.structuredProductsHedgeFunds == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.LeveragedETFsorInverseETFs != "" && data.LeveragedETFsorInverseETFs != null){
		if(data.LeveragedETFsorInverseETFs == '1'){
			pdfFieldNames.getCheckBox('Alt 4').check();
		}
	}



	if(data.Beneficial_Ownership != "" && data.Beneficial_Ownership != null){
		if(data.Beneficial_Ownership == 'I_DO_NOT_OBJECT'){
			pdfFieldNames.getRadioGroup("409 4  54").select('Choice1')
		}

		if(data.Beneficial_Ownership == 'I_OBJECT'){
			pdfFieldNames.getRadioGroup("409 4  54").select('Choice2')
		}
	}



	if(data.Security_Holder_Materials != "" && data.Security_Holder_Materials != null){
		if(data.Security_Holder_Materials == 'I_WANT'){
			pdfFieldNames.getRadioGroup("409 4  54 2").select('Choice1')
		}

		if(data.Security_Holder_Materials == 'I_DECLINE'){
			pdfFieldNames.getRadioGroup("409 4  54 2").select('Choice2')
		}
		if(data.Security_Holder_Materials == 'I_WANT_to_receive_ONLY'){
			pdfFieldNames.getRadioGroup("409 4  54 2").select('Choice3')
		}
	}


	if(data.iAPW_Affilitates != "" && data.iAPW_Affilitates != null){
		if(data.iAPW_Affilitates == 'yes'){
			pdfFieldNames.getRadioGroup("sharing").select('Choice1')
		}
		if(data.iAPW_Affilitates == 'no'){
			pdfFieldNames.getRadioGroup("sharing").select('Choice2')
		}
	}

		// if(data.Disclosure_Regarding_Sharing == 'not_related'){
		// 	pdfFieldNames.getRadioGroup("Do_Share _Offices").select('Choice1')
		// }
		// if(data.Disclosure_Regarding_Sharing == 'related'){
		// 	pdfFieldNames.getRadioGroup("Do_Share _Offices").select('Choice2')
		// }

	if(data.Disclosure_Regarding_Sharing != "" && data.Disclosure_Regarding_Sharing != null){
		if(data.Disclosure_Regarding_Sharing == 'not_related'){
			pdfFieldNames.getRadioGroup('Do_Share _Offices').select('button1');
		}
		if(data.Disclosure_Regarding_Sharing == 'related'){
			pdfFieldNames.getRadioGroup('May_Share_Offices').select('button1');
		}
	}

	if(data.Verification_of_Identity != "" && data.Verification_of_Identity != null){
		if(data.Verification_of_Identity == 'inperson_verification'){
			pdfFieldNames.getCheckBox('Verified_In_Person').check();
		}
		if(data.Verification_of_Identity == 'previousid_verification'){
			pdfFieldNames.getCheckBox('Verified_Previous').check();
		}
		if(data.Verification_of_Identity == 'credit_file'){
			pdfFieldNames.getCheckBox('Verified_Credit').check();
		}
		if(data.Verification_of_Identity == 'dualprocess_verification'){
			pdfFieldNames.getCheckBox('Verified_Dual').check();
		}
		if(data.Verification_of_Identity == 'agent_verification'){
			pdfFieldNames.getCheckBox('Verified_Agent').check();
		}
	}

	if(data.Known_Your_Client != "" && data.Known_Your_Client != null){
		pdfFieldNames.getTextField('409 61A').setText(data.Known_Your_Client);
	}

	if(data.face_to_face != "" && data.face_to_face != null){
		if(data.face_to_face == 'yes'){
			pdfFieldNames.getRadioGroup("409 6 2").select('Choice1')
		}
		if(data.face_to_face == 'no'){
			pdfFieldNames.getRadioGroup("409 6 2").select('Choice2')
		}
	}

	if(data.were_you_introduced != "" && data.were_you_introduced != null){
		if(data.were_you_introduced == 'Publicly'){
			pdfFieldNames.getRadioGroup("409 6 3").select('Choice3')
		}
		if(data.were_you_introduced == 'Telephone Call'){
			pdfFieldNames.getRadioGroup("409 6 3").select('Choice1')
		}
		if(data.were_you_introduced == 'Personal Contact'){
			pdfFieldNames.getRadioGroup("409 6 3").select('Choice2')
		}
		if(data.were_you_introduced == 'Office'){
			pdfFieldNames.getRadioGroup("409 6 3").select('Choice4')
		}
	}


	if(data.IA_registered != "" && data.IA_registered != null){
		if(data.IA_registered == 'yes'){
			pdfFieldNames.getRadioGroup("409 6 4").select('Choice1')
		}
		if(data.IA_registered == 'no'){
			pdfFieldNames.getRadioGroup("409 6 4").select('Choice2')
		}
	}

	if(data.Referral_Account != "" && data.Referral_Account != null){
		pdfFieldNames.getTextField('409 6 ref').setText(data.Referral_Account);
	}

	if(data.Initial_Proposed != "" && data.Initial_Proposed != null){
		if(data.Initial_Proposed == 'Deposit_of_Securities'){
			pdfFieldNames.getRadioGroup("409 6 5").select('Choice1')
		}
		if(data.Initial_Proposed == 'Deposit_of_Funds'){
			pdfFieldNames.getRadioGroup("409 6 5").select('Choice2')
		}

		// if(data.Initial_Proposed == 'Buy_Order'){
		// 	pdfFieldNames.getRadioGroup("409 6 5").select('Choice3')
		// }
		// if(data.Initial_Proposed == 'Sell_Order'){
		// 	pdfFieldNames.getRadioGroup("409 6 5").select('Choice4')
		// }
		if(data.Initial_Proposed == 'Transfer_of_Account'){
			pdfFieldNames.getRadioGroup("409 6 5").select('Choice3')
		}
	}

	// if(data.initial_orders != "" && data.initial_orders != null){
	// 	if(data.initial_orders == 'Solicited'){
	// 		pdfFieldNames.getRadioGroup("409 6 6").select('Choice1')
	// 	}
	// 	if(data.initial_orders === 'Unsolicite'){
	// 		pdfFieldNames.getRadioGroup("409 6 6").select('Choice2')
	// 	}
	// }


	if(data.inpersoneVerification != "" && data.inpersoneVerification != null){
		if(data.inpersoneVerification == 'DriversLicence'){
			pdfFieldNames.getRadioGroup("ID").select('Choice1')
		}
		if(data.inpersoneVerification === 'CanadianPassport'){
			pdfFieldNames.getRadioGroup("ID").select('Choice2')
		}
		if(data.inpersoneVerification == 'HealthInsuranceCard'){
			pdfFieldNames.getRadioGroup("ID").select('Choice3')
		}
		if(data.inpersoneVerification === 'other'){
			pdfFieldNames.getRadioGroup("ID").select('Choice4')
		}
	}
		
	if(data.other != "" && data.other != null){
			pdfFieldNames.getTextField('D Other please specify_2').setText(data.other);
		}

	if(data.document_number != "" && data.document_number != null){
		pdfFieldNames.getTextField('NUMBER').setText(data.document_number);
	}

	if(data.expiry_date != "" && data.expiry_date != null){
		pdfFieldNames.getTextField('year 13').setText(data.expiry_date);
	}

	if(data.issuing_jurisdiction != "" && data.issuing_jurisdiction != null){
		pdfFieldNames.getTextField('PLACE OF ISSUE').setText(data.issuing_jurisdiction);
	}

	if(data.file_no != "" && data.file_no != null){
		pdfFieldNames.getTextField('Credit_File').setText(data.file_no);
	}

	if(data.Canadian_Credit_Bureau != "" && data.Canadian_Credit_Bureau != null){
		pdfFieldNames.getTextField('Credit_Credit_Bureau').setText(data.Canadian_Credit_Bureau);
	}

	if(data.pass_fail != "" && data.pass_fail != null){
		pdfFieldNames.getTextField('Credit_Result').setText(data.pass_fail);
	}

	if(data.doc_name_type != "" && data.doc_name_type != null){
		pdfFieldNames.getTextField('Dual_Document_Name_1').setText(data.doc_name_type);
	}

	if(data.reference_number != "" && data.reference_number != null){
		pdfFieldNames.getTextField('Dual_Ref_Number _1').setText(data.reference_number);
	}

	if(data.second_doc_name_type != "" && data.second_doc_name_type != null){
		pdfFieldNames.getTextField('Dual_Document_Name_2').setText(data.second_doc_name_type);
	}

	if(data.second_reference_number != "" && data.second_reference_number != null){
		pdfFieldNames.getTextField('Dual_Ref_ Number _2').setText(data.second_reference_number);
	}
		

	if(data.name_of_bankAccount != "" && data.name_of_bankAccount != null){
		pdfFieldNames.getTextField('Names on bank account_2').setText(data.name_of_bankAccount);
	}

	if(data.institution_number != "" && data.institution_number != null){
		pdfFieldNames.getTextField('Institution_2').setText(data.institution_number);
	}

	if(data.transit_number != "" && data.transit_number != null){
		pdfFieldNames.getTextField('Transit409').setText(data.transit_number);
	}

	if(data.account_number != "" && data.account_number != null){
		pdfFieldNames.getTextField('Acc309').setText(data.account_number);
	}

		let ts = Date.now();
		let date_time = new Date(ts);
		let date = date_time.getDate();
		let month = date_time.getMonth() + 1;
		let year = date_time.getFullYear();
		pdfFieldNames.getTextField('bank_acct_holder_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('account_holder_mrgn_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('Credit_Report_Date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('Identifier_Date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('Dual_Verified_Date _1').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('Dual_Verified_Date _2').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('ia_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('ia2_signature_date 2').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('ia3_signature_date 2').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('ia4_signature_date 2').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('branch_manager_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('ia_signature_date').setText(year+"/"+month+"/"+date);



	if(data.employmentstatus != "" && data.employmentstatus != null){
		if(data.employmentstatus === 'Employed'){
			pdfFieldNames.getRadioGroup("Employ stat").select('employed')
		}
		if(data.employmentstatus === 'Self-employed'){
			pdfFieldNames.getRadioGroup("Employ stat").select('self-employed')
		}
		if(data.employmentstatus === 'Not Employed'){
			pdfFieldNames.getRadioGroup("Employ stat").select('not employed')
		}
		if(data.employmentstatus === 'Retired'){
			pdfFieldNames.getRadioGroup("Employ stat").select('retired')
		}
		if(data.employmentstatus === 'Student'){
			pdfFieldNames.getRadioGroup("Employ stat").select('student')
		}
		if(data.employmentstatus === 'Other'){
			pdfFieldNames.getRadioGroup("Employ stat").select('other')
		}
	}

	if(data.firstname != "" && data.firstname != null && data.lastname != "" && data.lastname != null){
		pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
	}

	if(data.type_of_business != "" && data.type_of_business != null){
		pdfFieldNames.getTextField('Type of Business').setText(data.type_of_business);
	}

		if(data.address != "" && data.address != null && data.city != "" && data.city != null && data.province != "" && data.province != null && data.postalcode != "" && data.postalcode != null){
		pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
	}

	if(data.job_title != "" && data.job_title != null){
		pdfFieldNames.getTextField('Occupation').setText(data.job_title);
	}

	if(data.years_with_employer != "" && data.years_with_employer != null){
		pdfFieldNames.getTextField('Years with employer').setText(data.years_with_employer);
	}

	if(data.current_number_of_dependent != "" && data.current_number_of_dependent != null){
		pdfFieldNames.getTextField('Number of Dependents').setText(data.current_number_of_dependent);
	}

	if(data.income_from_all_sources != "" && data.income_from_all_sources != null){
		pdfFieldNames.getTextField('AAIS').setText(data.income_from_all_sources);
	}





	if(data.Spouse_employmentstatus != "" && data.Spouse_employmentstatus != null){
		if(data.Spouse_employmentstatus === 'Employed'){
			pdfFieldNames.getRadioGroup("Spouse employ status").select('Choice1')
		}
		if(data.Spouse_employmentstatus === 'Self-employed'){
			pdfFieldNames.getRadioGroup("Spouse employ status").select('Choice2')
		}
		if(data.Spouse_employmentstatus === 'Not Employed'){
			pdfFieldNames.getRadioGroup("Spouse employ status").select('Choice3')
		}
		if(data.Spouse_employmentstatus === 'Retired'){
			pdfFieldNames.getRadioGroup("Spouse employ status").select('Choice4')
		}
		if(data.Spouse_employmentstatus === 'Student'){
			pdfFieldNames.getRadioGroup("Spouse employ status").select('Choice5')
		}
		if(data.Spouse_employmentstatus === 'Other'){
			pdfFieldNames.getRadioGroup("Spouse employ status").select('Choice6')
		}
	}

	if(data.firstname != "" && data.firstname != null && data.lastname != "" && data.lastname != null){
		pdfFieldNames.getTextField('Spouse employ').setText(data.firstname+" "+data.lastname);
	}

	if(data.Spouse_type_of_business != "" && data.Spouse_type_of_business != null){
		pdfFieldNames.getTextField('Spouse buss').setText(data.Spouse_type_of_business);
	}

	if(data.Spouse_employerAddress != "" && data.Spouse_employerAddress != null){
		pdfFieldNames.getTextField('Spouse buss address').setText(data.Spouse_employerAddress);
	}

	if(data.Spouse_job_title != "" && data.Spouse_job_title != null){
		pdfFieldNames.getTextField('Spouse Occupation').setText(data.Spouse_job_title);
	}

	if(data.Spouse_years_with_employer != "" && data.Spouse_years_with_employer != null){
		pdfFieldNames.getTextField('Spouse Years with employer').setText(data.Spouse_years_with_employer);
	}

	if(data.Spouse_income_from_all_sources != "" && data.Spouse_income_from_all_sources != null){
		pdfFieldNames.getTextField('Spouse ann inc').setText(data.Spouse_income_from_all_sources);
	}

	if(data.Spouse_income_from_all_sources != "" && data.Spouse_income_from_all_sources != null){
		pdfFieldNames.getTextField('Spouse ann inc').setText(data.Spouse_income_from_all_sources);
	}



	if(data.Purpose_of_Account != "" && data.Purpose_of_Account != null){
			pdfFieldNames.getTextField('Purp1').setText(data.Purpose_of_Account);
		}

	if(data.Purpose_of_Account_other != "" && data.Purpose_of_Account_other != null){
			pdfFieldNames.getTextField('Purp1').setText(data.Purpose_of_Account_other);
		}


	if(data.time_horizon != "" && data.time_horizon != null){
		if(data.time_horizon == '<3'){
			pdfFieldNames.getCheckBox('TH1_3y').check();
		}
		if(data.time_horizon == '3-7'){
			pdfFieldNames.getCheckBox('TH1_37y').check();
		}
		if(data.time_horizon == '>7'){
			pdfFieldNames.getCheckBox('TH1_7y').check();
		}
	}

	// if(data.time_horizon != "" && data.time_horizon != null){
	// 		pdfFieldNames.getTextField('TH1').setText(data.time_horizon);
	// 	}

	if(data.Cash_Equiv != "" && data.Cash_Equiv != null){
			pdfFieldNames.getTextField('CE1').setText(data.Cash_Equiv);
		}

	if(data.income_investment_objectives != "" && data.income_investment_objectives != null){
			pdfFieldNames.getTextField('Inc1').setText(data.income_investment_objectives);
		}

	if(data.Growth_investment_objectives != "" && data.Growth_investment_objectives != null){
			pdfFieldNames.getTextField('Gr1').setText(data.Growth_investment_objectives);
		}

	if(data.Speculation_investment_objectives != "" && data.Speculation_investment_objectives != null){
			pdfFieldNames.getTextField('Spec1').setText(data.Speculation_investment_objectives);
		}

	if(data.low_risk_tolerance != "" && data.low_risk_tolerance != null){
			pdfFieldNames.getCheckBox('low1').check();
		}

	if(data.med_risk_tolerance != "" && data.med_risk_tolerance != null){
			pdfFieldNames.getCheckBox('med1').check();
		}

	if(data.high_risk_tolerance != "" && data.high_risk_tolerance != null){
			pdfFieldNames.getCheckBox('high1').check();
		}

	if(data.low_risk_capacity != "" && data.low_risk_capacity != null){
			pdfFieldNames.getCheckBox('Risk_Capacity_Low _1').check();
		}

	if(data.med_risk_capacity != "" && data.med_risk_capacity != null){
			pdfFieldNames.getCheckBox('Risk_Capacity_Medium_1').check();
		}

	if(data.high_risk_capacity != "" && data.high_risk_capacity != null){
			pdfFieldNames.getCheckBox('Risk_Capacity_High_1').check();
		}

	// if(data.fee_stuctured != "" && data.fee_stuctured != null){
	// 		if(data.fee_stuctured === "")
	// 		pdfFieldNames.getDropdown('feestr1').select(data.fee_stuctured);
	// 	}

	// if(data.addons != "" && data.addons != null){
	// 		pdfFieldNames.getTextField('Add1').setText(data.addons);
	// 	}


	if(data.source_of_funds != "" && data.source_of_funds != null){
		// if(data.source_of_funds_other === ""){
			pdfFieldNames.getTextField('source1').setText(data.source_of_funds);
		}

	if(data.source_of_funds_other != "" && data.source_of_funds_other != null){
			pdfFieldNames.getTextField('source1').setText(data.source_of_funds_other);
		}


	if(data.advisor_code != "" && data.advisor_code != null){
			pdfFieldNames.getTextField('advcode1').setText(data.advisor_code);
		}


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


router.post("/makepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from invite_advisor where client_email=? and advisor_email=?";
	connection.query(query,[user.email,user.advisor_email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].client_email !=user.email || results[0].advisor_email != user.advisor_email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].client_email === user.email || results[0].advisor_email === user.advisor_email){


				const data = {
					id: results[0].client_id,
					advisorfirstname: results[0].advisor_fname,
					advisorlastname: results[0].advisor_lname,
					firstname: results[0].client_fname,
					lastname: results[0].client_lname,
					contactNumber: results[0].client_contactNumber,
					dob: results[0].client_dob,
					email: results[0].client_email,
					marital_status: results[0].client_marital_status,
					address: results[0].client_address,
					postalcode: results[0].client_postalcode,
					city: results[0].client_city,
					province: results[0].client_province,
					email: results[0].client_email,
					// total_income: results[0].client_total_income,
					// total_investments: results[0].client_total_investments,
					// total_debt: results[0].client_total_debt,
					// total_expenses: results[0].client_total_expenses,
					Spouse_is: results[0].client_spouse_is,
					partner_firstname: results[0].client_partner_fname,
					partner_lastname: results[0].client_partner_lname,
					partner_dob: results[0].client_partner_dob,
					childone_name: results[0].client_childone_name,
					childone_dob: results[0].client_childone_dob,
					childtwo_name: results[0].client_childtwo_name,
					childtwo_dob: results[0].client_childtwo_dob,
					childthree_name: results[0].client_childthree_name,
					childthree_dob: results[0].client_childthree_dob,
					childfourth_name: results[0].client_childfourth_name,
					childfourth_dob: results[0].client_childfourth_dob,
					childfifth_name: results[0].client_childfifth_name,
					childfifth_dob: results[0].client_childfifth_dob,
					childsixth_name: results[0].client_childsixth_name,
					childsixth_dob: results[0].client_childsixth_dob,
					childseventh_name: results[0].client_childseventh_name,
					childseventh_dob: results[0].client_childseventh_dob,
					work_phone: results[0].client_work_phone,
					// secondary_email: results[0].secondary_email,
					// profile_img: results[0].profile_img,
					total_fixed_assets: results[0].client_total_fixed_assets,
					total_investments: results[0].client_total_investments,
					reporting_insider: results[0].client_reporting_insider,
					reporting_insider_ifyes: results[0].client_reporting_insider_ifyes,
					significant_shareholder: results[0].client_significant_shareholder,
					significant_shareholder_ifyes: results[0].client_significant_shareholder_ifyes,
					authority_over_the_account: results[0].client_authority_over_the_account,
					authority_over_the_account_ifyes: results[0].client_authority_over_the_account_ifyes,
					financial_interest: results[0].client_financial_interest,
					financial_interest_ifyes: results[0].client_financial_interest_ifyes,
					guarantee_the_accounts: results[0].client_guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].client_guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].client_member_of_your_family,
					member_of_your_family_ifyes: results[0].client_member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].client_advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].client_advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].client_trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].client_trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].client_have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].client_have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].client_foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].client_domestic_politically_exposed_person,
					head_of_international_organization: results[0].client_head_of_international_organization,
					if_yes: results[0].client_if_yes,
					newclient: results[0].client_newclient,
					repaper: results[0].client_repaper,
					addserviceoraccount: results[0].client_addserviceoraccount,
					iachange: results[0].client_iachange,
					kycupdate: results[0].client_kycupdate,
					ncaflanguage: results[0].client_ncaflanguage,
			    	clientId:results[0].client_clientId,
				    bestDescribesYou:results[0].client_bestDescribesYou,
				    yearsExperience:results[0].client_yearsExperience,
				    moneyMarketInstruments:results[0].client_moneyMarketInstruments,
				    gics:results[0].client_gics,
				    bondsOrdebentures:results[0].client_bondsOrdebentures,
				    commonshare:results[0].client_commonshare,
				    nonconvertiblePreferredShares:results[0].client_nonconvertiblePreferredShares,
				    Warrents:results[0].client_Warrents,
				    TrustUnits:results[0].client_TrustUnits,
				    MutualFunds:results[0].client_MutualFunds,
				    ConvertiblePreferredShares:results[0].client_ConvertiblePreferredShares,
				    flowThroughShares:results[0].client_flowThroughShares,
				    ExchangeTradedFunds:results[0].client_ExchangeTradedFunds,
				    options:results[0].client_options,
				    privatePlacements:results[0].client_privatePlacements,
				    newIssuesIPOs:results[0].client_newIssuesIPOs,
				    foreignExchanges:results[0].client_foreignExchanges,
				    structuredProductsHedgeFunds:results[0].client_structuredProductsHedgeFunds,
				    LeveragedETFsorInverseETFs:results[0].client_LeveragedETFsorInverseETFs,
				    					Beneficial_Ownership: results[0].client_Beneficial_Ownership,
					Security_Holder_Materials: results[0].client_Security_Holder_Materials,
					iAPW_Affilitates: results[0].client_iAPW_Affilitates,
					Disclosure_Regarding_Sharing: results[0].client_Disclosure_Regarding_Sharing,
					Verification_of_Identity: results[0].client_Verification_of_Identity,
					Known_Your_Client: results[0].client_Known_Your_Client,
					face_to_face: results[0].client_face_to_face,
					were_you_introduced: results[0].client_were_you_introduced,
					IA_registered: results[0].client_IA_registered,
					Referral_Account: results[0].client_Referral_Account,
					Initial_Proposed: results[0].client_Initial_Proposed,
					initial_orders: results[0].client_initial_orders,
					inpersoneVerification: results[0].client_inpersoneVerification,
					other: results[0].client_other,
					document_number: results[0].client_document_number,
					expiry_date: results[0].client_expiry_date,
					issuing_jurisdiction: results[0].client_issuing_jurisdiction,
					file_no: results[0].client_file_no,
					Canadian_Credit_Bureau: results[0].client_Canadian_Credit_Bureau,
					pass_fail: results[0].client_pass_fail,
					doc_name_type: results[0].client_doc_name_type,
					reference_number: results[0].client_reference_number,
					second_doc_name_type: results[0].client_second_doc_name_type,
					second_reference_number: results[0].client_second_reference_number,
					name_of_bankAccount: results[0].client_name_of_bankAccount,
					institution_number: results[0].client_institution_number,
					transit_number: results[0].client_transit_number,
					account_number: results[0].client_account_number,
					employmentstatus: results[0].client_employmentstatus,
					type_of_business: results[0].client_type_of_business,
					job_title: results[0].client_job_title,
					years_with_employer: results[0].client_years_with_employer,
					current_number_of_dependent: results[0].client_current_number_of_dependent,
					income_from_all_sources: results[0].client_income_from_all_sources,
					Spouse_employmentstatus: results[0].client_Spouse_employmentstatus,
					Spouse_type_of_business: results[0].client_Spouse_type_of_business,
					Spouse_employerAddress: results[0].client_Spouse_employerAddress,
					Spouse_job_title: results[0].client_Spouse_job_title,
					Spouse_years_with_employer: results[0].client_Spouse_years_with_employer,
					Spouse_income_from_all_sources: results[0].client_Spouse_income_from_all_sources,



					Purpose_of_Account: results[0].client_Purpose_of_Account,
					Purpose_of_Account_other: results[0].client_Purpose_of_Account_other,
					time_horizon: results[0].client_time_horizon,
					Cash_Equiv: results[0].client_Cash_Equiv,
					income_investment_objectives: results[0].client_income_investment_objectives,
					Growth_investment_objectives: results[0].client_Growth_investment_objectives,
					Speculation_investment_objectives: results[0].client_Speculation_investment_objectives,
					low_risk_tolerance: results[0].client_low_risk_tolerance,
					med_risk_tolerance: results[0].client_med_risk_tolerance,
					high_risk_tolerance: results[0].client_high_risk_tolerance,
					low_risk_capacity: results[0].client_low_risk_capacity,
					med_risk_capacity: results[0].client_med_risk_capacity,
					high_risk_capacity: results[0].client_high_risk_capacity,
					fee_stuctured: results[0].client_fee_stuctured,
					addons: results[0].client_addons,
					source_of_funds: results[0].client_source_of_funds,
					source_of_funds_other: results[0].client_source_of_funds_other,
					advisor_code: results[0].client_advisor_code,
					authority_over_another_iAPW: results[0].authority_over_another_iAPW,
					authority_over_another_iAPW_ifyes: results[0].authority_over_another_iAPW_ifyes,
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

				createPDF('PlanStreamer_Input.pdf','PlanStreamer_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});




async function electronicsfundscreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('account_holder_last_name').setText(data.lastname);
		pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);

		let ts = Date.now();
		let date_time = new Date(ts);
		let date = date_time.getDate();
		let month = date_time.getMonth() + 1;
		let year = date_time.getFullYear();
		pdfFieldNames.getTextField('Text445ab').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('Text445a').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('co_account_holder_signature_date').setText(year+"/"+month+"/"+date);
		// pdfFieldNames.getTextField('Text_1').setText(year+"/"+month+"/"+date);
		// pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		// pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		// pdfFieldNames.getTextField('Ville').setText(data.city);
		// pdfFieldNames.getTextField('Prov').setText(data.province);
		// pdfFieldNames.getTextField('Pays').setText('Canada');
		// pdfFieldNames.getTextField('E-mail').setText(data.email);
		// if(data.marital_status == 'Single'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('single');
		// }
		// if(data.marital_status == 'Married'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('married');
		// }
		// pdfFieldNames.getTextField('Courriel').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('city').setText(data.city);
		// pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		// pdfFieldNames.getTextField('Country').setText('Canada');
		// pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		// pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		// pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		// pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		// pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		// pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('spouse_last_name').setText(data.partner_name);
		// pdfFieldNames.getTextField('Spouse DOB').setText(data.partner_dob);
		// const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		// pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		// pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		// pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		// if(data.reporting_insider == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		// }
		// if(data.reporting_insider == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		// if(data.significant_shareholder == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		// }
		// if(data.significant_shareholder == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		// if(data.authority_over_the_account == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		// }
		// if(data.authority_over_the_account == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		// }
		// pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		// if(data.financial_interest == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		// }
		// if(data.financial_interest == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		// if(data.guarantee_the_accounts == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		// }
		// if(data.guarantee_the_accounts == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		// if(data.member_of_your_family == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		// }
		// if(data.member_of_your_family == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		// if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		// }
		// if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		// if(data.trade_or_intend_to_trade == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		// }
		// if(data.trade_or_intend_to_trade == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		// if(data.have_any_other_accounts_with_us == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		// }
		// if(data.have_any_other_accounts_with_us == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		// if(data.foreign_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		// }
		// if(data.foreign_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		// }

		// if(data.domestic_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		// }
		// if(data.domestic_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		// }

		// if(data.head_of_international_organization == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		// }
		// if(data.head_of_international_organization == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/electronicsfundsmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				electronicsfundscreatePDF('../nxtbcndd/pdfs/Electronic_Funds_Transfer.pdf','../nxtbcndd/pdfs/Electronic_Funds_Transfer_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});





async function optionsApplicationcreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('account_holder_last _name').setText(data.lastname);
		pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);

		let ts = Date.now();
		let date_time = new Date(ts);
		let date = date_time.getDate();
		let month = date_time.getMonth() + 1;
		let year = date_time.getFullYear();
		pdfFieldNames.getTextField('account_holder_options_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('co_account_holder_options_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('ia_options_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('ia2_options_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('bm_options_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('options_supervisor_signature_date').setText(year+"/"+month+"/"+date);
		// pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		// pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		// pdfFieldNames.getTextField('Ville').setText(data.city);
		// pdfFieldNames.getTextField('Prov').setText(data.province);
		// pdfFieldNames.getTextField('Pays').setText('Canada');
		// pdfFieldNames.getTextField('E-mail').setText(data.email);
		// if(data.marital_status == 'Single'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('single');
		// }
		// if(data.marital_status == 'Married'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('married');
		// }
		// pdfFieldNames.getTextField('Courriel').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('city').setText(data.city);
		// pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		// pdfFieldNames.getTextField('Country').setText('Canada');
		// pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		// pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		// pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		// pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		// pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		// pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('spouse_last_name').setText(data.partner_name);
		// pdfFieldNames.getTextField('Spouse DOB').setText(data.partner_dob);
		// const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		// pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		// pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		// pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		// if(data.reporting_insider == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		// }
		// if(data.reporting_insider == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		// if(data.significant_shareholder == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		// }
		// if(data.significant_shareholder == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		// if(data.authority_over_the_account == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		// }
		// if(data.authority_over_the_account == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		// }
		// pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		// if(data.financial_interest == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		// }
		// if(data.financial_interest == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		// if(data.guarantee_the_accounts == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		// }
		// if(data.guarantee_the_accounts == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		// if(data.member_of_your_family == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		// }
		// if(data.member_of_your_family == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		// if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		// }
		// if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		// if(data.trade_or_intend_to_trade == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		// }
		// if(data.trade_or_intend_to_trade == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		// if(data.have_any_other_accounts_with_us == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		// }
		// if(data.have_any_other_accounts_with_us == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		// if(data.foreign_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		// }
		// if(data.foreign_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		// }

		// if(data.domestic_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		// }
		// if(data.domestic_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		// }

		// if(data.head_of_international_organization == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		// }
		// if(data.head_of_international_organization == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}



router.post("/optionsApplicationmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				optionsApplicationcreatePDF('../nxtbcndd/pdfs/Options_Application_Form/Options_Application_Form_EN.pdf','../nxtbcndd/pdfs/Options_Application_Form/Options_Application_Form_EN_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});







async function tradingAuthorizationcreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('account_holder_full_name').setText(data.lastname);
		pdfFieldNames.getTextField('co_account_holder_full_name').setText(data.firstname);
		// pdfFieldNames.getTextField('Adresse').setText(data.address);
		// pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		// pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		// pdfFieldNames.getTextField('Ville').setText(data.city);
		// pdfFieldNames.getTextField('Prov').setText(data.province);
		// pdfFieldNames.getTextField('Pays').setText('Canada');
		// pdfFieldNames.getTextField('E-mail').setText(data.email);
		// if(data.marital_status == 'Single'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('single');
		// }
		// if(data.marital_status == 'Married'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('married');
		// }
		pdfFieldNames.getTextField('Address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('city').setText(data.city);
		// pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		// pdfFieldNames.getTextField('Country').setText('Canada');
		// pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		// pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		// pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		// pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		// pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		pdfFieldNames.getTextField('authorized_agent_full_name2').setText(data.partner_name);
		pdfFieldNames.getTextField('authorized_agent_full_name').setText(data.partner_name);
		pdfFieldNames.getTextField('Account no2').setText("Spouse");
		let ts = Date.now();
		let date_time = new Date(ts);
		let date = date_time.getDate();
		let month = date_time.getMonth() + 1;
		let year = date_time.getFullYear();
		pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('co_account_holder_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('authorized_agent_signature_date').setText(year+"/"+month+"/"+date);
		// const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		// pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		// pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		// pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		// if(data.reporting_insider == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		// }
		// if(data.reporting_insider == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		// if(data.significant_shareholder == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		// }
		// if(data.significant_shareholder == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		// if(data.authority_over_the_account == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		// }
		// if(data.authority_over_the_account == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		// }
		// pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		// if(data.financial_interest == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		// }
		// if(data.financial_interest == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		// if(data.guarantee_the_accounts == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		// }
		// if(data.guarantee_the_accounts == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		// if(data.member_of_your_family == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		// }
		// if(data.member_of_your_family == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		// if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		// }
		// if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		// if(data.trade_or_intend_to_trade == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		// }
		// if(data.trade_or_intend_to_trade == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		// if(data.have_any_other_accounts_with_us == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		// }
		// if(data.have_any_other_accounts_with_us == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		// if(data.foreign_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		// }
		// if(data.foreign_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		// }

		// if(data.domestic_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		// }
		// if(data.domestic_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		// }

		// if(data.head_of_international_organization == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		// }
		// if(data.head_of_international_organization == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/tradingAuthorizationmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				tradingAuthorizationcreatePDF('../nxtbcndd/pdfs/Trading_Authorization/Trading_Authorization_EN.pdf','../nxtbcndd/pdfs/Trading_Authorization/Trading_Authorization_EN_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});







async function lockedIncreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('account_holder_last_name').setText(data.lastname);
		pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		// pdfFieldNames.getTextField('Adresse').setText(data.address);
		// pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		// pdfFieldNames.getTextField('Ville').setText(data.city);
		pdfFieldNames.getTextField('Prov').setText(data.province);
		pdfFieldNames.getTextField('Pays').setText('Canada');
		// pdfFieldNames.getTextField('E-mail').setText(data.email);
		// if(data.marital_status == 'Single'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('single');
		// }
		// if(data.marital_status == 'Married'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('married');
		// }
		let ts = Date.now();
		let date_time = new Date(ts);
		let date = date_time.getDate();
		let month = date_time.getMonth() + 1;
		let year = date_time.getFullYear();
		pdfFieldNames.getTextField('spouse_waiver_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('Adresse').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		pdfFieldNames.getTextField('Ville').setText(data.city);
		// pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		// pdfFieldNames.getTextField('Country').setText('Canada');
		pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		// pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		// pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		// pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		// pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		// pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		pdfFieldNames.getTextField('spouse_usingage_last_name').setText(data.partner_name);
		pdfFieldNames.getTextField('Spouse usingage DOB').setText(data.partner_dob);
		// const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		// pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		// pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		// pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		// if(data.reporting_insider == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		// }
		// if(data.reporting_insider == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		// if(data.significant_shareholder == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		// }
		// if(data.significant_shareholder == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		// if(data.authority_over_the_account == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		// }
		// if(data.authority_over_the_account == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		// }
		// pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		// if(data.financial_interest == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		// }
		// if(data.financial_interest == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		// if(data.guarantee_the_accounts == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		// }
		// if(data.guarantee_the_accounts == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		// if(data.member_of_your_family == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		// }
		// if(data.member_of_your_family == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		// if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		// }
		// if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		// if(data.trade_or_intend_to_trade == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		// }
		// if(data.trade_or_intend_to_trade == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		// if(data.have_any_other_accounts_with_us == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		// }
		// if(data.have_any_other_accounts_with_us == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		// if(data.foreign_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		// }
		// if(data.foreign_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		// }

		// if(data.domestic_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		// }
		// if(data.domestic_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		// }

		// if(data.head_of_international_organization == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		// }
		// if(data.head_of_international_organization == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/lockedinmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				lockedIncreatePDF('../nxtbcndd/pdfs/Registered_Plan_Application_For_Locked-In_Plans/Registered_Plan_Application_For_Locked-In_Plans_EN_Mar22.pdf','../nxtbcndd/pdfs/Registered_Plan_Application_For_Locked-In_Plans/Registered_Plan_Application_For_LockedIn_Plans_EN_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});





async function RIFPlanscreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('account_holder_last_name').setText(data.lastname);
		pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		// pdfFieldNames.getTextField('Adresse').setText(data.address);
		pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		pdfFieldNames.getTextField('Ville').setText(data.city);
		pdfFieldNames.getTextField('Prov').setText(data.province);
		pdfFieldNames.getTextField('Pays').setText('Canada');
		// pdfFieldNames.getTextField('E-mail').setText(data.email);
		// if(data.marital_status == 'Single'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('single');
		// }
		// if(data.marital_status == 'Married'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('married');
		// }
		let ts = Date.now();
		let date_time = new Date(ts);
		let date = date_time.getDate();
		let month = date_time.getMonth() + 1;
		let year = date_time.getFullYear();
		pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('Adresse').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('city').setText(data.city);
		// pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		// pdfFieldNames.getTextField('Country').setText('Canada');
		// pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		// pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		// pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		// pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		// pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		// pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		pdfFieldNames.getTextField('spouse_rif_last_name').setText(data.partner_name);
		pdfFieldNames.getTextField('spouse_rif_DOB').setText(data.partner_dob);
		// const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		// pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		// pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		// pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		// if(data.reporting_insider == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		// }
		// if(data.reporting_insider == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		// if(data.significant_shareholder == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		// }
		// if(data.significant_shareholder == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		// if(data.authority_over_the_account == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		// }
		// if(data.authority_over_the_account == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		// }
		// pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		// if(data.financial_interest == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		// }
		// if(data.financial_interest == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		// if(data.guarantee_the_accounts == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		// }
		// if(data.guarantee_the_accounts == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		// if(data.member_of_your_family == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		// }
		// if(data.member_of_your_family == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		// if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		// }
		// if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		// if(data.trade_or_intend_to_trade == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		// }
		// if(data.trade_or_intend_to_trade == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		// if(data.have_any_other_accounts_with_us == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		// }
		// if(data.have_any_other_accounts_with_us == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		// if(data.foreign_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		// }
		// if(data.foreign_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		// }

		// if(data.domestic_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		// }
		// if(data.domestic_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		// }

		// if(data.head_of_international_organization == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		// }
		// if(data.head_of_international_organization == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/rifmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				RIFPlanscreatePDF('../nxtbcndd/pdfs/Registered_Plan_Application_For_RIF_Plans/Registered_Plan_Application_For_RIF_Plans_EN_Oct21.pdf','../nxtbcndd/pdfs/Registered_Plan_Application_For_RIF_Plans/Registered_Plan_Application_For_RIF_Plans_EN_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});



async function TorontoAuthorizationcreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('Full Name of Account Holder').setText(data.firstname+""+data.lastname);
		// pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		pdfFieldNames.getTextField('Address').setText(data.address);
		pdfFieldNames.getTextField('Postal Code').setText(data.postalcode);
		// pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		pdfFieldNames.getTextField('City').setText(data.city);
		// pdfFieldNames.getTextField('Province').setText(data.province);
		// pdfFieldNames.getTextField('Pays').setText('Canada');
		pdfFieldNames.getTextField('Telephone Number  Business').setText(data.contactNumber);
		let ts = Date.now();
		let date_time = new Date(ts);
		let date = date_time.getDate();
		let month = date_time.getMonth() + 1;
		let year = date_time.getFullYear();
		pdfFieldNames.getTextField('Date YYYYMMDD').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('Date YYYYMMDD_2').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('Date YYYYMMDD_3').setText(year+"/"+month+"/"+date);
		// if(data.marital_status == 'Single'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('single');
		// }
		// if(data.marital_status == 'Married'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('married');
		// }
		// pdfFieldNames.getTextField('Courriel').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('city').setText(data.city);
		// pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		// pdfFieldNames.getTextField('Country').setText('Canada');
		// pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		// pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		// pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		// pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		// pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		// pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('spouse_last_name').setText(data.partner_name);
		// pdfFieldNames.getTextField('Spouse DOB').setText(data.partner_dob);
		// const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		// pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		// pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		// pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		// if(data.reporting_insider == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		// }
		// if(data.reporting_insider == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		// if(data.significant_shareholder == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		// }
		// if(data.significant_shareholder == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		// if(data.authority_over_the_account == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		// }
		// if(data.authority_over_the_account == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		// }
		// pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		// if(data.financial_interest == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		// }
		// if(data.financial_interest == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		// if(data.guarantee_the_accounts == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		// }
		// if(data.guarantee_the_accounts == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		// if(data.member_of_your_family == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		// }
		// if(data.member_of_your_family == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		// if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		// }
		// if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		// if(data.trade_or_intend_to_trade == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		// }
		// if(data.trade_or_intend_to_trade == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		// if(data.have_any_other_accounts_with_us == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		// }
		// if(data.have_any_other_accounts_with_us == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		// if(data.foreign_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		// }
		// if(data.foreign_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		// }

		// if(data.domestic_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		// }
		// if(data.domestic_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		// }

		// if(data.head_of_international_organization == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		// }
		// if(data.head_of_international_organization == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/torontoauthorizationmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				TorontoAuthorizationcreatePDF('../nxtbcndd/pdfs/Toronto_Transfer_Authorization_For_Registered_Account/Toronto_Transfer_Authorization_For_Registered_Account_EN.pdf','../nxtbcndd/pdfs/Toronto_Transfer_Authorization_For_Registered_Account/Toronto_Transfer_Authorization_For_Registered_Account_EN_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});




async function RspPlanscreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('account_holder_last_name').setText(data.lastname);
		pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		pdfFieldNames.getTextField('Adresse').setText(data.address);
		pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		pdfFieldNames.getTextField('Ville').setText(data.city);
		pdfFieldNames.getTextField('Prov').setText(data.province);
		pdfFieldNames.getTextField('Pays').setText('Canada');
		// pdfFieldNames.getTextField('E-mail').setText(data.email);
		let ts = Date.now();
		let date_time = new Date(ts);
		let date = date_time.getDate();
		let month = date_time.getMonth() + 1;
		let year = date_time.getFullYear();
		pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);
		// if(data.marital_status == 'Single'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('single');
		// }
		// if(data.marital_status == 'Married'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('married');
		// }
		// pdfFieldNames.getTextField('Courriel').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('city').setText(data.city);
		// pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		// pdfFieldNames.getTextField('Country').setText('Canada');
		// pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		// pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		// pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		// pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		// pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		// pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		pdfFieldNames.getTextField('spouse_rsp_last_name2').setText(data.partner_name);
		pdfFieldNames.getTextField('spouse_rsp_DOB2').setText(data.partner_dob);
		// const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		// pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		// pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		// pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		// if(data.reporting_insider == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		// }
		// if(data.reporting_insider == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		// if(data.significant_shareholder == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		// }
		// if(data.significant_shareholder == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		// if(data.authority_over_the_account == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		// }
		// if(data.authority_over_the_account == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		// }
		// pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		// if(data.financial_interest == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		// }
		// if(data.financial_interest == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		// if(data.guarantee_the_accounts == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		// }
		// if(data.guarantee_the_accounts == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		// if(data.member_of_your_family == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		// }
		// if(data.member_of_your_family == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		// if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		// }
		// if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		// if(data.trade_or_intend_to_trade == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		// }
		// if(data.trade_or_intend_to_trade == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		// if(data.have_any_other_accounts_with_us == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		// }
		// if(data.have_any_other_accounts_with_us == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		// if(data.foreign_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		// }
		// if(data.foreign_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		// }

		// if(data.domestic_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		// }
		// if(data.domestic_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		// }

		// if(data.head_of_international_organization == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		// }
		// if(data.head_of_international_organization == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/rspplanmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				RspPlanscreatePDF('../nxtbcndd/pdfs/Registered_Plan_Application_For_RSP_Plans/Registered_Plan_Application_For_RSP_Plans_EN_Oct21.pdf','../nxtbcndd/pdfs/Registered_Plan_Application_For_RSP_Plans/Registered_Plan_Application_For_RSP_Plans_EN_Oct21_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});




async function taxfreeAccountTFSAcreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		// pdfFieldNames.getTextField('account_holder_last_name').setText(data.lastname);
		// pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		// pdfFieldNames.getTextField('Adresse').setText(data.address);
		// pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		// pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		// pdfFieldNames.getTextField('Ville').setText(data.city);
		// pdfFieldNames.getTextField('Prov').setText(data.province);
		// pdfFieldNames.getTextField('Pays').setText('Canada');
		// pdfFieldNames.getTextField('E-mail').setText(data.email);
		let ts = Date.now();
		let date_time = new Date(ts);
		let date = date_time.getDate();
		let month = date_time.getMonth() + 1;
		let year = date_time.getFullYear();
		pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);
		// if(data.marital_status == 'Single'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('single');
		// }
		// if(data.marital_status == 'Married'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('married');
		// }
		// pdfFieldNames.getTextField('Courriel').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('city').setText(data.city);
		// pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		// pdfFieldNames.getTextField('Country').setText('Canada');
		// pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		// pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		// pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		// pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		// pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		// pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('spouse_last_name').setText(data.partner_name);
		// pdfFieldNames.getTextField('Spouse DOB').setText(data.partner_dob);
		// const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		// pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		// pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		// pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		// if(data.reporting_insider == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		// }
		// if(data.reporting_insider == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		// if(data.significant_shareholder == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		// }
		// if(data.significant_shareholder == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		// if(data.authority_over_the_account == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		// }
		// if(data.authority_over_the_account == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		// }
		// pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		// if(data.financial_interest == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		// }
		// if(data.financial_interest == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		// if(data.guarantee_the_accounts == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		// }
		// if(data.guarantee_the_accounts == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		// if(data.member_of_your_family == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		// }
		// if(data.member_of_your_family == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		// if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		// }
		// if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		// if(data.trade_or_intend_to_trade == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		// }
		// if(data.trade_or_intend_to_trade == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		// if(data.have_any_other_accounts_with_us == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		// }
		// if(data.have_any_other_accounts_with_us == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		// if(data.foreign_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		// }
		// if(data.foreign_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		// }

		// if(data.domestic_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		// }
		// if(data.domestic_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		// }

		// if(data.head_of_international_organization == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		// }
		// if(data.head_of_international_organization == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/taxfreemakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				taxfreeAccountTFSAcreatePDF('../nxtbcndd/pdfs/Tax-Free_Savings_Account_TFSA_Application/Tax-Free_Savings_Account_TFSA_Application_EN_Oct21.pdf','../nxtbcndd/pdfs/Tax-Free_Savings_Account_TFSA_Application/Tax-Free_Savings_Account_TFSA_Application_EN_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});





async function clientJointcreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('account_holder_last_name').setText(data.lastname);
		pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		pdfFieldNames.getTextField('Adresse').setText(data.address);
		pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		pdfFieldNames.getTextField('Ville').setText(data.city);
		pdfFieldNames.getTextField('Prov').setText(data.province);
		pdfFieldNames.getTextField('Pays').setText('Canada');
		pdfFieldNames.getTextField('E-mail').setText(data.email);
		// pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		// pdfFieldNames.getTextField('Phone2').setText(data.work_phone);


		// let ts = Date.now();
		// let date_time = new Date(ts);
		// let date = date_time.getDate();
		// let month = date_time.getMonth() + 1;
		// let year = date_time.getFullYear();
		// pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);


		if(data.marital_status == 'Single'){
			pdfFieldNames.getRadioGroup('Mar status').select('single');
		}
		if(data.marital_status == 'Married'){
			pdfFieldNames.getRadioGroup('Mar status').select('married');
		}
		pdfFieldNames.getTextField('Courriel').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		pdfFieldNames.getTextField('city').setText(data.city);
		pdfFieldNames.getTextField('Prov 22').setText(data.province);
		pdfFieldNames.getTextField('Country').setText('Canada');
		pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		pdfFieldNames.getCheckBox('Citizenship 1').check();
		pdfFieldNames.getCheckBox('New client').check();
		pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		pdfFieldNames.getTextField('Phone2').setText(data.work_phone);
		pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		pdfFieldNames.getTextField('spouse_last_name').setText(data.partner_name);
		// pdfFieldNames.getTextField('Spouse DOB').setText(data.partner_dob);
		const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		if(data.reporting_insider == 'yes'){
			pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		}
		if(data.reporting_insider == 'no'){
			pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		if(data.significant_shareholder == 'yes'){
			pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		}
		if(data.significant_shareholder == 'no'){
			pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		if(data.authority_over_the_account == 'yes'){
			pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		}
		if(data.authority_over_the_account == 'no'){
			pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		}
		pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		if(data.financial_interest == 'yes'){
			pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		}
		if(data.financial_interest == 'no'){
			pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		}
		pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		if(data.guarantee_the_accounts == 'yes'){
			pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		}
		if(data.guarantee_the_accounts == 'no'){
			pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		if(data.member_of_your_family == 'yes'){
			pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		}
		if(data.member_of_your_family == 'no'){
			pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
			pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		}
		if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
			pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		if(data.trade_or_intend_to_trade == 'yes'){
			pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		}
		if(data.trade_or_intend_to_trade == 'no'){
			pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		if(data.have_any_other_accounts_with_us == 'yes'){
			pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		}
		if(data.have_any_other_accounts_with_us == 'no'){
			pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		}
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		if(data.foreign_politically_exposed_person == 'yes'){
			pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		}
		if(data.foreign_politically_exposed_person == 'no'){
			pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		}

		if(data.domestic_politically_exposed_person == 'yes'){
			pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		}
		if(data.domestic_politically_exposed_person == 'no'){
			pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		}

		if(data.head_of_international_organization == 'yes'){
			pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		}
		if(data.head_of_international_organization == 'no'){
			pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		}
		pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/clientjointmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				clientJointcreatePDF('../nxtbcndd/pdfs/Client_Account_Information_Joint_EN/Client_Account_Information_Joint_EN_Jan22 .pdf','../nxtbcndd/pdfs/Client_Account_Information_Joint_EN/Client_Account_Information_Joint_EN_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});


async function changeAddresscreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('First name').setText(data.lastname);
		pdfFieldNames.getTextField('Last name').setText(data.firstname);
		pdfFieldNames.getTextField('New address').setText(data.address);
		// pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		// pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		pdfFieldNames.getTextField('New address 2').setText(data.city);
		pdfFieldNames.getTextField('New address 3').setText(data.province);
		pdfFieldNames.getTextField('New address 4').setText(data.postalcode+', Canada');
		// pdfFieldNames.getTextField('E-mail').setText(data.email);

		
		let ts = Date.now();
		let date_time = new Date(ts);
		let date = date_time.getDate();
		let month = date_time.getMonth() + 1;
		let year = date_time.getFullYear();
		pdfFieldNames.getTextField('Effective on').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('Date').setText(year+"/"+month+"/"+date);


		// if(data.marital_status == 'Single'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('single');
		// }
		// if(data.marital_status == 'Married'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('married');
		// }
		// pdfFieldNames.getTextField('Courriel').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('city').setText(data.city);
		// pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		// pdfFieldNames.getTextField('Country').setText('Canada');
		// pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		// pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		// pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		pdfFieldNames.getTextField('Phone no').setText(data.contactNumber);
		pdfFieldNames.getTextField('Alternate phone number').setText(data.work_phone);
		// pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('spouse_last_name').setText(data.partner_name);
		// pdfFieldNames.getTextField('Spouse DOB').setText(data.partner_dob);
		// const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		// pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		// pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		// pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		// if(data.reporting_insider == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		// }
		// if(data.reporting_insider == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		// if(data.significant_shareholder == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		// }
		// if(data.significant_shareholder == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		// if(data.authority_over_the_account == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		// }
		// if(data.authority_over_the_account == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		// }
		// pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		// if(data.financial_interest == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		// }
		// if(data.financial_interest == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		// if(data.guarantee_the_accounts == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		// }
		// if(data.guarantee_the_accounts == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		// if(data.member_of_your_family == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		// }
		// if(data.member_of_your_family == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		// if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		// }
		// if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		// if(data.trade_or_intend_to_trade == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		// }
		// if(data.trade_or_intend_to_trade == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		// if(data.have_any_other_accounts_with_us == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		// }
		// if(data.have_any_other_accounts_with_us == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		// if(data.foreign_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		// }
		// if(data.foreign_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		// }

		// if(data.domestic_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		// }
		// if(data.domestic_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		// }

		// if(data.head_of_international_organization == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		// }
		// if(data.head_of_international_organization == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/changeaddressmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				changeAddresscreatePDF('../nxtbcndd/pdfs/Change_of_Address/Change_of_Address (1).pdf','../nxtbcndd/pdfs/Change_of_Address/Change_of_Address_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});


async function changeClientInfoIndividualcreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('account_holder_last_name').setText(data.lastname);
		pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		pdfFieldNames.getTextField('Adresse').setText(data.address);
		pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		pdfFieldNames.getTextField('Ville').setText(data.city);
		pdfFieldNames.getTextField('Prov').setText(data.province);
		pdfFieldNames.getTextField('Pays').setText('Canada');
		pdfFieldNames.getTextField('E-mail').setText(data.email);

		
		// let ts = Date.now();
		// let date_time = new Date(ts);
		// let date = date_time.getDate();
		// let month = date_time.getMonth() + 1;
		// let year = date_time.getFullYear();
		// pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);


		if(data.marital_status == 'Single'){
			pdfFieldNames.getRadioGroup('Mar status').select('single');
		}
		if(data.marital_status == 'Married'){
			pdfFieldNames.getRadioGroup('Mar status').select('married');
		}
		pdfFieldNames.getTextField('Courriel').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		pdfFieldNames.getTextField('city').setText(data.city);
		pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		pdfFieldNames.getTextField('Country').setText('Canada');
		pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		pdfFieldNames.getTextField('spouse_last_name').setText(data.partner_name);
		pdfFieldNames.getTextField('Spouse DOB').setText(data.partner_dob);
		const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		if(data.reporting_insider == 'yes'){
			pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		}
		if(data.reporting_insider == 'no'){
			pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		if(data.significant_shareholder == 'yes'){
			pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		}
		if(data.significant_shareholder == 'no'){
			pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		if(data.authority_over_the_account == 'yes'){
			pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		}
		if(data.authority_over_the_account == 'no'){
			pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		}
		pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		if(data.financial_interest == 'yes'){
			pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		}
		if(data.financial_interest == 'no'){
			pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		}
		pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		if(data.guarantee_the_accounts == 'yes'){
			pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		}
		if(data.guarantee_the_accounts == 'no'){
			pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		if(data.member_of_your_family == 'yes'){
			pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		}
		if(data.member_of_your_family == 'no'){
			pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
			pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		}
		if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
			pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		if(data.trade_or_intend_to_trade == 'yes'){
			pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		}
		if(data.trade_or_intend_to_trade == 'no'){
			pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		if(data.have_any_other_accounts_with_us == 'yes'){
			pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		}
		if(data.have_any_other_accounts_with_us == 'no'){
			pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		}
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		if(data.foreign_politically_exposed_person == 'yes'){
			pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		}
		if(data.foreign_politically_exposed_person == 'no'){
			pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		}

		if(data.domestic_politically_exposed_person == 'yes'){
			pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		}
		if(data.domestic_politically_exposed_person == 'no'){
			pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		}

		if(data.head_of_international_organization == 'yes'){
			pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		}
		if(data.head_of_international_organization == 'no'){
			pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		}
		pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/clientaccountinfoindividualmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				changeClientInfoIndividualcreatePDF('../nxtbcndd/pdfs/Client_Account_Information_Update_Form_Individual_EN/Client_Account_Information_Update_Form_Individual_EN_Jan22).pdf','../nxtbcndd/pdfs/Client_Account_Information_Update_Form_Individual_EN/Client_Account_Information_Update_Form_Individual_EN_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});

async function changeClientInfoJointcreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('account_holder_last_name').setText(data.lastname);
		pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		pdfFieldNames.getTextField('Adresse').setText(data.address);
		pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		pdfFieldNames.getTextField('Ville').setText(data.city);
		pdfFieldNames.getTextField('Prov').setText(data.province);
		pdfFieldNames.getTextField('Pays').setText('Canada');
		pdfFieldNames.getTextField('E-mail').setText(data.email);

		
		// let ts = Date.now();
		// let date_time = new Date(ts);
		// let date = date_time.getDate();
		// let month = date_time.getMonth() + 1;
		// let year = date_time.getFullYear();
		// pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);


		if(data.marital_status == 'Single'){
			pdfFieldNames.getRadioGroup('Mar status').select('single');
		}
		if(data.marital_status == 'Married'){
			pdfFieldNames.getRadioGroup('Mar status').select('married');
		}
		pdfFieldNames.getTextField('Courriel').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		pdfFieldNames.getTextField('city').setText(data.city);
		pdfFieldNames.getTextField('Prov 22').setText(data.province);
		pdfFieldNames.getTextField('Country').setText('Canada');
		pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		pdfFieldNames.getTextField('Phone2').setText(data.work_phone);
		pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		pdfFieldNames.getTextField('spouse_last_name').setText(data.partner_name);
		// pdfFieldNames.getTextField('Spouse DOB').setText(data.partner_dob);
		const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		if(data.reporting_insider == 'yes'){
			pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		}
		if(data.reporting_insider == 'no'){
			pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		if(data.significant_shareholder == 'yes'){
			pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		}
		if(data.significant_shareholder == 'no'){
			pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		if(data.authority_over_the_account == 'yes'){
			pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		}
		if(data.authority_over_the_account == 'no'){
			pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		}
		pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		if(data.financial_interest == 'yes'){
			pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		}
		if(data.financial_interest == 'no'){
			pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		}
		pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		if(data.guarantee_the_accounts == 'yes'){
			pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		}
		if(data.guarantee_the_accounts == 'no'){
			pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		if(data.member_of_your_family == 'yes'){
			pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		}
		if(data.member_of_your_family == 'no'){
			pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
			pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		}
		if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
			pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		if(data.trade_or_intend_to_trade == 'yes'){
			pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		}
		if(data.trade_or_intend_to_trade == 'no'){
			pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		}
		pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		if(data.have_any_other_accounts_with_us == 'yes'){
			pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		}
		if(data.have_any_other_accounts_with_us == 'no'){
			pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		}
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		if(data.foreign_politically_exposed_person == 'yes'){
			pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		}
		if(data.foreign_politically_exposed_person == 'no'){
			pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		}

		if(data.domestic_politically_exposed_person == 'yes'){
			pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		}
		if(data.domestic_politically_exposed_person == 'no'){
			pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		}

		if(data.head_of_international_organization == 'yes'){
			pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		}
		if(data.head_of_international_organization == 'no'){
			pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		}
		pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/clientaccountinfojointmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				changeClientInfoJointcreatePDF('../nxtbcndd/pdfs/Client_Account_Information_Update_Form_Joint_EN/Client_Account_Information_Update_Form_Joint_EN_Jan22 (1).pdf','../nxtbcndd/pdfs/Client_Account_Information_Update_Form_Joint_EN/Client_Account_Information_Update_Form_Joint_EN_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});

async function beneficiaryCanadaExceptQuebeccreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('account_holder_full_name').setText(data.firstname+" "+data.lastname);
		// pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		// pdfFieldNames.getTextField('Adresse').setText(data.address);
		// pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		pdfFieldNames.getTextField('Date of birth (YYYY MM DD)').setText(data.dob);
		// pdfFieldNames.getTextField('Ville').setText(data.city);
		// pdfFieldNames.getTextField('Prov').setText(data.province);
		// pdfFieldNames.getTextField('Pays').setText('Canada');
		// pdfFieldNames.getTextField('E-mail').setText(data.email);

		
		let ts = Date.now();
		let date_time = new Date(ts);
		let date = date_time.getDate();
		let month = date_time.getMonth() + 1;
		let year = date_time.getFullYear();
		pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);


		// if(data.marital_status == 'Single'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('single');
		// }
		// if(data.marital_status == 'Married'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('married');
		// }
		pdfFieldNames.getTextField('Adresse').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('city').setText(data.city);
		// pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		// pdfFieldNames.getTextField('Country').setText('Canada');
		// pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		// pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		// pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		// pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		// pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		// pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		pdfFieldNames.getTextField('spouse_successor_full_name').setText(data.partner_name);
		pdfFieldNames.getTextField('Date of birth (YYYY MM DD) 2').setText(data.partner_dob);
		// const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		// pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		// pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		// pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		// if(data.reporting_insider == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		// }
		// if(data.reporting_insider == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		// if(data.significant_shareholder == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		// }
		// if(data.significant_shareholder == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		// if(data.authority_over_the_account == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		// }
		// if(data.authority_over_the_account == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		// }
		// pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		// if(data.financial_interest == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		// }
		// if(data.financial_interest == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		// if(data.guarantee_the_accounts == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		// }
		// if(data.guarantee_the_accounts == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		// if(data.member_of_your_family == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		// }
		// if(data.member_of_your_family == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		// if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		// }
		// if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		// if(data.trade_or_intend_to_trade == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		// }
		// if(data.trade_or_intend_to_trade == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		// if(data.have_any_other_accounts_with_us == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		// }
		// if(data.have_any_other_accounts_with_us == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		// if(data.foreign_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		// }
		// if(data.foreign_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		// }

		// if(data.domestic_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		// }
		// if(data.domestic_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		// }

		// if(data.head_of_international_organization == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		// }
		// if(data.head_of_international_organization == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/beneficiaryCanadaExceptQuebecmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				beneficiaryCanadaExceptQuebeccreatePDF('../nxtbcndd/pdfs/Designation_And_Change_Of_Beneficiary_Canada_Except_Quebec_ EN/Designation_And_Change_Of_Beneficiary_Canada_Except_Quebec_ EN (1).pdf','../nxtbcndd/pdfs/Designation_And_Change_Of_Beneficiary_Canada_Except_Quebec_ EN/Designation_And_Change_Of_Beneficiary_Canada_Except_Quebec_ EN_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});

async function kycUpdatecreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
	
		if(data.lastname != "" && data.lastname != null){
			pdfFieldNames.getTextField('account_holder_last_name').setText(data.lastname);
		}


if(data.advisorfirstname != "" && data.advisorlastname != null){
			pdfFieldNames.getTextField('ia_full_names').setText(data.advisorfirstname+" "+data.advisorlastname);
		}
		if(data.firstname != "" && data.firstname != null){
			pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		}
		if(data.address !="" && data.address != null){
			pdfFieldNames.getTextField('Adresse').setText(data.address);
		}
		if(data.postalcode != "" && data.postalcode != null){
			pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		}
		if(data.dob !="" && data.dob != null){
			pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		}
		if(data.city !="" && data.city != null){
			pdfFieldNames.getTextField('Ville').setText(data.city);
		}
		if(data.province !="" && data.province != null){
			pdfFieldNames.getTextField('Prov').setText(data.province);
		}
		pdfFieldNames.getTextField('Pays').setText('Canada');
		if(data.email !="" && data.email != null){
			pdfFieldNames.getTextField('E-mail').setText(data.email);
		}

		if(data.marital_status !="" && data.marital_status != null){
			if(data.marital_status === 'single'){
				pdfFieldNames.getRadioGroup('Mar status').select('single');
			}
			if(data.marital_status === 'married'){
				pdfFieldNames.getRadioGroup('Mar status').select('married');
			}
			if(data.marital_status === 'common law'){
				pdfFieldNames.getRadioGroup('Mar status').select('common law');
			}
			if(data.marital_status === 'civil union'){
				pdfFieldNames.getRadioGroup('Mar status').select('civil union');
			}
			if(data.marital_status === 'separated'){
				pdfFieldNames.getRadioGroup('Mar status').select('separated');
			}
			if(data.marital_status === 'divorced'){
				pdfFieldNames.getRadioGroup('Mar status').select('divorced');
			}
			if(data.marital_status === 'widowed'){
				pdfFieldNames.getRadioGroup('Mar status').select('widowed');
			}
		}

		if(data.address != "" && data.address != null && data.city != "" && data.city != null && data.province != "" && data.province != null && data.postalcode != "" && data.postalcode != null){
			pdfFieldNames.getTextField('Courriel').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		}
		if(data.city !="" && data.city != null){
		pdfFieldNames.getTextField('city').setText(data.city);
		}
		if(data.province !="" && data.province != null){
		pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		}
		pdfFieldNames.getTextField('Country').setText('Canada');
		if(data.postalcode !="" && data.postalcode != null){
		pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		}
		if(data.city !="" && data.city != null){
		pdfFieldNames.getRadioGroup('Citizenship 1').select('button1');
		}
		if(data.firstname !="" && data.firstname != null && data.lastname !="" && data.lastname != null){
		pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		}
		if(data.contactNumber !="" && data.contactNumber != null){
		pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		}

		if(data.work_phone != "" && data.work_phone != null){
			pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		}
		if(data.address != "" && data.address != null && data.city != "" && data.city != null && data.province != "" && data.province != null && data.postalcode != "" && data.postalcode != null){
			pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		}
		if(data.partner_lastname != "" && data.partner_lastname != null){
		pdfFieldNames.getTextField('spouse_last_name').setText(data.partner_lastname);
		}
		if(data.partner_firstname !="" && data.partner_firstname != null){
		pdfFieldNames.getTextField('spouse_first_name').setText(data.partner_firstname);
		}

		if(data.Spouse_is != "" && data.Spouse_is != null){
			if(data.Spouse_is == 'Mr.'){
				pdfFieldNames.getRadioGroup("ACCOUNT HOLDER JOINT").select('Mr.sp')
			}
			if(data.Spouse_is == 'Mrs.'){
				pdfFieldNames.getRadioGroup("ACCOUNT HOLDER JOINT").select('Mrs.sp')
			}
			if(data.Spouse_is == 'Ms.'){
				pdfFieldNames.getRadioGroup("ACCOUNT HOLDER JOINT").select('Ms.sp')
			}
			if(data.Spouse_is == 'Miss'){
				pdfFieldNames.getRadioGroup("ACCOUNT HOLDER JOINT").select('MISS.sp')
			}
			if(data.Spouse_is == 'Dr.'){
				pdfFieldNames.getRadioGroup("ACCOUNT HOLDER JOINT").select('Dr.sp')
			}
		}
		if(data.partner_dob != "" && data.partner_dob != null){
		pdfFieldNames.getTextField('Spouse DOB').setText(data.partner_dob);
		}
		const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		if(data.total_investments != "" && data.total_investments != null){
		pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		}
		if(data.total_fixed_assets != "" && data.total_fixed_assets != null){
		pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		}
		if(estimate_total_networth != "" && estimate_total_networth != null){
		pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		}

		if(data.newclient != "" && data.newclient != null){
			if(data.newclient == '1'){
				pdfFieldNames.getRadioGroup('New client').select('button1');
			}
		}

	// 	if(data.repaper != "" && data.repaper != null){
	// 	if(data.repaper == '1'){
	// 		pdfFieldNames.getRadioGroup('Repaper').select('button1');
	// 	}
	// }

		if(data.addserviceoraccount != "" && data.addserviceoraccount != null){
		if(data.addserviceoraccount == '1'){
			pdfFieldNames.getRadioGroup('Add service or account').select('button1');
		}
	}

	if(data.iachange != "" && data.iachange != null){
			if(data.iachange == '1'){
			pdfFieldNames.getRadioGroup('IA Change').select('button1');
		}	
	}

	// if(data.kycupdate != "" && data.kycupdate != null){
	// 	if(data.kycupdate == '1'){
	// 		pdfFieldNames.getCheckBox('KYC update').check();
	// 	}
	// }




	// if(data.ncaflanguage != "" && data.ncaflanguage != null){
	// 	if(data.ncaflanguage == 'English'){
	// 		pdfFieldNames.getRadioGroup("Lang").select('EN')
	// 	}
	
	// 	if(data.ncaflanguage == 'French'){
	// 		pdfFieldNames.getRadioGroup("Lang").select('FR')
	// 	}
	// }


	if(data.reporting_insider != "" && data.reporting_insider != null){
		if(data.reporting_insider == 'yes'){
			pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		}
		if(data.reporting_insider == 'no'){
			pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		}
	}

	if(data.reporting_insider_ifyes != "" && data.reporting_insider_ifyes != null){
		pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);
	}


	if(data.significant_shareholder != "" && data.significant_shareholder != null){
		if(data.significant_shareholder == 'yes'){
			pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		}
		if(data.significant_shareholder == 'no'){
			pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		}
	}

	if(data.significant_shareholder_ifyes != "" && data.significant_shareholder_ifyes != null){
		pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);
	}


	if(data.authority_over_the_account != "" && data.authority_over_the_account != null){
		if(data.authority_over_the_account == 'yes'){
			pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		}
		if(data.authority_over_the_account == 'no'){
			pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		}
	}

	if(data.authority_over_the_account_ifyes != "" && data.authority_over_the_account_ifyes != null){
		pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);
	}

	if(data.authority_over_the_account != "" && data.authority_over_the_account != null){
		if(data.authority_over_the_account == 'yes'){
			pdfFieldNames.getRadioGroup("section B authorize2").select('Choice1')
		}
		if(data.authority_over_the_account == 'no'){
			pdfFieldNames.getRadioGroup("section B authorize2").select('Choice2')
		}
	}

	if(data.authority_over_the_account_ifyes != "" && data.authority_over_the_account_ifyes != null){
		pdfFieldNames.getTextField('2A 1').setText(data.authority_over_the_account_ifyes);
	}

	if(data.financial_interest != "" && data.financial_interest != null){
		if(data.financial_interest == 'yes'){
			pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		}
		if(data.financial_interest == 'no'){
			pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		}
	}

	if(data.financial_interest_ifyes != "" && data.financial_interest_ifyes != null){
		pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);
	}


	if(data.guarantee_the_accounts != "" && data.guarantee_the_accounts != null){
		if(data.guarantee_the_accounts == 'yes'){
			pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		}
		if(data.guarantee_the_accounts == 'no'){
			pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		}
	}

	if(data.guarantee_the_accounts_ifyes != "" && data.guarantee_the_accounts_ifyes != null){
		pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);
	}

	if(data.member_of_your_family != "" && data.member_of_your_family != null){
		if(data.member_of_your_family == 'yes'){
			pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		}
		if(data.member_of_your_family == 'no'){
			pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		}
	}

	if(data.member_of_your_family_ifyes != "" && data.member_of_your_family_ifyes != null){
		pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);
	}


	if(data.advisor_have_direct_or_indirect_interestrate != "" && data.advisor_have_direct_or_indirect_interestrate != null){
		if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
			pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		}
		if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
			pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		}
	}

	if(data.advisor_have_direct_or_indirect_interestrate_ifyes != "" && data.advisor_have_direct_or_indirect_interestrate_ifyes != null){
		pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);
	}


	if(data.trade_or_intend_to_trade != "" && data.trade_or_intend_to_trade != null){
		if(data.trade_or_intend_to_trade == 'yes'){
			pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		}
		if(data.trade_or_intend_to_trade == 'no'){
			pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		}
	}

	if(data.trade_or_intend_to_trade_ifyes != "" && data.trade_or_intend_to_trade_ifyes != null){
		pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);
	}

	if(data.have_any_other_accounts_with_us != "" && data.have_any_other_accounts_with_us != null){
		if(data.have_any_other_accounts_with_us == 'yes'){
			pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		}
		if(data.have_any_other_accounts_with_us == 'no'){
			pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		}
	}

	if(data.have_any_other_accounts_with_us_ifyes != "" && data.have_any_other_accounts_with_us_ifyes != null){
		pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);
	}




	if(data.authority_over_another_iAPW != "" && data.authority_over_another_iAPW != null){
		if(data.authority_over_another_iAPW == 'yes'){
			pdfFieldNames.getRadioGroup("account_holder_authority").select('Yes')
		}
		if(data.authority_over_another_iAPW == 'no'){
			pdfFieldNames.getRadioGroup("account_holder_authority").select('No')
		}
	}

	if(data.authority_over_another_iAPW_ifyes != "" && data.authority_over_another_iAPW_ifyes != null){
		pdfFieldNames.getTextField('authority_account _number').setText(data.authority_over_another_iAPW_ifyes);
	}

	// if(data.foreign_politically_exposed_person != "" && data.foreign_politically_exposed_person != null){
	// 	if(data.foreign_politically_exposed_person == 'yes'){
	// 		pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
	// 	}
	// 	if(data.foreign_politically_exposed_person == 'no'){
	// 		pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
	// 	}
	// }

	if(data.domestic_politically_exposed_person != "" && data.domestic_politically_exposed_person != null){
		if(data.domestic_politically_exposed_person == 'yes'){
			pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		}
		if(data.domestic_politically_exposed_person == 'no'){
			pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		}
	}


	// if(data.head_of_international_organization != "" && data.head_of_international_organization != null){
	// 	if(data.head_of_international_organization == 'yes'){
	// 		pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
	// 	}
	// 	if(data.head_of_international_organization == 'no'){
	// 		pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
	// 	}
	// }

	if(data.if_yes != "" && data.if_yes != null){
		pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);
	}


	if(data.bestDescribesYou != "" && data.bestDescribesYou != null){
		if(data.bestDescribesYou == 'SOPHISTICATED'){
			pdfFieldNames.getRadioGroup("knowledge").select('sophisticated')
		}
		if(data.bestDescribesYou == 'GOOD'){
			pdfFieldNames.getRadioGroup("knowledge").select('good')
		}
		if(data.bestDescribesYou == 'LIMITED'){
			pdfFieldNames.getRadioGroup("knowledge").select('limited')
		}
		if(data.bestDescribesYou == 'LITTLE TO NONE'){
			pdfFieldNames.getRadioGroup("knowledge").select('poor/none')
		}
	}

	if(data.yearsExperience != "" && data.yearsExperience != null){
		if(data.yearsExperience == 'None'){
			pdfFieldNames.getRadioGroup("Yrs experience").select('none')
		}
		if(data.yearsExperience == '1to3Year'){
			pdfFieldNames.getRadioGroup("Yrs experience").select('1-3yrs')
		}
		if(data.yearsExperience == '3to7Year'){
			pdfFieldNames.getRadioGroup("Yrs experience").select('3-7yrs')
		}
		if(data.yearsExperience == 'MoreThan7Year'){
			pdfFieldNames.getRadioGroup("Yrs experience").select('+7yrs')
		}
	}




	if(data.moneyMarketInstruments != "" && data.moneyMarketInstruments != null){
		if(data.moneyMarketInstruments == '1'){
			pdfFieldNames.getCheckBox('cash 4').check();
		}
	}

	if(data.gics != "" && data.gics != null){
		if(data.gics == '1'){
			pdfFieldNames.getCheckBox('cash 4').check();
		}
	}

	if(data.bondsOrdebentures != "" && data.bondsOrdebentures != null){
		if(data.bondsOrdebentures == '1'){
			pdfFieldNames.getCheckBox('FI 1').check();
		}
	}

	if(data.commonshare != "" && data.commonshare != null){
		if(data.commonshare == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.nonconvertiblePreferredShares != "" && data.nonconvertiblePreferredShares != null){
		if(data.nonconvertiblePreferredShares == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.Warrents != "" && data.Warrents != null){
		if(data.Warrents == '1'){
			pdfFieldNames.getCheckBox('Alt 6').check();
		}
	}

	if(data.TrustUnits != "" && data.TrustUnits != null){
		if(data.TrustUnits == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.MutualFunds != "" && data.MutualFunds != null){
		if(data.MutualFunds == '1'){
			pdfFieldNames.getCheckBox('EQ 5').check();
		}
	}

	if(data.ConvertiblePreferredShares != "" && data.ConvertiblePreferredShares != null){
		if(data.ConvertiblePreferredShares == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.flowThroughShares != "" && data.flowThroughShares != null){
		if(data.flowThroughShares == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.ExchangeTradedFunds != "" && data.ExchangeTradedFunds != null){
		if(data.ExchangeTradedFunds == '1'){
			pdfFieldNames.getCheckBox('EQ 8').check();
		}
	}

	if(data.options != "" && data.options != null){
		if(data.options == '1'){
			pdfFieldNames.getCheckBox('Alt 6').check();
		}
	}

	if(data.privatePlacements != "" && data.privatePlacements != null){
		if(data.privatePlacements == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.newIssuesIPOs != "" && data.newIssuesIPOs != null){
		if(data.newIssuesIPOs == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.foreignExchanges != "" && data.foreignExchanges != null){
		if(data.foreignExchanges == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.structuredProductsHedgeFunds != "" && data.structuredProductsHedgeFunds != null){
		if(data.structuredProductsHedgeFunds == '1'){
			pdfFieldNames.getCheckBox('Other_product').check();
		}
	}

	if(data.LeveragedETFsorInverseETFs != "" && data.LeveragedETFsorInverseETFs != null){
		if(data.LeveragedETFsorInverseETFs == '1'){
			pdfFieldNames.getCheckBox('Alt 4').check();
		}
	}



	if(data.Beneficial_Ownership != "" && data.Beneficial_Ownership != null){
		if(data.Beneficial_Ownership == 'I_DO_NOT_OBJECT'){
			pdfFieldNames.getRadioGroup("409 4  54").select('Choice1')
		}

		if(data.Beneficial_Ownership == 'I_OBJECT'){
			pdfFieldNames.getRadioGroup("409 4  54").select('Choice2')
		}
	}



	if(data.Security_Holder_Materials != "" && data.Security_Holder_Materials != null){
		if(data.Security_Holder_Materials == 'I_WANT'){
			pdfFieldNames.getRadioGroup("409 4  54 2").select('Choice1')
		}

		if(data.Security_Holder_Materials == 'I_DECLINE'){
			pdfFieldNames.getRadioGroup("409 4  54 2").select('Choice2')
		}
		if(data.Security_Holder_Materials == 'I_WANT_to_receive_ONLY'){
			pdfFieldNames.getRadioGroup("409 4  54 2").select('Choice3')
		}
	}


	if(data.iAPW_Affilitates != "" && data.iAPW_Affilitates != null){
		if(data.iAPW_Affilitates == 'yes'){
			pdfFieldNames.getRadioGroup("sharing").select('Choice1')
		}
		if(data.iAPW_Affilitates == 'no'){
			pdfFieldNames.getRadioGroup("sharing").select('Choice2')
		}
	}

		// if(data.Disclosure_Regarding_Sharing == 'not_related'){
		// 	pdfFieldNames.getRadioGroup("Do_Share _Offices").select('Choice1')
		// }
		// if(data.Disclosure_Regarding_Sharing == 'related'){
		// 	pdfFieldNames.getRadioGroup("Do_Share _Offices").select('Choice2')
		// }

	if(data.Disclosure_Regarding_Sharing != "" && data.Disclosure_Regarding_Sharing != null){
		if(data.Disclosure_Regarding_Sharing == 'not_related'){
			pdfFieldNames.getRadioGroup('Do_Share _Offices').select('button1');
		}
		if(data.Disclosure_Regarding_Sharing == 'related'){
			pdfFieldNames.getRadioGroup('May_Share_Offices').select('button1');
		}
	}

	// if(data.Verification_of_Identity != "" && data.Verification_of_Identity != null){
	// 	if(data.Verification_of_Identity == 'inperson_verification'){
	// 		pdfFieldNames.getCheckBox('Verified_In_Person').check();
	// 	}
	// 	if(data.Verification_of_Identity == 'previousid_verification'){
	// 		pdfFieldNames.getCheckBox('Verified_Previous').check();
	// 	}
	// 	if(data.Verification_of_Identity == 'credit_file'){
	// 		pdfFieldNames.getCheckBox('Verified_Credit').check();
	// 	}
	// 	if(data.Verification_of_Identity == 'dualprocess_verification'){
	// 		pdfFieldNames.getCheckBox('Verified_Dual').check();
	// 	}
	// 	if(data.Verification_of_Identity == 'agent_verification'){
	// 		pdfFieldNames.getCheckBox('Verified_Agent').check();
	// 	}
	// }

	// if(data.Known_Your_Client != "" && data.Known_Your_Client != null){
	// 	pdfFieldNames.getTextField('409 61A').setText(data.Known_Your_Client);
	// }

	// if(data.face_to_face != "" && data.face_to_face != null){
	// 	if(data.face_to_face == 'yes'){
	// 		pdfFieldNames.getRadioGroup("409 6 2").select('Choice1')
	// 	}
	// 	if(data.face_to_face == 'no'){
	// 		pdfFieldNames.getRadioGroup("409 6 2").select('Choice2')
	// 	}
	// }

	// if(data.were_you_introduced != "" && data.were_you_introduced != null){
	// 	if(data.were_you_introduced == 'Publicly'){
	// 		pdfFieldNames.getRadioGroup("409 6 3").select('Choice3')
	// 	}
	// 	if(data.were_you_introduced == 'Telephone Call'){
	// 		pdfFieldNames.getRadioGroup("409 6 3").select('Choice1')
	// 	}
	// 	if(data.were_you_introduced == 'Personal Contact'){
	// 		pdfFieldNames.getRadioGroup("409 6 3").select('Choice2')
	// 	}
	// 	if(data.were_you_introduced == 'Office'){
	// 		pdfFieldNames.getRadioGroup("409 6 3").select('Choice4')
	// 	}
	// }


	// if(data.IA_registered != "" && data.IA_registered != null){
	// 	if(data.IA_registered == 'yes'){
	// 		pdfFieldNames.getRadioGroup("409 6 4").select('Choice1')
	// 	}
	// 	if(data.IA_registered == 'no'){
	// 		pdfFieldNames.getRadioGroup("409 6 4").select('Choice2')
	// 	}
	// }

	if(data.Referral_Account != "" && data.Referral_Account != null){
		pdfFieldNames.getTextField('409 6 ref').setText(data.Referral_Account);
	}

	// if(data.Initial_Proposed != "" && data.Initial_Proposed != null){
	// 	if(data.Initial_Proposed == 'Deposit_of_Securities'){
	// 		pdfFieldNames.getRadioGroup("409 6 5").select('Choice1')
	// 	}
	// 	if(data.Initial_Proposed == 'Deposit_of_Funds'){
	// 		pdfFieldNames.getRadioGroup("409 6 5").select('Choice2')
	// 	}

	// 	if(data.Initial_Proposed == 'Transfer_of_Account'){
	// 		pdfFieldNames.getRadioGroup("409 6 5").select('Choice3')
	// 	}
	// }

	// if(data.initial_orders != "" && data.initial_orders != null){
	// 	if(data.initial_orders == 'Solicited'){
	// 		pdfFieldNames.getRadioGroup("409 6 6").select('Choice1')
	// 	}
	// 	if(data.initial_orders === 'Unsolicite'){
	// 		pdfFieldNames.getRadioGroup("409 6 6").select('Choice2')
	// 	}
	// }


	// if(data.inpersoneVerification != "" && data.inpersoneVerification != null){
	// 	if(data.inpersoneVerification == 'DriversLicence'){
	// 		pdfFieldNames.getRadioGroup("ID").select('Choice1')
	// 	}
	// 	if(data.inpersoneVerification === 'CanadianPassport'){
	// 		pdfFieldNames.getRadioGroup("ID").select('Choice2')
	// 	}
	// 	if(data.inpersoneVerification == 'HealthInsuranceCard'){
	// 		pdfFieldNames.getRadioGroup("ID").select('Choice3')
	// 	}
	// 	if(data.inpersoneVerification === 'other'){
	// 		pdfFieldNames.getRadioGroup("ID").select('Choice4')
	// 	}
	// }
		
	if(data.other != "" && data.other != null){
			pdfFieldNames.getTextField('D Other please specify_2').setText(data.other);
		}

	// if(data.document_number != "" && data.document_number != null){
	// 	pdfFieldNames.getTextField('NUMBER').setText(data.document_number);
	// }

	// if(data.expiry_date != "" && data.expiry_date != null){
	// 	pdfFieldNames.getTextField('year 13').setText(data.expiry_date);
	// }

	// if(data.issuing_jurisdiction != "" && data.issuing_jurisdiction != null){
	// 	pdfFieldNames.getTextField('PLACE OF ISSUE').setText(data.issuing_jurisdiction);
	// }

	// if(data.file_no != "" && data.file_no != null){
	// 	pdfFieldNames.getTextField('Credit_File').setText(data.file_no);
	// }

	// if(data.Canadian_Credit_Bureau != "" && data.Canadian_Credit_Bureau != null){
	// 	pdfFieldNames.getTextField('Credit_Credit_Bureau').setText(data.Canadian_Credit_Bureau);
	// }

	// if(data.pass_fail != "" && data.pass_fail != null){
	// 	pdfFieldNames.getTextField('Credit_Result').setText(data.pass_fail);
	// }

	// if(data.doc_name_type != "" && data.doc_name_type != null){
	// 	pdfFieldNames.getTextField('Dual_Document_Name_1').setText(data.doc_name_type);
	// }

	// if(data.reference_number != "" && data.reference_number != null){
	// 	pdfFieldNames.getTextField('Dual_Ref_Number _1').setText(data.reference_number);
	// }

	// if(data.second_doc_name_type != "" && data.second_doc_name_type != null){
	// 	pdfFieldNames.getTextField('Dual_Document_Name_2').setText(data.second_doc_name_type);
	// }

	// if(data.second_reference_number != "" && data.second_reference_number != null){
	// 	pdfFieldNames.getTextField('Dual_Ref_ Number _2').setText(data.second_reference_number);
	// }
		

	// if(data.name_of_bankAccount != "" && data.name_of_bankAccount != null){
	// 	pdfFieldNames.getTextField('Names on bank account_2').setText(data.name_of_bankAccount);
	// }

	// if(data.institution_number != "" && data.institution_number != null){
	// 	pdfFieldNames.getTextField('Institution_2').setText(data.institution_number);
	// }

	// if(data.transit_number != "" && data.transit_number != null){
	// 	pdfFieldNames.getTextField('Transit409').setText(data.transit_number);
	// }

	// if(data.account_number != "" && data.account_number != null){
	// 	pdfFieldNames.getTextField('Acc309').setText(data.account_number);
	// }

		let ts = Date.now();
		let date_time = new Date(ts);
		let date = date_time.getDate();
		let month = date_time.getMonth() + 1;
		let year = date_time.getFullYear();
		// pdfFieldNames.getTextField('bank_acct_holder_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('account_holder_mrgn_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('ia2_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('ia3_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('ia4_signature_date').setText(year+"/"+month+"/"+date);
		// pdfFieldNames.getTextField('Dual_Verified_Date _2').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('ia_signature_date').setText(year+"/"+month+"/"+date);
		// pdfFieldNames.getTextField('ia2_signature_date 2').setText(year+"/"+month+"/"+date);
		// pdfFieldNames.getTextField('ia3_signature_date 2').setText(year+"/"+month+"/"+date);
		// pdfFieldNames.getTextField('ia4_signature_date 2').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('branch_manager_signature_date').setText(year+"/"+month+"/"+date);
		pdfFieldNames.getTextField('ia_signature_date').setText(year+"/"+month+"/"+date);



	if(data.employmentstatus != "" && data.employmentstatus != null){
		if(data.employmentstatus === 'Employed'){
			pdfFieldNames.getRadioGroup("Employ stat").select('employed')
		}
		if(data.employmentstatus === 'Self-employed'){
			pdfFieldNames.getRadioGroup("Employ stat").select('self-employed')
		}
		if(data.employmentstatus === 'Not Employed'){
			pdfFieldNames.getRadioGroup("Employ stat").select('not employed')
		}
		if(data.employmentstatus === 'Retired'){
			pdfFieldNames.getRadioGroup("Employ stat").select('retired')
		}
		if(data.employmentstatus === 'Student'){
			pdfFieldNames.getRadioGroup("Employ stat").select('student')
		}
		if(data.employmentstatus === 'Other'){
			pdfFieldNames.getRadioGroup("Employ stat").select('other')
		}
	}

	if(data.firstname != "" && data.firstname != null && data.lastname != "" && data.lastname != null){
		pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
	}

	if(data.type_of_business != "" && data.type_of_business != null){
		pdfFieldNames.getTextField('Type of Business').setText(data.type_of_business);
	}

		if(data.address != "" && data.address != null && data.city != "" && data.city != null && data.province != "" && data.province != null && data.postalcode != "" && data.postalcode != null){
		pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
	}

	if(data.job_title != "" && data.job_title != null){
		pdfFieldNames.getTextField('Occupation').setText(data.job_title);
	}

	if(data.years_with_employer != "" && data.years_with_employer != null){
		pdfFieldNames.getTextField('Years with employer').setText(data.years_with_employer);
	}

	if(data.current_number_of_dependent != "" && data.current_number_of_dependent != null){
		pdfFieldNames.getTextField('Number of Dependents').setText(data.current_number_of_dependent);
	}

	if(data.income_from_all_sources != "" && data.income_from_all_sources != null){
		pdfFieldNames.getTextField('AAIS').setText(data.income_from_all_sources);
	}





	if(data.Spouse_employmentstatus != "" && data.Spouse_employmentstatus != null){
		if(data.Spouse_employmentstatus === 'Employed'){
			pdfFieldNames.getRadioGroup("Spouse employ status").select('Choice1')
		}
		if(data.Spouse_employmentstatus === 'Self-employed'){
			pdfFieldNames.getRadioGroup("Spouse employ status").select('Choice2')
		}
		if(data.Spouse_employmentstatus === 'Not Employed'){
			pdfFieldNames.getRadioGroup("Spouse employ status").select('Choice3')
		}
		if(data.Spouse_employmentstatus === 'Retired'){
			pdfFieldNames.getRadioGroup("Spouse employ status").select('Choice4')
		}
		if(data.Spouse_employmentstatus === 'Student'){
			pdfFieldNames.getRadioGroup("Spouse employ status").select('Choice5')
		}
		if(data.Spouse_employmentstatus === 'Other'){
			pdfFieldNames.getRadioGroup("Spouse employ status").select('Choice6')
		}
	}

	if(data.firstname != "" && data.firstname != null && data.lastname != "" && data.lastname != null){
		pdfFieldNames.getTextField('Spouse employ').setText(data.firstname+" "+data.lastname);
	}

	if(data.Spouse_type_of_business != "" && data.Spouse_type_of_business != null){
		pdfFieldNames.getTextField('Spouse buss').setText(data.Spouse_type_of_business);
	}

	if(data.Spouse_employerAddress != "" && data.Spouse_employerAddress != null){
		pdfFieldNames.getTextField('Spouse buss address').setText(data.Spouse_employerAddress);
	}

	if(data.Spouse_job_title != "" && data.Spouse_job_title != null){
		pdfFieldNames.getTextField('Spouse Occupation').setText(data.Spouse_job_title);
	}

	if(data.Spouse_years_with_employer != "" && data.Spouse_years_with_employer != null){
		pdfFieldNames.getTextField('Spouse Years with employer').setText(data.Spouse_years_with_employer);
	}

	if(data.Spouse_income_from_all_sources != "" && data.Spouse_income_from_all_sources != null){
		pdfFieldNames.getTextField('Spouse ann inc').setText(data.Spouse_income_from_all_sources);
	}

	if(data.Spouse_income_from_all_sources != "" && data.Spouse_income_from_all_sources != null){
		pdfFieldNames.getTextField('Spouse ann inc').setText(data.Spouse_income_from_all_sources);
	}



	if(data.Purpose_of_Account != "" && data.Purpose_of_Account != null){
			pdfFieldNames.getTextField('Purp1').setText(data.Purpose_of_Account);
		}

	if(data.Purpose_of_Account_other != "" && data.Purpose_of_Account_other != null){
			pdfFieldNames.getTextField('Purp1').setText(data.Purpose_of_Account_other);
		}


	if(data.time_horizon != "" && data.time_horizon != null){
		if(data.time_horizon == '<3'){
			pdfFieldNames.getCheckBox('TH1_3y').check();
		}
		if(data.time_horizon == '3-7'){
			pdfFieldNames.getCheckBox('TH1_37y').check();
		}
		if(data.time_horizon == '>7'){
			pdfFieldNames.getCheckBox('TH1_7y').check();
		}
	}

	// if(data.time_horizon != "" && data.time_horizon != null){
	// 		pdfFieldNames.getTextField('TH1').setText(data.time_horizon);
	// 	}

	if(data.Cash_Equiv != "" && data.Cash_Equiv != null){
			pdfFieldNames.getTextField('CE1').setText(data.Cash_Equiv);
		}

	if(data.income_investment_objectives != "" && data.income_investment_objectives != null){
			pdfFieldNames.getTextField('Inc1').setText(data.income_investment_objectives);
		}

	if(data.Growth_investment_objectives != "" && data.Growth_investment_objectives != null){
			pdfFieldNames.getTextField('Gr1').setText(data.Growth_investment_objectives);
		}

	if(data.Speculation_investment_objectives != "" && data.Speculation_investment_objectives != null){
			pdfFieldNames.getTextField('Spec1').setText(data.Speculation_investment_objectives);
		}

	if(data.low_risk_tolerance != "" && data.low_risk_tolerance != null){
			pdfFieldNames.getCheckBox('low1').check();
		}

	if(data.med_risk_tolerance != "" && data.med_risk_tolerance != null){
			pdfFieldNames.getCheckBox('med1').check();
		}

	if(data.high_risk_tolerance != "" && data.high_risk_tolerance != null){
			pdfFieldNames.getCheckBox('high1').check();
		}

	if(data.low_risk_capacity != "" && data.low_risk_capacity != null){
			pdfFieldNames.getCheckBox('Risk_Capacity_Low _1').check();
		}

	if(data.med_risk_capacity != "" && data.med_risk_capacity != null){
			pdfFieldNames.getCheckBox('Risk_Capacity_Medium_1').check();
		}

	if(data.high_risk_capacity != "" && data.high_risk_capacity != null){
			pdfFieldNames.getCheckBox('Risk_Capacity_High_1').check();
		}

	// if(data.fee_stuctured != "" && data.fee_stuctured != null){
	// 		if(data.fee_stuctured === "")
	// 		pdfFieldNames.getDropdown('feestr1').select(data.fee_stuctured);
	// 	}

	// if(data.addons != "" && data.addons != null){
	// 		pdfFieldNames.getTextField('Add1').setText(data.addons);
	// 	}


	if(data.source_of_funds != "" && data.source_of_funds != null){
		// if(data.source_of_funds_other === ""){
			pdfFieldNames.getTextField('source1').setText(data.source_of_funds);
		}

	if(data.source_of_funds_other != "" && data.source_of_funds_other != null){
			pdfFieldNames.getTextField('source1').setText(data.source_of_funds_other);
		}


	if(data.advisor_code != "" && data.advisor_code != null){
			pdfFieldNames.getTextField('advcode1').setText(data.advisor_code);
		}
		console.log("still processing...")
		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/kycUpdatemakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from invite_advisor where client_email=? and advisor_email=?";
	connection.query(query,[user.email,user.advisor_email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].client_email !=user.email || results[0].advisor_email != user.advisor_email){
				console.log("error 1")
				return res.status(401).json({message: "Incorrect Username or Password"});

			}else if(results[0].client_email === user.email || results[0].advisor_email === user.advisor_email){


				const data = {
					id: results[0].client_id,
					advisorfirstname: results[0].advisor_fname,
					advisorlastname: results[0].advisor_lname,
					firstname: results[0].client_fname,
					lastname: results[0].client_lname,
					contactNumber: results[0].client_contactNumber,
					dob: results[0].client_dob,
					email: results[0].client_email,
					marital_status: results[0].client_marital_status,
					address: results[0].client_address,
					postalcode: results[0].client_postalcode,
					city: results[0].client_city,
					province: results[0].client_province,
					email: results[0].client_email,
					// total_income: results[0].client_total_income,
					// total_investments: results[0].client_total_investments,
					// total_debt: results[0].client_total_debt,
					// total_expenses: results[0].client_total_expenses,
					Spouse_is: results[0].client_spouse_is,
					partner_firstname: results[0].client_partner_fname,
					partner_lastname: results[0].client_partner_lname,
					partner_dob: results[0].client_partner_dob,
					childone_name: results[0].client_childone_name,
					childone_dob: results[0].client_childone_dob,
					childtwo_name: results[0].client_childtwo_name,
					childtwo_dob: results[0].client_childtwo_dob,
					childthree_name: results[0].client_childthree_name,
					childthree_dob: results[0].client_childthree_dob,
					childfourth_name: results[0].client_childfourth_name,
					childfourth_dob: results[0].client_childfourth_dob,
					childfifth_name: results[0].client_childfifth_name,
					childfifth_dob: results[0].client_childfifth_dob,
					childsixth_name: results[0].client_childsixth_name,
					childsixth_dob: results[0].client_childsixth_dob,
					childseventh_name: results[0].client_childseventh_name,
					childseventh_dob: results[0].client_childseventh_dob,
					work_phone: results[0].client_work_phone,
					// secondary_email: results[0].secondary_email,
					// profile_img: results[0].profile_img,
					total_fixed_assets: results[0].client_total_fixed_assets,
					total_investments: results[0].client_total_investments,
					reporting_insider: results[0].client_reporting_insider,
					reporting_insider_ifyes: results[0].client_reporting_insider_ifyes,
					significant_shareholder: results[0].client_significant_shareholder,
					significant_shareholder_ifyes: results[0].client_significant_shareholder_ifyes,
					authority_over_the_account: results[0].client_authority_over_the_account,
					authority_over_the_account_ifyes: results[0].client_authority_over_the_account_ifyes,
					financial_interest: results[0].client_financial_interest,
					financial_interest_ifyes: results[0].client_financial_interest_ifyes,
					guarantee_the_accounts: results[0].client_guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].client_guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].client_member_of_your_family,
					member_of_your_family_ifyes: results[0].client_member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].client_advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].client_advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].client_trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].client_trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].client_have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].client_have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].client_foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].client_domestic_politically_exposed_person,
					head_of_international_organization: results[0].client_head_of_international_organization,
					if_yes: results[0].client_if_yes,
					newclient: results[0].client_newclient,
					repaper: results[0].client_repaper,
					addserviceoraccount: results[0].client_addserviceoraccount,
					iachange: results[0].client_iachange,
					kycupdate: results[0].client_kycupdate,
					ncaflanguage: results[0].client_ncaflanguage,
			    	clientId:results[0].client_clientId,
				    bestDescribesYou:results[0].client_bestDescribesYou,
				    yearsExperience:results[0].client_yearsExperience,
				    moneyMarketInstruments:results[0].client_moneyMarketInstruments,
				    gics:results[0].client_gics,
				    bondsOrdebentures:results[0].client_bondsOrdebentures,
				    commonshare:results[0].client_commonshare,
				    nonconvertiblePreferredShares:results[0].client_nonconvertiblePreferredShares,
				    Warrents:results[0].client_Warrents,
				    TrustUnits:results[0].client_TrustUnits,
				    MutualFunds:results[0].client_MutualFunds,
				    ConvertiblePreferredShares:results[0].client_ConvertiblePreferredShares,
				    flowThroughShares:results[0].client_flowThroughShares,
				    ExchangeTradedFunds:results[0].client_ExchangeTradedFunds,
				    options:results[0].client_options,
				    privatePlacements:results[0].client_privatePlacements,
				    newIssuesIPOs:results[0].client_newIssuesIPOs,
				    foreignExchanges:results[0].client_foreignExchanges,
				    structuredProductsHedgeFunds:results[0].client_structuredProductsHedgeFunds,
				    LeveragedETFsorInverseETFs:results[0].client_LeveragedETFsorInverseETFs,
				    					Beneficial_Ownership: results[0].client_Beneficial_Ownership,
					Security_Holder_Materials: results[0].client_Security_Holder_Materials,
					iAPW_Affilitates: results[0].client_iAPW_Affilitates,
					Disclosure_Regarding_Sharing: results[0].client_Disclosure_Regarding_Sharing,
					Verification_of_Identity: results[0].client_Verification_of_Identity,
					Known_Your_Client: results[0].client_Known_Your_Client,
					face_to_face: results[0].client_face_to_face,
					were_you_introduced: results[0].client_were_you_introduced,
					IA_registered: results[0].client_IA_registered,
					Referral_Account: results[0].client_Referral_Account,
					Initial_Proposed: results[0].client_Initial_Proposed,
					initial_orders: results[0].client_initial_orders,
					inpersoneVerification: results[0].client_inpersoneVerification,
					other: results[0].client_other,
					document_number: results[0].client_document_number,
					expiry_date: results[0].client_expiry_date,
					issuing_jurisdiction: results[0].client_issuing_jurisdiction,
					file_no: results[0].client_file_no,
					Canadian_Credit_Bureau: results[0].client_Canadian_Credit_Bureau,
					pass_fail: results[0].client_pass_fail,
					doc_name_type: results[0].client_doc_name_type,
					reference_number: results[0].client_reference_number,
					second_doc_name_type: results[0].client_second_doc_name_type,
					second_reference_number: results[0].client_second_reference_number,
					name_of_bankAccount: results[0].client_name_of_bankAccount,
					institution_number: results[0].client_institution_number,
					transit_number: results[0].client_transit_number,
					account_number: results[0].client_account_number,
					employmentstatus: results[0].client_employmentstatus,
					type_of_business: results[0].client_type_of_business,
					job_title: results[0].client_job_title,
					years_with_employer: results[0].client_years_with_employer,
					current_number_of_dependent: results[0].client_current_number_of_dependent,
					income_from_all_sources: results[0].client_income_from_all_sources,
					Spouse_employmentstatus: results[0].client_Spouse_employmentstatus,
					Spouse_type_of_business: results[0].client_Spouse_type_of_business,
					Spouse_employerAddress: results[0].client_Spouse_employerAddress,
					Spouse_job_title: results[0].client_Spouse_job_title,
					Spouse_years_with_employer: results[0].client_Spouse_years_with_employer,
					Spouse_income_from_all_sources: results[0].client_Spouse_income_from_all_sources,



					Purpose_of_Account: results[0].client_Purpose_of_Account,
					Purpose_of_Account_other: results[0].client_Purpose_of_Account_other,
					time_horizon: results[0].client_time_horizon,
					Cash_Equiv: results[0].client_Cash_Equiv,
					income_investment_objectives: results[0].client_income_investment_objectives,
					Growth_investment_objectives: results[0].client_Growth_investment_objectives,
					Speculation_investment_objectives: results[0].client_Speculation_investment_objectives,
					low_risk_tolerance: results[0].client_low_risk_tolerance,
					med_risk_tolerance: results[0].client_med_risk_tolerance,
					high_risk_tolerance: results[0].client_high_risk_tolerance,
					low_risk_capacity: results[0].client_low_risk_capacity,
					med_risk_capacity: results[0].client_med_risk_capacity,
					high_risk_capacity: results[0].client_high_risk_capacity,
					fee_stuctured: results[0].client_fee_stuctured,
					addons: results[0].client_addons,
					source_of_funds: results[0].client_source_of_funds,
					source_of_funds_other: results[0].client_source_of_funds_other,
					advisor_code: results[0].client_advisor_code,
					authority_over_another_iAPW: results[0].authority_over_another_iAPW,
					authority_over_another_iAPW_ifyes: results[0].authority_over_another_iAPW_ifyes,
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
				console.log("processing..")
				kycUpdatecreatePDF('../nxtbcndd/pdfs/KYC_Update/KYC_Update.pdf','../nxtbcndd/pdfs/KYC_Update/KYC_Update_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				console.log("error 2")
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
				console.log("error 3")
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});


async function preAuthorizationFormPaccreatePDF(input, output, data) {
	try{
		const pdfDoc = await PDFDocument.load(await readFile(input))
		const fieldNames = pdfDoc.getForm().getFields().map((f)=>f.getName());
		console.log(fieldNames);
		const pdfFieldNames = pdfDoc.getForm();
		pdfFieldNames.getTextField('Client name').setText(data.firstname+" "+data.lastname);
		// pdfFieldNames.getTextField('account_holder_first_name').setText(data.firstname);
		// pdfFieldNames.getTextField('Adresse').setText(data.address);
		// pdfFieldNames.getTextField('Code postal').setText(data.postalcode);
		// pdfFieldNames.getTextField('account_holder_DOB').setText(data.dob);
		// pdfFieldNames.getTextField('Ville').setText(data.city);
		// pdfFieldNames.getTextField('Prov').setText(data.province);
		// pdfFieldNames.getTextField('Pays').setText('Canada');
		// pdfFieldNames.getTextField('E-mail').setText(data.email);

		
		// let ts = Date.now();
		// let date_time = new Date(ts);
		// let date = date_time.getDate();
		// let month = date_time.getMonth() + 1;
		// let year = date_time.getFullYear();
		// pdfFieldNames.getTextField('account_holder_signature_date').setText(year+"/"+month+"/"+date);


		// if(data.marital_status == 'Single'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('single');
		// }
		// if(data.marital_status == 'Married'){
		// 	pdfFieldNames.getRadioGroup('Mar status').select('married');
		// }
		// pdfFieldNames.getTextField('Courriel').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		// pdfFieldNames.getTextField('city').setText(data.city);
		// pdfFieldNames.getTextField('Prov 2b').setText(data.province);
		// pdfFieldNames.getTextField('Country').setText('Canada');
		// pdfFieldNames.getTextField('Post code').setText(data.postalcode);
		// pdfFieldNames.getCheckBox('Citizenship 1').check();
		// pdfFieldNames.getCheckBox('New client').check();
		// pdfFieldNames.getTextField('Employer Name and Address').setText(data.firstname+" "+data.lastname);
		// pdfFieldNames.getTextField('Phone').setText(data.contactNumber);
		// pdfFieldNames.getTextField('Phone 2').setText(data.work_phone);
		// pdfFieldNames.getTextField('Employ address').setText(data.address+","+data.city+","+data.province+","+data.postalcode+",Canada");
		pdfFieldNames.getTextField('Name of spouse').setText(data.partner_name);
		// pdfFieldNames.getTextField('Spouse DOB').setText(data.partner_dob);
		// const estimate_total_networth = parseInt(data.total_investments) + parseInt(data.total_fixed_assets);
		// pdfFieldNames.getTextField('Cash and securities less loans outstanding against securities').setText(String(data.total_investments));
		// pdfFieldNames.getTextField('Estimated Total Net Worth').setText(String(data.total_fixed_assets));
		// pdfFieldNames.getTextField('Est Liquid + Est Fixed').setText(String(estimate_total_networth));
		// if(data.reporting_insider == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice1')
		// }
		// if(data.reporting_insider == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B report insider").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B stock symbol').setText(data.reporting_insider_ifyes);

		// if(data.significant_shareholder == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice1')
		// }
		// if(data.significant_shareholder == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B part of group").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B group name').setText(data.significant_shareholder_ifyes);

		// if(data.authority_over_the_account == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice1')
		// }
		// if(data.authority_over_the_account == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authorize").select('Choice2')
		// }
		// pdfFieldNames.getTextField('2A').setText(data.authority_over_the_account_ifyes);

		// if(data.financial_interest == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice1')
		// }
		// if(data.financial_interest == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B authority").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 1 b').setText(data.financial_interest_ifyes);

		// if(data.guarantee_the_accounts == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice1')
		// }
		// if(data.guarantee_the_accounts == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B interest").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B authority').setText(data.guarantee_the_accounts_ifyes);

		// if(data.member_of_your_family == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice1')
		// }
		// if(data.member_of_your_family == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B guarintee").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B guarintee').setText(data.member_of_your_family_ifyes);

		// if(data.advisor_have_direct_or_indirect_interestrate == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice1')
		// }
		// if(data.advisor_have_direct_or_indirect_interestrate == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B member of").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B member of').setText(data.advisor_have_direct_or_indirect_interestrate_ifyes);

		// if(data.trade_or_intend_to_trade == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice1')
		// }
		// if(data.trade_or_intend_to_trade == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B invest advisor").select('Choice2')
		// }
		// pdfFieldNames.getTextField('Sec B invest advisor').setText(data.trade_or_intend_to_trade_ifyes);

		// if(data.have_any_other_accounts_with_us == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice1')
		// }
		// if(data.have_any_other_accounts_with_us == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other accounts").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 AN').setText(data.have_any_other_accounts_with_us_ifyes);

		// if(data.foreign_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice1')
		// }
		// if(data.foreign_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B borrow").select('Choice2')
		// }

		// if(data.domestic_politically_exposed_person == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice1')
		// }
		// if(data.domestic_politically_exposed_person == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B exposed").select('Choice2')
		// }

		// if(data.head_of_international_organization == 'yes'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice1')
		// }
		// if(data.head_of_international_organization == 'no'){
		// 	pdfFieldNames.getRadioGroup("section B other firms").select('Choice2')
		// }
		// pdfFieldNames.getTextField('409 2 why').setText(data.if_yes);

		const pdfBytes = await pdfDoc.save();
		await writeFile(output, pdfBytes);
		console.log('PDF Created...');

	}catch(err){
		console.log(err)
	}
}




router.post("/preAuthorizedTransactionFormPacmakepdf",(req,res)=>{
	// console.log("fgfgfgfgfgffgfgffgfg")
		const user = req.body;
		console.log('dddaattaaaa'+user.email);
		// const email = "sonidhruvit1000@gmail.com"
	// console.log("userData");
	// console.log(user);
	query = "select * from client_user where email=?";
	connection.query(query,[user.email], (err,results)=>{
		if(!err){
			if(results.length <= 0 || results[0].email !=user.email){
				return res.status(401).json({message: "Incorrect Username or Password"});
			}else if(results[0].email === user.email){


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
					total_fixed_assets: results[0].total_fixed_assets,
					total_investments: results[0].total_investments,
					reporting_insider: results[0].reporting_insider,
					reporting_insider_ifyes: results[0].reporting_insider_ifyes,
					significant_shareholder: results[0].significant_shareholder,
					significant_shareholder_ifyes: results[0].significant_shareholder_ifyes,
					authority_over_the_account: results[0].authority_over_the_account,
					authority_over_the_account_ifyes: results[0].authority_over_the_account_ifyes,
					financial_interest: results[0].financial_interest,
					financial_interest_ifyes: results[0].financial_interest_ifyes,
					guarantee_the_accounts: results[0].guarantee_the_accounts,
					guarantee_the_accounts_ifyes: results[0].guarantee_the_accounts_ifyes,
					member_of_your_family: results[0].member_of_your_family,
					member_of_your_family_ifyes: results[0].member_of_your_family_ifyes,
					advisor_have_direct_or_indirect_interestrate: results[0].advisor_have_direct_or_indirect_interestrate,
					advisor_have_direct_or_indirect_interestrate_ifyes: results[0].advisor_have_direct_or_indirect_interestrate_ifyes,
					trade_or_intend_to_trade: results[0].trade_or_intend_to_trade,
					trade_or_intend_to_trade_ifyes: results[0].trade_or_intend_to_trade_ifyes,
					have_any_other_accounts_with_us: results[0].have_any_other_accounts_with_us,
					have_any_other_accounts_with_us_ifyes: results[0].have_any_other_accounts_with_us_ifyes,
					foreign_politically_exposed_person: results[0].foreign_politically_exposed_person,
					domestic_politically_exposed_person: results[0].domestic_politically_exposed_person,
					head_of_international_organization: results[0].head_of_international_organization,
					if_yes: results[0].if_yes,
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

				preAuthorizationFormPaccreatePDF('../nxtbcndd/pdfs/Pre-Authorized_Transaction_Form_PAC_EN/Pre-Authorized_Transaction_Form_PAC_EN (1).pdf','../nxtbcndd/pdfs/Pre-Authorized_Transaction_Form_PAC_EN/Pre-Authorized_Transaction_Form_PAC_EN_'+user.email+'.pdf',data);

				// console.log(response);
				// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
				// res.status(200).json({token: data});
				res.status(200).json({token: "Done"});
				// res.redirect('/sendfile');



			}else{
				return res.status(400).json({message: "Something went Wrong"});
			}
		}else{
			return res.status(500).json(err);
		}
	});
	// res.render('advisor_login');
});


	// query = "select realestate_id,email_id,realestate_type,realestate_details,realestate_value,selected_currency,outstanding_mortgage,amortization_period from client_realEstate where email_id=?";
	// connection.query(query,[user.email], (err,results)=>{
	// 	if(!err){
	// 		if(results.length <= 0 || results[0].email_id !=user.email){
	// 			return res.status(401).json({message: "Incorrect Username or Password"});
	// 		}else if(results[0].email_id === user.email){


	// 			const response = {
	// 				realestate_id: results[0].realestate_id,
	// 				email_id: results[0].email_id,
	// 				realestate_type: results[0].realestate_type,
	// 				realestate_details: results[0].realestate_details,
	// 				realestate_value: results[0].realestate_value,
	// 				selected_currency: results[0].selected_currency,
	// 			}
	// 			console.log(response);
	// 			// const accessToken = jwt.sign(response,process.env.ACCESS_TOKEN,{expiresIn: '7d'})
	// 			res.status(200).json({token: results});
	// 		}else{
	// 			return res.status(400).json({message: "Something went Wrong"});
	// 		}
	// 	}else{
	// 		return res.status(500).json(err);
	// 	}
	// });

// router.post('/sendfile', (req, res) => {
// 	// let message = req.flash('username');
// 	// console.log(message);
// 	const user = req.body;
// 	console.log("file send"+user.email)
//     const filePath = `${__dirname}/../PlanStreamer_`+user.email+`.pdf`;

//     fs.readFile(filePath, (err, file) => {
//         if (err) {
//             console.log(err);
//             return res.status(500).send('Could not download file');
//         }

//         res.setHeader('Content-Type', 'application/pdf');
//         res.setHeader('Content-Disposition', 'inline; filename="PlanStreamer.pdf"');

//         res.send(file);
//     });
// });



module.exports = router;