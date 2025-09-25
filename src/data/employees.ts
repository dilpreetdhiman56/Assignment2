export interface Employee {
  ID: number;
  Name: string;
  Position: string;
  Department: string;
  Email: string;
  Phone: string;
  BranchId: number;
}

export const employees: Employee[] =
[
  {
    ID: 1,
    Name: "Alice Johnson",
    Position: "Branch Manager",
    Department: "Management",
    Email: "alice.johnson@pixell-river.com",
    Phone: "604-555-0148",
    BranchId: 1
  },
  {
    ID: 2,
    Name: "Amandeep Singh",
    Position: "Customer Service Representative",
    Department: "Customer Service",
    Email: "amandeep.singh@pixell-river.com",
    Phone: "780-555-0172",
    BranchId: 2
  },
  {
    ID: 3,
    Name: "Maria Garcia",
    Position: "Loan Officer",
    Department: "Loans",
    Email: "maria.garcia@pixell-river.com",
    Phone: "204-555-0193",
    BranchId: 3
  },
  {
    ID: 4,
    Name: "James Wilson",
    Position: "IT Support Specialist",
    Department: "IT",
    Email: "james.wilson@pixell-river.com",
    Phone: "604-555-0134",
    BranchId: 1
  },
  {
    ID: 5,
    Name: "Linda Martinez",
    Position: "Financial Advisor",
    Department: "Advisory",
    Email: "linda.martinez@pixell-river.com",
    Phone: "780-555-0165",
    BranchId: 2
  },
  {
    ID: 6,
    Name: "Michael Brown",
    Position: "Teller",
    Department: "Operations",
    Email: "michael.brown@pixell-river.com",
    Phone: "204-555-0187",
    BranchId: 3
  },
  {
    ID: 7,
    Name: "Patricia Taylor",
    Position: "Operations Manager",
    Department: "Operations",
    Email: "patricia.taylor@pixell-river.com",
    Phone: "204-555-0480",
    BranchId: 5
  }
]