/**
 * NiTi_LAB website forms → Google Sheets            (generated file: edit src/data/forms.json, then run `npm run apps-script`)
 * ------------------------------------------------------------------------------------------------------------------
 * A write-only endpoint. It validates each submission against the same form definitions the website uses,
 * appends one row to the matching tab and returns a reference number. It never sends sheet data back out.
 *
 * Script properties (Project Settings → Script properties):
 *   SHEET_ID          required  ID of your Google Sheet (the long part of its URL)
 *   NOTIFY_EMAIL      optional  where new enquiries are emailed (your Gmail or team address)
 *   TURNSTILE_SECRET  optional  Cloudflare Turnstile secret; when set, every submission must pass the bot check
 */

const TZ = 'Asia/Kathmandu';
const FORMS = {
  "contact": {
    "title": "General enquiry",
    "sheet": "Contact",
    "notify": true,
    "botCheck": true,
    "fields": [
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "required": true,
        "max": 120
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "required": true,
        "max": 160
      },
      {
        "name": "organisation",
        "type": "text",
        "label": "Organisation or office",
        "max": 160
      },
      {
        "name": "phone",
        "type": "tel",
        "label": "Phone",
        "max": 40
      },
      {
        "name": "topic",
        "type": "select",
        "label": "What is it about?",
        "required": true,
        "options": [
          "Campaign or election services",
          "Voter data and research",
          "Speech or media training",
          "Media and press",
          "Partnership",
          "Report an error in our content",
          "Something else"
        ]
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Message",
        "required": true,
        "max": 5000
      },
      {
        "name": "consent",
        "type": "consent",
        "label": "I agree that NiTi_LAB may use these details to respond to my enquiry. They are not shared with anyone else.",
        "required": true
      }
    ]
  },
  "cohort": {
    "title": "Register for a candidate cohort",
    "sheet": "Cohort registrations",
    "notify": true,
    "botCheck": true,
    "fields": [
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "required": true,
        "max": 120
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "required": true,
        "max": 160
      },
      {
        "name": "phone",
        "type": "tel",
        "label": "Phone",
        "required": true,
        "max": 40
      },
      {
        "name": "district",
        "type": "select",
        "label": "District",
        "required": true,
        "options": [
          "Achham",
          "Arghakhanchi",
          "Baglung",
          "Baitadi",
          "Bajhang",
          "Bajura",
          "Banke",
          "Bara",
          "Bardiya",
          "Bhaktapur",
          "Bhojpur",
          "Chitwan",
          "Dadeldhura",
          "Dailekh",
          "Dang",
          "Darchula",
          "Dhading",
          "Dhankuta",
          "Dhanusha",
          "Dolakha",
          "Dolpa",
          "Doti",
          "Eastern Rukum",
          "Gorkha",
          "Gulmi",
          "Humla",
          "Ilam",
          "Jajarkot",
          "Jhapa",
          "Jumla",
          "Kailali",
          "Kalikot",
          "Kanchanpur",
          "Kapilvastu",
          "Kaski",
          "Kathmandu",
          "Kavrepalanchok",
          "Khotang",
          "Lalitpur",
          "Lamjung",
          "Mahottari",
          "Makwanpur",
          "Manang",
          "Morang",
          "Mugu",
          "Mustang",
          "Myagdi",
          "Nawalpur",
          "Nuwakot",
          "Okhaldhunga",
          "Palpa",
          "Panchthar",
          "Parasi",
          "Parbat",
          "Parsa",
          "Pyuthan",
          "Ramechhap",
          "Rasuwa",
          "Rautahat",
          "Rolpa",
          "Rupandehi",
          "Salyan",
          "Sankhuwasabha",
          "Saptari",
          "Sarlahi",
          "Sindhuli",
          "Sindhupalchok",
          "Siraha",
          "Solukhumbu",
          "Sunsari",
          "Surkhet",
          "Syangja",
          "Tanahun",
          "Taplejung",
          "Tehrathum",
          "Udayapur",
          "Western Rukum"
        ]
      },
      {
        "name": "localLevel",
        "type": "text",
        "label": "Municipality or rural municipality",
        "max": 120
      },
      {
        "name": "post",
        "type": "select",
        "label": "Post you are considering",
        "required": true,
        "options": [
          "Mayor or chairperson",
          "Deputy mayor or vice-chairperson",
          "Ward chairperson",
          "Ward member",
          "Provincial assembly",
          "House of Representatives",
          "Not decided yet"
        ]
      },
      {
        "name": "affiliation",
        "type": "radio",
        "label": "Affiliation",
        "required": true,
        "options": [
          "Party member",
          "Independent",
          "Not decided"
        ]
      },
      {
        "name": "experience",
        "type": "radio",
        "label": "Experience",
        "required": true,
        "options": [
          "First time",
          "Stood before",
          "Currently elected"
        ]
      },
      {
        "name": "language",
        "type": "radio",
        "label": "Preferred language for sessions",
        "options": [
          "Nepali",
          "English",
          "Either"
        ]
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Anything we should know?",
        "max": 5000
      },
      {
        "name": "consent",
        "type": "consent",
        "label": "I agree that NiTi_LAB may use these details to respond to my enquiry. They are not shared with anyone else.",
        "required": true
      }
    ]
  },
  "campaign": {
    "title": "Campaign support enquiry",
    "sheet": "Campaign enquiries",
    "notify": true,
    "botCheck": true,
    "fields": [
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "required": true,
        "max": 120
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "required": true,
        "max": 160
      },
      {
        "name": "phone",
        "type": "tel",
        "label": "Phone",
        "required": true,
        "max": 40
      },
      {
        "name": "role",
        "type": "radio",
        "label": "You are",
        "required": true,
        "options": [
          "The candidate",
          "On the candidate’s team"
        ]
      },
      {
        "name": "level",
        "type": "radio",
        "label": "Election level",
        "required": true,
        "options": [
          "Local",
          "Provincial",
          "Federal"
        ]
      },
      {
        "name": "district",
        "type": "select",
        "label": "District",
        "required": true,
        "options": [
          "Achham",
          "Arghakhanchi",
          "Baglung",
          "Baitadi",
          "Bajhang",
          "Bajura",
          "Banke",
          "Bara",
          "Bardiya",
          "Bhaktapur",
          "Bhojpur",
          "Chitwan",
          "Dadeldhura",
          "Dailekh",
          "Dang",
          "Darchula",
          "Dhading",
          "Dhankuta",
          "Dhanusha",
          "Dolakha",
          "Dolpa",
          "Doti",
          "Eastern Rukum",
          "Gorkha",
          "Gulmi",
          "Humla",
          "Ilam",
          "Jajarkot",
          "Jhapa",
          "Jumla",
          "Kailali",
          "Kalikot",
          "Kanchanpur",
          "Kapilvastu",
          "Kaski",
          "Kathmandu",
          "Kavrepalanchok",
          "Khotang",
          "Lalitpur",
          "Lamjung",
          "Mahottari",
          "Makwanpur",
          "Manang",
          "Morang",
          "Mugu",
          "Mustang",
          "Myagdi",
          "Nawalpur",
          "Nuwakot",
          "Okhaldhunga",
          "Palpa",
          "Panchthar",
          "Parasi",
          "Parbat",
          "Parsa",
          "Pyuthan",
          "Ramechhap",
          "Rasuwa",
          "Rautahat",
          "Rolpa",
          "Rupandehi",
          "Salyan",
          "Sankhuwasabha",
          "Saptari",
          "Sarlahi",
          "Sindhuli",
          "Sindhupalchok",
          "Siraha",
          "Solukhumbu",
          "Sunsari",
          "Surkhet",
          "Syangja",
          "Tanahun",
          "Taplejung",
          "Tehrathum",
          "Udayapur",
          "Western Rukum"
        ]
      },
      {
        "name": "constituency",
        "type": "text",
        "label": "Local level or constituency",
        "required": true,
        "max": 120
      },
      {
        "name": "support",
        "type": "checkboxes",
        "label": "Support you need",
        "required": true,
        "options": [
          "Strategy and planning",
          "Messaging",
          "Digital outreach",
          "Ground coordination",
          "Compliance guidance",
          "Full campaign"
        ]
      },
      {
        "name": "timeline",
        "type": "select",
        "label": "When do you need to start?",
        "required": true,
        "options": [
          "Within a month",
          "In 1–3 months",
          "In 3–6 months",
          "Not sure yet"
        ]
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Anything else?",
        "max": 5000
      },
      {
        "name": "consent",
        "type": "consent",
        "label": "I agree that NiTi_LAB may use these details to respond to my enquiry. They are not shared with anyone else.",
        "required": true
      }
    ]
  },
  "office": {
    "title": "Support for an elected office",
    "sheet": "Office support",
    "notify": true,
    "botCheck": true,
    "fields": [
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "required": true,
        "max": 120
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "required": true,
        "max": 160
      },
      {
        "name": "phone",
        "type": "tel",
        "label": "Phone",
        "max": 40
      },
      {
        "name": "office",
        "type": "text",
        "label": "Office",
        "required": true,
        "max": 160
      },
      {
        "name": "role",
        "type": "radio",
        "label": "Your role",
        "required": true,
        "options": [
          "Elected representative",
          "Office staff"
        ]
      },
      {
        "name": "support",
        "type": "checkboxes",
        "label": "Support you are interested in",
        "required": true,
        "options": [
          "Office systems",
          "Constituent engagement and grievances",
          "Research briefings",
          "Speeches and statements",
          "Communications and social media",
          "Staff orientation"
        ]
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Tell us about your office",
        "max": 5000
      },
      {
        "name": "consent",
        "type": "consent",
        "label": "I agree that NiTi_LAB may use these details to respond to my enquiry. They are not shared with anyone else.",
        "required": true
      }
    ]
  },
  "workshop": {
    "title": "Request a workshop",
    "sheet": "Workshop requests",
    "notify": true,
    "botCheck": true,
    "fields": [
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "required": true,
        "max": 120
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "required": true,
        "max": 160
      },
      {
        "name": "phone",
        "type": "tel",
        "label": "Phone",
        "required": true,
        "max": 40
      },
      {
        "name": "organisation",
        "type": "text",
        "label": "Organisation",
        "required": true,
        "max": 160
      },
      {
        "name": "orgType",
        "type": "select",
        "label": "Type of organisation",
        "required": true,
        "options": [
          "School",
          "College or university",
          "Community organisation",
          "Government office",
          "Other"
        ]
      },
      {
        "name": "topic",
        "type": "select",
        "label": "Workshop topic",
        "required": true,
        "options": [
          "How local government works",
          "Elections and voting",
          "Civic participation for young people",
          "Governance and accountability",
          "Something tailored"
        ]
      },
      {
        "name": "participants",
        "type": "select",
        "label": "Participants",
        "options": [
          "Under 25",
          "25–50",
          "50–100",
          "Over 100"
        ]
      },
      {
        "name": "location",
        "type": "text",
        "label": "Location",
        "required": true,
        "max": 120
      },
      {
        "name": "date",
        "type": "date",
        "label": "Preferred date"
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Anything else?",
        "max": 5000
      },
      {
        "name": "consent",
        "type": "consent",
        "label": "I agree that NiTi_LAB may use these details to respond to my enquiry. They are not shared with anyone else.",
        "required": true
      }
    ]
  },
  "media": {
    "title": "Press and media",
    "sheet": "Media",
    "notify": true,
    "botCheck": true,
    "fields": [
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "required": true,
        "max": 120
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "required": true,
        "max": 160
      },
      {
        "name": "phone",
        "type": "tel",
        "label": "Phone",
        "max": 40
      },
      {
        "name": "outlet",
        "type": "text",
        "label": "Outlet",
        "required": true,
        "max": 120
      },
      {
        "name": "deadline",
        "type": "date",
        "label": "Deadline"
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Your request",
        "required": true,
        "max": 5000
      },
      {
        "name": "consent",
        "type": "consent",
        "label": "I agree that NiTi_LAB may use these details to respond to my enquiry. They are not shared with anyone else.",
        "required": true
      }
    ]
  },
  "careers": {
    "title": "Work or volunteer with us",
    "sheet": "Careers",
    "notify": true,
    "botCheck": true,
    "fields": [
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "required": true,
        "max": 120
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "required": true,
        "max": 160
      },
      {
        "name": "phone",
        "type": "tel",
        "label": "Phone",
        "max": 40
      },
      {
        "name": "interest",
        "type": "select",
        "label": "Area of interest",
        "required": true,
        "options": [
          "Research and policy",
          "Communications and content",
          "Campaign operations",
          "Programmes and training",
          "Data and design",
          "Volunteering"
        ]
      },
      {
        "name": "link",
        "type": "url",
        "label": "CV or LinkedIn link",
        "max": 300
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Tell us about yourself",
        "required": true,
        "max": 5000
      },
      {
        "name": "consent",
        "type": "consent",
        "label": "I agree that NiTi_LAB may use these details to respond to my enquiry. They are not shared with anyone else.",
        "required": true
      }
    ]
  },
  "concern": {
    "title": "Raise a concern",
    "sheet": "Concerns",
    "notify": true,
    "botCheck": true,
    "fields": [
      {
        "name": "about",
        "type": "select",
        "label": "What is it about?",
        "required": true,
        "options": [
          "Our published content",
          "A member of our team or a contractor",
          "A breach of our ethics code",
          "Data or privacy",
          "Something else"
        ]
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "What happened?",
        "required": true,
        "max": 5000
      },
      {
        "name": "when",
        "type": "date",
        "label": "When did it happen?"
      },
      {
        "name": "name",
        "type": "text",
        "label": "Name",
        "max": 120
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "max": 160
      },
      {
        "name": "consent",
        "type": "consent",
        "label": "I understand my report will be reviewed by senior leadership, independently of the team involved.",
        "required": true
      }
    ]
  },
  "partner": {
    "title": "Partner with NiTi_LAB",
    "sheet": "Partnerships",
    "notify": true,
    "botCheck": true,
    "fields": [
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "required": true,
        "max": 120
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "required": true,
        "max": 160
      },
      {
        "name": "organisation",
        "type": "text",
        "label": "Organisation or office",
        "max": 160
      },
      {
        "name": "phone",
        "type": "tel",
        "label": "Phone",
        "max": 40
      },
      {
        "name": "topic",
        "type": "select",
        "label": "How would you like to work with us?",
        "required": true,
        "options": [
          "Media house or channel partnership",
          "Advertising, design or production agency",
          "Survey, research or data partner",
          "Trainer or specialist (freelance)",
          "Venue, events or logistics",
          "Something else"
        ]
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Message",
        "required": true,
        "max": 5000
      },
      {
        "name": "consent",
        "type": "consent",
        "label": "I agree that NiTi_LAB may use these details to respond to my enquiry. They are not shared with anyone else.",
        "required": true
      }
    ]
  },
  "help": {
    "title": "Help desk",
    "sheet": "Help desk",
    "notify": true,
    "minMs": 1500,
    "fields": [
      {
        "name": "type",
        "type": "select",
        "label": "Type",
        "required": true,
        "options": [
          "Feedback",
          "Suggestion",
          "Complaint",
          "Report an error",
          "Question"
        ]
      },
      {
        "name": "rating",
        "type": "select",
        "label": "Rating",
        "options": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ]
      },
      {
        "name": "area",
        "type": "select",
        "label": "About",
        "required": true,
        "options": [
          "This website",
          "Our data or results tools",
          "Our services",
          "Our team",
          "Something else"
        ]
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Details",
        "required": true,
        "max": 5000
      },
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "max": 120
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "max": 160
      }
    ]
  },
  "newsletter": {
    "title": "Newsletter",
    "sheet": "Newsletter",
    "dedupe": "email",
    "minMs": 1500,
    "fields": [
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "required": true,
        "max": 160
      },
      {
        "name": "interest",
        "type": "select",
        "label": "I am mainly",
        "options": [
          "A candidate or campaign team",
          "A party or panel",
          "An organisation election",
          "A voter or journalist"
        ]
      }
    ]
  },
  "feedback": {
    "title": "Page feedback",
    "sheet": "Page feedback",
    "minMs": 800,
    "fields": [
      {
        "name": "helpful",
        "type": "select",
        "required": true,
        "options": [
          "yes",
          "no",
          "problem"
        ]
      },
      {
        "name": "comment",
        "type": "textarea",
        "max": 2000
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "max": 160
      }
    ]
  },
  "suggestion": {
    "title": "Suggestions",
    "sheet": "Suggestions",
    "notify": true,
    "fields": [
      {
        "name": "kind",
        "type": "select",
        "required": true,
        "options": [
          "Suggest a research topic",
          "Ask a question",
          "Other feedback"
        ]
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Message",
        "required": true,
        "max": 5000
      },
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "max": 120
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "max": 160
      }
    ]
  },
  "poll": {
    "title": "Topic votes",
    "sheet": "Topic votes",
    "minMs": 800,
    "onePerClient": true,
    "fields": [
      {
        "name": "choice",
        "type": "select",
        "required": true,
        "options": [
          "How a municipal budget is made",
          "How to file a grievance with your ward",
          "What proportional representation lists mean for inclusion",
          "Campaign spending rules, explained",
          "What a ward committee can and cannot do"
        ]
      }
    ]
  },
  "proposal": {
    "title": "Request a campaign proposal",
    "sheet": "Proposals",
    "notify": true,
    "minMs": 4000,
    "botCheck": true,
    "fields": [
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "required": true,
        "max": 120
      },
      {
        "name": "phone",
        "type": "tel",
        "label": "Phone or WhatsApp",
        "required": true,
        "max": 40
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "required": true,
        "max": 160
      },
      {
        "name": "organisation",
        "type": "text",
        "label": "Party, panel or organisation",
        "max": 160
      },
      {
        "name": "role",
        "type": "radio",
        "label": "You are",
        "required": true,
        "options": [
          "The candidate",
          "A party or panel",
          "An organisation",
          "On a candidate's team"
        ]
      },
      {
        "name": "election",
        "type": "select",
        "label": "Which election?",
        "required": true,
        "options": [
          "Local elections 2084",
          "Provincial Assembly elections",
          "House of Representatives and by-elections",
          "Party conventions and ticket contests",
          "NRNA elections",
          "ICAN and accountancy elections",
          "Nepal Bar Association elections",
          "FNCCI and chamber elections",
          "ECAN and education-sector elections",
          "Trade union elections",
          "Free Student Union (FSU) elections",
          "Associations, cooperatives and sports bodies",
          "Other"
        ]
      },
      {
        "name": "post",
        "type": "text",
        "label": "Post or seat",
        "required": true,
        "max": 160
      },
      {
        "name": "place",
        "type": "text",
        "label": "Where",
        "required": true,
        "max": 160
      },
      {
        "name": "size",
        "type": "select",
        "label": "Roughly how many voters?",
        "required": true,
        "options": [
          "Under 1,000",
          "1,000–10,000",
          "10,000–50,000",
          "50,000–200,000",
          "More than 200,000",
          "Not sure"
        ]
      },
      {
        "name": "services",
        "type": "checkboxes",
        "label": "What do you need?",
        "required": true,
        "options": [
          "Campaign strategy and war room",
          "Voter data and analytics",
          "Media coverage and PR",
          "Social media management",
          "Paid digital advertising",
          "Content and video production",
          "Surveys and polling",
          "Speech and media training",
          "Field operations and volunteers",
          "Polling-day operations",
          "Candidate branding and manifesto",
          "After you win: office communications"
        ]
      },
      {
        "name": "timeline",
        "type": "select",
        "label": "When do you want to start?",
        "required": true,
        "options": [
          "Immediately",
          "Within a month",
          "In 1–3 months",
          "In 3–6 months",
          "Just exploring"
        ]
      },
      {
        "name": "budget",
        "type": "select",
        "label": "Budget range",
        "options": [
          "Under NPR 5 lakh",
          "NPR 5–20 lakh",
          "NPR 20–50 lakh",
          "Over NPR 50 lakh",
          "Prefer to discuss"
        ]
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Anything else we should know?",
        "max": 5000
      },
      {
        "name": "consent",
        "type": "consent",
        "label": "I agree that NiTi_LAB may use these details to respond to my enquiry. They are kept confidential and never shared with other clients.",
        "required": true
      }
    ]
  },
  "databrief": {
    "title": "Request a data brief",
    "sheet": "Data requests",
    "notify": true,
    "botCheck": true,
    "fields": [
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "required": true,
        "max": 120
      },
      {
        "name": "phone",
        "type": "tel",
        "label": "Phone or WhatsApp",
        "required": true,
        "max": 40
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "required": true,
        "max": 160
      },
      {
        "name": "organisation",
        "type": "text",
        "label": "Organisation",
        "max": 160
      },
      {
        "name": "level",
        "type": "select",
        "label": "Area or electorate",
        "required": true,
        "options": [
          "Ward",
          "Municipality or rural municipality",
          "Provincial constituency",
          "House constituency",
          "District",
          "Province",
          "National",
          "Organisation membership"
        ]
      },
      {
        "name": "area",
        "type": "text",
        "label": "Name of the area or organisation",
        "required": true,
        "max": 160
      },
      {
        "name": "data",
        "type": "checkboxes",
        "label": "What would you like?",
        "required": true,
        "options": [
          "Past results, margins and swing",
          "Turnout history",
          "Voter roll statistics (age, gender)",
          "Booth-level history",
          "Member or delegate map",
          "Social media listening",
          "A new opinion survey"
        ]
      },
      {
        "name": "purpose",
        "type": "radio",
        "label": "Purpose",
        "required": true,
        "options": [
          "Campaign planning",
          "Research or media",
          "Party or organisation planning",
          "Other"
        ]
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Details",
        "max": 5000
      },
      {
        "name": "consent",
        "type": "consent",
        "label": "I agree that NiTi_LAB may use these details to respond to my enquiry. They are kept confidential and never shared with other clients.",
        "required": true
      }
    ]
  },
  "training": {
    "title": "Book speech or media training",
    "sheet": "Training bookings",
    "notify": true,
    "botCheck": true,
    "fields": [
      {
        "name": "name",
        "type": "text",
        "label": "Full name",
        "required": true,
        "max": 120
      },
      {
        "name": "phone",
        "type": "tel",
        "label": "Phone or WhatsApp",
        "required": true,
        "max": 40
      },
      {
        "name": "email",
        "type": "email",
        "label": "Email",
        "required": true,
        "max": 160
      },
      {
        "name": "organisation",
        "type": "text",
        "label": "Party or organisation",
        "max": 160
      },
      {
        "name": "who",
        "type": "radio",
        "label": "Training for",
        "required": true,
        "options": [
          "Myself",
          "My campaign team",
          "My party or organisation"
        ]
      },
      {
        "name": "programs",
        "type": "checkboxes",
        "label": "Programmes",
        "required": true,
        "options": [
          "Public speaking for candidates",
          "Debate and town-hall preparation",
          "TV, radio and podcast interviews",
          "On camera for social media",
          "Manifesto and policy writing",
          "Campaign team bootcamp",
          "Polling agent training"
        ]
      },
      {
        "name": "format",
        "type": "select",
        "label": "Format",
        "required": true,
        "options": [
          "One-to-one",
          "Small group",
          "In-house for my organisation",
          "Online"
        ]
      },
      {
        "name": "when",
        "type": "select",
        "label": "When",
        "required": true,
        "options": [
          "This month",
          "In 1–3 months",
          "Before the campaign window",
          "Not sure yet"
        ]
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "Anything else?",
        "max": 5000
      },
      {
        "name": "consent",
        "type": "consent",
        "label": "I agree that NiTi_LAB may use these details to respond to my enquiry. They are kept confidential and never shared with other clients.",
        "required": true
      }
    ]
  },
  "pulse": {
    "title": "Citizen pulse",
    "sheet": "Citizen pulse",
    "minMs": 1500,
    "fields": [
      {
        "name": "kind",
        "type": "select",
        "label": "Type",
        "required": true,
        "options": [
          "Ward priorities",
          "Report card"
        ]
      },
      {
        "name": "district",
        "type": "select",
        "label": "District",
        "options": [
          "Achham",
          "Arghakhanchi",
          "Baglung",
          "Baitadi",
          "Bajhang",
          "Bajura",
          "Banke",
          "Bara",
          "Bardiya",
          "Bhaktapur",
          "Bhojpur",
          "Chitwan",
          "Dadeldhura",
          "Dailekh",
          "Dang",
          "Darchula",
          "Dhading",
          "Dhankuta",
          "Dhanusha",
          "Dolakha",
          "Dolpa",
          "Doti",
          "Eastern Rukum",
          "Gorkha",
          "Gulmi",
          "Humla",
          "Ilam",
          "Jajarkot",
          "Jhapa",
          "Jumla",
          "Kailali",
          "Kalikot",
          "Kanchanpur",
          "Kapilvastu",
          "Kaski",
          "Kathmandu",
          "Kavrepalanchok",
          "Khotang",
          "Lalitpur",
          "Lamjung",
          "Mahottari",
          "Makwanpur",
          "Manang",
          "Morang",
          "Mugu",
          "Mustang",
          "Myagdi",
          "Nawalpur",
          "Nuwakot",
          "Okhaldhunga",
          "Palpa",
          "Panchthar",
          "Parasi",
          "Parbat",
          "Parsa",
          "Pyuthan",
          "Ramechhap",
          "Rasuwa",
          "Rautahat",
          "Rolpa",
          "Rupandehi",
          "Salyan",
          "Sankhuwasabha",
          "Saptari",
          "Sarlahi",
          "Sindhuli",
          "Sindhupalchok",
          "Siraha",
          "Solukhumbu",
          "Sunsari",
          "Surkhet",
          "Syangja",
          "Tanahun",
          "Taplejung",
          "Tehrathum",
          "Udayapur",
          "Western Rukum"
        ]
      },
      {
        "name": "place",
        "type": "text",
        "label": "Local government",
        "max": 160
      },
      {
        "name": "issues",
        "type": "checkboxes",
        "label": "Top issues",
        "options": [
          "Drinking water",
          "Local roads",
          "Jobs and income",
          "Health post",
          "Schools",
          "Honesty and transparency",
          "Youth and migration",
          "Women and inclusion",
          "Farming and markets",
          "Waste and sanitation",
          "Floods and landslides",
          "Ward office service"
        ]
      },
      {
        "name": "trait",
        "type": "select",
        "label": "Most important in a leader",
        "options": [
          "Honest, even when it costs them",
          "Gets things built",
          "Easy to reach when I need them",
          "Speaks up for people like me",
          "Plans carefully with facts"
        ]
      },
      {
        "name": "ratings",
        "type": "text",
        "label": "Ratings",
        "max": 400
      }
    ]
  }
};

const MIN_FILL_MS = 2500;          // humans take longer than this to fill a form
const PER_SENDER_PER_HOUR = 5;     // per email address (or per anonymous browser) per form
const GLOBAL_PER_MINUTE = 40;      // overall flood guard
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const PATTERNS = {
  email: EMAIL_RE,
  url: /^https?:\/\/[^\s<>"]{3,}$/i,
  date: /^\d{4}-\d{2}-\d{2}$/,
  tel: /^[0-9+()\-\s]{6,20}$/
};

function doPost(e) {
  try {
    const body = parse_(e);
    const form = FORMS[body.form];
    if (!form) return reply_({ ok: false, error: 'invalid_form' });

    // Spam trap: bots fill hidden fields. Pretend success so they learn nothing.
    if (body._gotcha) return reply_({ ok: true, ref: makeRef_(body.form) });
    const minMs = form.minMs != null ? form.minMs : MIN_FILL_MS;
    if (typeof body.elapsed !== 'number' || body.elapsed < minMs) return reply_({ ok: false, error: 'too_fast' });

    const props = PropertiesService.getScriptProperties();
    const secret = props.getProperty('TURNSTILE_SECRET');
    if (secret && form.botCheck && !verifyTurnstile_(secret, body.token)) return reply_({ ok: false, error: 'bot_check' });

    // Validate every field against the form definition
    const data = body.data || {};
    const row = {};
    for (const f of form.fields) {
      const res = clean_(f, data[f.name]);
      if (res.error) return reply_({ ok: false, error: res.error, field: f.name });
      row[f.name] = res.value;
    }
    if (row.email) row.email = row.email.toLowerCase();

    // Rate limits (Apps Script cannot see IP addresses, so limit per sender and globally)
    const cache = CacheService.getScriptCache();
    const who = row.email || ('anon:' + String(body.client || '').slice(0, 64));
    const senderKey = 'rl_' + hash_(body.form + ':' + who);
    const count = Number(cache.get(senderKey) || 0);
    const limit = form.onePerClient ? 1 : body.form === 'feedback' ? 12 : PER_SENDER_PER_HOUR;
    if (count >= limit) return reply_({ ok: false, error: form.onePerClient ? 'already_voted' : 'rate_limited' });
    const minuteKey = 'rl_global_' + Math.floor(Date.now() / 60000);
    const global = Number(cache.get(minuteKey) || 0);
    if (global >= GLOBAL_PER_MINUTE) return reply_({ ok: false, error: 'busy' });
    cache.put(senderKey, String(count + 1), form.onePerClient ? 21600 : 3600);
    cache.put(minuteKey, String(global + 1), 120);

    const ref = makeRef_(body.form);
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      const sheet = getSheet_(props, form);
      if (form.dedupe && valueExists_(sheet, form, form.dedupe, row[form.dedupe])) return reply_({ ok: true, ref: 'already-subscribed' });
      sheet.appendRow([
        ref,
        Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'),
        ...form.fields.map((f) => safe_(row[f.name])),
        safe_(String(body.page || '').slice(0, 200)),
        'New'
      ]);
    } finally {
      lock.releaseLock();
    }

    if (form.notify) notify_(props, body.form, form, ref, row);
    return reply_({ ok: true, ref: ref });
  } catch (err) {
    console.error(err && err.stack ? err.stack : err);
    return reply_({ ok: false, error: 'server' });
  }
}

/** Health check. Says nothing about the sheet. */
function doGet() {
  return reply_({ ok: true, service: 'nitilab-forms' });
}

/** Run once from the editor: authorises the script and creates every tab with headers. */
function setup() {
  const props = PropertiesService.getScriptProperties();
  Object.keys(FORMS).forEach((k) => getSheet_(props, FORMS[k]));
  Logger.log('Ready: ' + Object.keys(FORMS).length + ' tabs in sheet ' + props.getProperty('SHEET_ID'));
}

/** Optional: run from the editor to add one test row to the Contact tab and send a test email. */
function testSubmission() {
  const res = doPost({ postData: { contents: JSON.stringify({
    form: 'contact', elapsed: 9999, page: '/test',
    data: { name: 'Test from Apps Script', email: 'test@example.com', topic: 'Something else', message: 'Testing the NiTi_LAB form endpoint.', consent: true }
  }) } });
  Logger.log(res.getContent());
}

/* ---------- validation ---------- */

function clean_(f, raw) {
  if (f.type === 'consent') {
    if (f.required && raw !== true) return { error: 'missing_' + f.name };
    return { value: raw === true ? 'Yes' : '' };
  }
  if (f.type === 'checkboxes') {
    const arr = Array.isArray(raw) ? raw.map(String) : [];
    if (f.required && !arr.length) return { error: 'missing_' + f.name };
    for (const v of arr) if (f.options.indexOf(v) < 0) return { error: 'invalid_' + f.name };
    return { value: arr.join('; ') };
  }
  let v = String(raw == null ? '' : raw).replace(/\u0000/g, '').trim();
  const max = f.max || (f.type === 'textarea' ? 5000 : 300);
  if (v.length > max) v = v.slice(0, max);
  if (!v) return f.required ? { error: 'missing_' + f.name } : { value: '' };
  if ((f.type === 'select' || f.type === 'radio') && f.options.indexOf(v) < 0) return { error: 'invalid_' + f.name };
  if (PATTERNS[f.type] && !PATTERNS[f.type].test(v)) return { error: 'invalid_' + f.name };
  return { value: v };
}

/* ---------- sheet helpers ---------- */

function headerFor_(form) {
  return ['Reference', 'Received (Nepal time)', ...form.fields.map((f) => f.type === 'consent' ? 'Consent' : (f.label || title_(f.name))), 'Page', 'Status'];
}

function getSheet_(props, form) {
  const id = props.getProperty('SHEET_ID');
  if (!id) throw new Error('SHEET_ID script property is not set');
  const ss = SpreadsheetApp.openById(id);
  const header = headerFor_(form);
  let sh = ss.getSheetByName(form.sheet);
  if (!sh) {
    sh = ss.insertSheet(form.sheet);
    sh.appendRow(header);
    sh.setFrozenRows(1);
  }
  // Keep the header in step with the form definition
  const current = sh.getRange(1, 1, 1, header.length).getValues()[0];
  if (current.join('|') !== header.join('|')) sh.getRange(1, 1, 1, header.length).setValues([header]);
  sh.getRange(1, 1, 1, header.length).setFontWeight('bold').setBackground('#1736a8').setFontColor('#ffffff');
  return sh;
}

function valueExists_(sheet, form, field, value) {
  const last = sheet.getLastRow();
  if (last < 2 || !value) return false;
  const col = 3 + form.fields.findIndex((f) => f.name === field);
  return sheet.getRange(2, col, last - 1, 1).getValues().some((r) => String(r[0]).toLowerCase() === String(value).toLowerCase());
}

/** Stops spreadsheet formula injection: values starting with = + - @ are stored as plain text. */
function safe_(v) {
  v = String(v == null ? '' : v);
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

/* ---------- other helpers ---------- */

function parse_(e) {
  const raw = e && e.postData && e.postData.contents;
  if (!raw || raw.length > 30000) throw new Error('empty or oversized body');
  return JSON.parse(raw);
}

function verifyTurnstile_(secret, token) {
  if (!token || String(token).length > 4096) return false;
  const res = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'post', payload: { secret: secret, response: String(token) }, muteHttpExceptions: true
  });
  try { return JSON.parse(res.getContentText()).success === true; } catch (e) { return false; }
}

function notify_(props, formName, form, ref, row) {
  const to = props.getProperty('NOTIFY_EMAIL');
  if (!to) return;
  try {
    const lines = form.fields.filter((f) => f.type !== 'consent').map((f) => (f.label || title_(f.name)) + ': ' + (row[f.name] || '-'));
    const flag = formName === 'concern' || (formName === 'help' && row.type === 'Complaint') ? '[CONCERN] ' : '';
    const opts = {
      to: to,
      subject: flag + '[NiTi_LAB website] ' + form.title + ' · ' + ref,
      body: lines.join('\n') + '\n\nReference: ' + ref + (row.email ? '\nReply to this email to answer the sender directly.' : '\nNo email given (anonymous).')
    };
    if (row.email) opts.replyTo = row.email;
    MailApp.sendEmail(opts);
  } catch (e) {
    console.error('notify failed: ' + e);
  }
}

function makeRef_(formName) {
  const prefix = 'NL-' + String(formName).slice(0, 3).toUpperCase();
  return prefix + '-' + Utilities.formatDate(new Date(), TZ, 'yyMMdd') + '-' + Utilities.getUuid().slice(0, 4).toUpperCase();
}

function hash_(s) {
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s)).slice(0, 32);
}

function title_(k) {
  return k.charAt(0).toUpperCase() + k.slice(1);
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
