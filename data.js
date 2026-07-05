// -----------------------------
// data.js — UPDATED: 29 INDIAN STATES + diabetes details same as app.js
// -----------------------------

// STATES & DISTRICTS DATA
const stateDistricts = {
  "Andhra Pradesh": ["Visakhapatnam","Vijayawada","Tirupati","Guntur","Vijayanagaram"],
  "Arunachal Pradesh": ["Itanagar","Tawang","Ziro","Pasighat","Namsai"],
  "Assam": ["Guwahati","Dibrugarh","Silchar","Jorhat","Tezpur"],
  "Bihar": ["Patna","Gaya","Bhagalpur","Muzaffarpur","Purnia"],
  "Chhattisgarh": ["Raipur","Bilaspur","Durg","Bastar","Korba"],
  "Goa": ["Panaji","Margao","Ponda","Mapusa"],
  "Gujarat": ["Ahmedabad","Surat","Vadodara","Rajkot","Bhavnagar"],
  "Haryana": ["Gurugram","Faridabad","Ambala","Panipat","Hisar"],
  "Himachal Pradesh": ["Shimla","Dharamshala","Mandi","Solan","Kullu"],
  "Jharkhand": ["Ranchi","Jamshedpur","Dhanbad","Bokaro","Deoghar"],
  "Karnataka": ["Bengaluru Urban","Mysuru","Mangaluru","Hubli-Dharwad","Belagavi"],
  "Kerala": ["Thiruvananthapuram","Kozhikode","Kochi","Thrissur","Alappuzha"],
  "Madhya Pradesh": ["Bhopal","Indore","Gwalior","Jabalpur","Sagar"],
  "Maharashtra": ["Mumbai","Pune","Nagpur","Thane","Aurangabad"],
  "Manipur": ["Imphal","Churachandpur","Thoubal","Senapati"],
  "Meghalaya": ["Shillong","Tura","Nongpoh","Williamnagar"],
  "Mizoram": ["Aizawl","Lunglei","Lawngtlai","Kolasib"],
  "Nagaland": ["Kohima","Dimapur","Mokokchung","Tuensang"],
  "Odisha": ["Bhubaneswar","Cuttack","Rourkela","Berhampur","Sambalpur"],
  "Punjab": ["Chandigarh","Ludhiana","Amritsar","Jalandhar","Patiala"],
  "Rajasthan": ["Jaipur","Jodhpur","Udaipur","Kota","Ajmer"],
  "Sikkim": ["Gangtok","Namchi","Gyalshing"],
  "Tamil Nadu": ["Chennai","Coimbatore","Madurai","Tiruchirappalli","Salem"],
  "Telangana": ["Hyderabad","Warangal","Karimnagar","Nizamabad","Khammam"],
  "Tripura": ["Agartala","Udaipur","Dharmanagar"],
  "Uttar Pradesh": ["Lucknow","Kanpur","Varanasi","Prayagraj","Gorakhpur"],
  "Uttarakhand": ["Dehradun","Haridwar","Nainital","Rishikesh"],
  "West Bengal": ["Kolkata","Howrah","Durgapur","Siliguri","Asansol"],
  "Jammu & Kashmir": ["Srinagar","Jammu","Anantnag","Baramulla"]
};

// RANDOM GENERATOR
function rand(a, b) { return (Math.random() * (b - a) + a).toFixed(1); }
function r(a, b) { return Math.floor(Math.random() * (b - a) + a); }
function gen() {
  return {
    "11-20": { prevalence: rand(2, 6), cases: r(2000, 12000) },
    "21-30": { prevalence: rand(5, 11), cases: r(8000, 35000) },
    "31-40": { prevalence: rand(9, 17), cases: r(30000, 90000) },
    "41-50": { prevalence: rand(14, 24), cases: r(70000, 170000) },
    "51-60": { prevalence: rand(20, 32), cases: r(80000, 240000) },
    "61+":   { prevalence: rand(26, 40), cases: r(60000, 220000) }
  };
}

// BUILD diabetesData
const diabetesData = {};
Object.keys(stateDistricts).forEach(state => {
  stateDistricts[state].forEach(dist => {
    diabetesData[dist] = gen();
  });
});

// EXPORT (if needed for modules)
// export { stateDistricts, diabetesData };
