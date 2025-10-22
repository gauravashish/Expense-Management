using System;
using System.Data;
using System.Data.SqlClient;
using System.Configuration;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using ExpenseWebAPI.Models;
using System.Net.Http;
using System.Web.Http;
using System.Web.Http.Cors;
using Newtonsoft.Json.Serialization;
namespace ExpenseWebAPI.Controllers
{
     [EnableCorsAttribute("*", "*", "*")]
    public class ExpHeaderController : ApiController
    {
        [HttpGet]
        [Route("api/ExpHeader/GetHeaderList")]
         public List<ExpHeader> GetHeaderList()
         {
             
            List<ExpHeader> hdrlist = null;
            DataSet ds = new DataSet();
             SqlConnection myconnection = new SqlConnection();
             myconnection.ConnectionString = ConfigurationManager.ConnectionStrings["ExpenseCon"].ToString();
             SqlCommand cmd = new SqlCommand("USP_GetAllExpenseHeaders", myconnection);
             cmd.CommandType = CommandType.StoredProcedure;
             myconnection.Open();
             SqlDataAdapter da = new SqlDataAdapter();
             da.SelectCommand = cmd;
             da.Fill(ds);
             myconnection.Close();
             hdrlist = new List<ExpHeader>();
             for (int i = 0; i < ds.Tables[0].Rows.Count; i++)
             {
                 ExpHeader ExpObj = new ExpHeader();
                 ExpObj.HeaderID = Convert.ToInt32(ds.Tables[0].Rows[i]["HeaderID"].ToString());
                 ExpObj.Header_Desc = ds.Tables[0].Rows[i]["Header_Desc"].ToString();
                 hdrlist.Add(ExpObj);
             }
             return hdrlist;
             
             

         }
        [HttpGet]
        public List<ExpSubHeader> GetSubHeaderList(int ID)
        {
            List<ExpSubHeader> Subhdrlist = null;
            SqlConnection myconnection = new SqlConnection();
            myconnection.ConnectionString = ConfigurationManager.ConnectionStrings["ExpenseCon"].ToString();
            SqlCommand cmd = new SqlCommand("USP_GETSUBHEADERBYHEADERID", myconnection);
            cmd.CommandType = CommandType.StoredProcedure;
            cmd.Parameters.AddWithValue("@HEADERID", ID);
            myconnection.Open();
            SqlDataAdapter da = new SqlDataAdapter();
            da.SelectCommand = cmd;
            DataSet ds = new DataSet();
            da.Fill(ds);
            myconnection.Close();
            Subhdrlist = new List<ExpSubHeader>();
            for (int i = 0; i < ds.Tables[0].Rows.Count; i++)
            {
                ExpSubHeader ExpSObj = new ExpSubHeader();
                ExpSObj.SubHeaderID = Int32.Parse(ds.Tables[0].Rows[i]["SubHeaderID"].ToString());
                ExpSObj.Header_Desc = ds.Tables[0].Rows[i]["Header_Desc"].ToString();
                Subhdrlist.Add(ExpSObj);
            }
            return Subhdrlist;
            
        }
         [HttpPost]
         [Route("api/ExpHeader/PostExpenseTran")]
        public HttpResponseMessage InsertExpenseTransaction([FromBody] ExpenseTransaction objExpTran)
        {
            
            if ((objExpTran.HeaderID != 0) && (objExpTran.SubHeaderID != 0) && (objExpTran.UserID != 0) && (objExpTran.Amount != '0'))
            {
                SqlConnection myconnection = new SqlConnection();
                myconnection.ConnectionString = ConfigurationManager.ConnectionStrings["ExpenseCon"].ToString();
                SqlCommand cmd = new SqlCommand("USP_InsertExpenseTran", myconnection);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@HEADERID", objExpTran.HeaderID);
                cmd.Parameters.AddWithValue("@SubHeaderID", objExpTran.SubHeaderID);
                cmd.Parameters.AddWithValue("@ExpenseDate", objExpTran.ExpenseDate);
                cmd.Parameters.AddWithValue("@UserID", objExpTran.UserID);
                cmd.Parameters.AddWithValue("@Amount", objExpTran.Amount);
                cmd.Parameters.AddWithValue("@Desc", objExpTran.Description);
                myconnection.Open();
                int rowinserted = cmd.ExecuteNonQuery();
                myconnection.Close();
                return Request.CreateResponse(HttpStatusCode.OK,"Record Added Successfully");
            }
            else
            {
                return Request.CreateResponse(HttpStatusCode.BadRequest);
            }
        }
         [HttpPut]
         [Route("api/ExpHeader/PutExpenseTran")]
         public HttpResponseMessage EditExpenseDetails(int TranID,[FromBody] ExpenseTransaction objExpTran )
         {
             if ((objExpTran.HeaderID != 0) && (objExpTran.SubHeaderID != 0) && (objExpTran.UserID != 0) && (objExpTran.Amount != '0'))
             {
                 SqlConnection myconnection = new SqlConnection();
                 myconnection.ConnectionString = ConfigurationManager.ConnectionStrings["ExpenseCon"].ToString();
                 SqlCommand cmd = new SqlCommand("USP_UpdateExpenseDetails", myconnection);
                 cmd.CommandType = CommandType.StoredProcedure;
                 cmd.Parameters.AddWithValue("@HEADERID", objExpTran.HeaderID);
                 cmd.Parameters.AddWithValue("@SubHeaderID", objExpTran.SubHeaderID);
                 cmd.Parameters.AddWithValue("@ExpenseDate", objExpTran.ExpenseDate);
                 cmd.Parameters.AddWithValue("@UserID", objExpTran.UserID);
                 cmd.Parameters.AddWithValue("@Amount", objExpTran.Amount);
                 cmd.Parameters.AddWithValue("@Desc", objExpTran.Description);
                 cmd.Parameters.AddWithValue("@TranID", objExpTran.TranID);
                 myconnection.Open();
                 int rowinserted = cmd.ExecuteNonQuery();
                 myconnection.Close();
                 return Request.CreateResponse(HttpStatusCode.OK, "Record Updaed Successfully");
             }
             else
             {
                 return Request.CreateResponse(HttpStatusCode.BadRequest);
             }
         }
          [HttpGet]
          [Route("api/ExpHeader/GetExpense")]
         public HttpResponseMessage GetExpenseDetails()
         {
             List<ExpenseDetails> Expenselist = null;
             SqlConnection myconnection = new SqlConnection();
             myconnection.ConnectionString = ConfigurationManager.ConnectionStrings["ExpenseCon"].ToString();
             SqlCommand cmd = new SqlCommand("USP_GetExpenseDetails", myconnection);
             cmd.CommandType = CommandType.StoredProcedure;
             myconnection.Open();
             SqlDataAdapter da = new SqlDataAdapter();
             da.SelectCommand = cmd;
             DataSet ds = new DataSet();
             da.Fill(ds);
             myconnection.Close();
             Expenselist = new List<ExpenseDetails>();
             if (ds.Tables[0].Rows.Count > 0)
             {
                 for (int i = 0; i < ds.Tables[0].Rows.Count; i++)
                 {
                     ExpenseDetails ObjExpDet = new ExpenseDetails();
                     ObjExpDet.TranID = Convert.ToInt32(ds.Tables[0].Rows[i]["TranID"].ToString());
                     ObjExpDet.ExpenseDate = Convert.ToDateTime(ds.Tables[0].Rows[i]["ExpenseDate"].ToString());
                     ObjExpDet.Header_Desc = ds.Tables[0].Rows[i]["Header_Desc"].ToString();
                     ObjExpDet.SubHeader_Desc = ds.Tables[0].Rows[i]["SubHeader_Desc"].ToString();
                     ObjExpDet.amount = float.Parse(ds.Tables[0].Rows[i]["Amount"].ToString());
                     Expenselist.Add(ObjExpDet);
                 }
                 HttpResponseMessage response = Request.CreateResponse(HttpStatusCode.OK, Expenselist);
                 return response;
             }
             else
             {
                 return Request.CreateResponse(HttpStatusCode.BadRequest, "No Data Found");
             }
                         
         }
          [HttpGet]
          [Route("api/ExpHeader/GetExpenseByTranID")]
          public HttpResponseMessage GetExpenseDetailsByTranID(int TranID)
          {
              List<ExpenseDetails> Expenselist = null;
              SqlConnection myconnection = new SqlConnection();
              myconnection.ConnectionString = ConfigurationManager.ConnectionStrings["ExpenseCon"].ToString();
              SqlCommand cmd = new SqlCommand("USP_GetExpenseDetailsByTranID", myconnection);
              cmd.CommandType = CommandType.StoredProcedure;
              cmd.Parameters.AddWithValue("@TranID", TranID);
              cmd.CommandType = CommandType.StoredProcedure;
              myconnection.Open();
              SqlDataAdapter da = new SqlDataAdapter();
              da.SelectCommand = cmd;
              DataSet ds = new DataSet();
              da.Fill(ds);
              myconnection.Close();
              Expenselist = new List<ExpenseDetails>();
              if (ds.Tables[0].Rows.Count > 0)
              {
                  for (int i = 0; i < ds.Tables[0].Rows.Count; i++)
                  {
                      ExpenseDetails ObjExpDet = new ExpenseDetails();
                      ObjExpDet.TranID = Convert.ToInt32(ds.Tables[0].Rows[i]["TranID"].ToString());
                      ObjExpDet.ExpenseDate = Convert.ToDateTime(ds.Tables[0].Rows[i]["ExpenseDate"].ToString());
                      ObjExpDet.Header_Desc = ds.Tables[0].Rows[i]["Header_Desc"].ToString();
                      ObjExpDet.SubHeader_Desc = ds.Tables[0].Rows[i]["SubHeader_Desc"].ToString();
                      ObjExpDet.amount = float.Parse(ds.Tables[0].Rows[i]["Amount"].ToString());
                      Expenselist.Add(ObjExpDet);
                  }
                  HttpResponseMessage response = Request.CreateResponse(HttpStatusCode.OK, Expenselist);
                  return response;
              }
              else
              {
                  return Request.CreateResponse(HttpStatusCode.BadRequest, "No Data Found");
              }

          }
         [HttpDelete]
         public HttpResponseMessage DeleteExpense(int id)
          {
              
              try
              {
                  if (id <= 0)
                  {
                      Request.CreateResponse(HttpStatusCode.BadRequest,"No suchn expense Id");
                  }
                  else
                  {
                      SqlConnection myconnection = new SqlConnection();
                      myconnection.ConnectionString = ConfigurationManager.ConnectionStrings["ExpenseCon"].ToString();
                      SqlCommand cmd = new SqlCommand("USP_DeleteExpense", myconnection);
                      cmd.CommandType = CommandType.StoredProcedure;
                      cmd.Parameters.AddWithValue("@tranID", id);
                      myconnection.Open();
                      SqlDataAdapter da = new SqlDataAdapter();
                      da.SelectCommand = cmd;
                      DataSet ds = new DataSet();
                      da.Fill(ds);
                      myconnection.Close();
                      HttpResponseMessage response = Request.CreateResponse(HttpStatusCode.OK, "Deleted Successfully");
                      return response;
                  }
                 
              }
              catch (Exception)
              {

                  return Request.CreateResponse(HttpStatusCode.BadRequest, "Error");
              }

              return Request.CreateResponse(HttpStatusCode.BadRequest, "Error");
                           
          }
    }
}
