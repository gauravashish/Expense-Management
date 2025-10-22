using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace ExpenseWebAPI.Models
{
    public class ExpenseTransaction
    {
        public int HeaderID { get; set; }
        public int SubHeaderID { get; set; }
        public int UserID { get; set; }
        public int TranID { get; set; }
        public DateTime ExpenseDate { get; set; }
        public float Amount { get; set; }
        public string Description { get; set; }
    }
}