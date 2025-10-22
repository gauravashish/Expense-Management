using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace ExpenseWebAPI.Models
{
    public class ExpenseDetails
    {
        public DateTime ExpenseDate { get; set; }
        public string Header_Desc {get; set;}
        public string SubHeader_Desc {get;set;}
        public float amount{get;set;}
        public int TranID { get; set; }
    }
}