// Scholarship categories and fields
export const categories = {
    levels: [
      "Undergraduate",
      "Postgraduate",
      "PhD",
      "Diploma"
    ],
    fields: [
      "Engineering",
      "Medical",
      "Arts",
      "Science",
      "Commerce",
      "Law"
    ],
    streams: [
      "B.Tech",
      "M.Tech",
      "MBBS",
      "BBA",
      "MBA",
      "BSc",
      "MSc"
    ]
  };
  
  export const scholarships = [
    {
      id: 1,
      title: "National Merit Scholarship 2024",
      provider: "Ministry of Education",
      amount: "₹50,000",
      deadline: "2024-03-31",
      eligibility: {
        level: "Undergraduate",
        stream: "All",
        minPercentage: 85
      },
      status: "ongoing",
      description: "Merit-based scholarship for undergraduate students with excellent academic records."
    },
    {
      id: 2,
      title: "Tech Innovation Fellowship",
      provider: "TechCorp India",
      amount: "₹2,00,000",
      deadline: "2024-02-28",
      eligibility: {
        level: "Postgraduate",
        stream: "M.Tech",
        minPercentage: 75
      },
      status: "upcoming",
      description: "Fellowship program for M.Tech students focusing on technological innovation."
    },
    {
      id: 3,
      title: "Research Excellence Grant",
      provider: "Indian Research Foundation",
      amount: "₹5,00,000",
      deadline: "2023-12-31",
      eligibility: {
        level: "PhD",
        stream: "All",
        minPercentage: 70
      },
      status: "expired",
      description: "Research grant for PhD scholars in all disciplines."
    }
    // Add more scholarship entries as needed
    
  ];

  // Extended scholarship data with more entries
export const scholarshipData = [
    // ... previous scholarships ...
    {
      id: 4,
      title: "Women in Engineering Scholarship",
      provider: "Women Engineers Association",
      amount: "₹1,50,000",
      deadline: "2024-04-15",
      eligibility: {
        level: "Undergraduate",
        stream: "B.Tech",
        minPercentage: 75,
        gender: "Female"
      },
      status: "ongoing",
      applicationUrl: "https://apply.paperlite.com/scholarships/wie2024",
      description: "Supporting women pursuing engineering degrees."
    },
    // Add 20+ more scholarship entries here with varied categories
  ];