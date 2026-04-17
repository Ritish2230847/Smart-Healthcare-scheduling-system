import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";


const delhiHospitals = [
  "AIIMS, New Delhi",
  "Acharyashree Bhikshu Govt Hospital",
  "All India Institute of Ayurveda AIIA New Delhi",
  "Allopathic Dispensary Ghitorni",
  "Ambedkar Nagar Hospital Dakshinpuri",
  "ATTAR SAIN JAIN EYE & GENERAL HOSPITAL",
  "Ayurvedic And Unani Tibbia College And Hospital",
  "Ayush Wellness Centre Dharam Marg New Delhi",
  "Azadpur Dispensary",
  "Balak Ram Hospital",
  "Bhagwan Mahavir Hospital Pitampura",
  "Burari Hospital",
  "Chacha Nehru Bal Chikitsalaya",
  "Chaudhry Brahm Prakash Ayurved Charak Sansthan",
  "Chest And Tb Clinic Shahdara",
  "Chest Clinic Gulabi Bagh",
  "Composite Hospital CRPF New Delhi",
  "Deen Dayal Upadhyay Hospital",
  "Deep Chand Bandhu Hospital",
  "DELHI STATE CANCER INSTITUTES (EAST), DILSHAD GARDEN",
  "DELHI STATE CANCER INSTITUTES (WEST), JANAK PURI",
  "Doctor Shyama Prasad Mukherjee Chest Hospital",
  "Dr. Baba Saheb Ambedkar Hospital",
  "Dr B R Sur Homoeopathic Medical College Hospital And Research Centre",
  "Dr Hedgewar Arogya Sansthan",
  "Dr N C Joshi Memorial Hospital",
  "Dr. RML Hospital, New Delhi",
  "FHQ BSF",
  "G B PANT INSTITUTE",
  "Guru Gobind Singh Govt Hospital",
  "Guru Nanak Eye Centre",
  "Guru Teg Bahadur Hospital",
  "Hindu Rao Hospital",
  "Institute of Human Behaviour and Allied Sciences",
  "Kalawati Saran Childrens Hospital, New Delhi",
  "Kasturba Hospital",
  "Lal Bahadur Shastri Hospital",
  "LHMC SMT.SUCHETA KRIPLANI HOSPITAL NEW DELHI",
  "Lok Nayak Hospital , GNCTD",
  "Maharishi Valmiki Hospital",
  "Mata Gujri Hospital Tilak Nagar",
  "Maternity Home Haiderpur",
  "MAULANA AZAD INSTITUTE OF DENTAL SCIENCES",
  "Mcw Baprolla",
  "Mcw Center Wazirpur",
  "Mcw Centre Motibagh",
  "Mcw Fateh Nagar",
  "Mcw Hari Nagar",
  "Mcw Kirti Nagar",
  "Mcw Peeragarhi",
  "Mcw Rani Bagh",
  "Mcw Rk Puram",
  "Mcw Tilak Nagar",
  "National Institute of Tuberculosis and Respiratory Diseases, New Delhi",
  "NDMC Ayush Polyclinic, Mandir Marg, New Delhi",
  "NDMC Babar Road Medical Center and Dispensary, New Delhi",
  "NDMC Bapu Dham Dispensary, New Delhi",
  "NDMC Charak Palika Hospital, Moti Bagh, New Delhi",
  "NDMC Golf Link Dispensary, New Delhi",
  "NDMC Harish Chandra Mathur Lane Dispensary, New Delhi",
  "NDMC Lodhi Road Dispensary, New Delhi",
  "NDMC Netaji Nagar Dispensary, New Delhi",
  "NDMC Palika Health Complex, Chanakya Puri, New Delhi",
  "NDMC Palika Maternity Hospital, Lodhi Colony, New Delhi",
  "NDMC Polyclinic, Shaheed Bahgat Singh marg, New Delhi",
  "NDMC Rohini Dispensary, New Delhi",
  "NDMC Sarojini Nagar Dispensary, New Delhi",
  "Nimri Colony Polyclinic",
  "Onkar Nagar Polyclinic",
  "Pitampura Allopathic Dispensary",
  "Polyclinic And Maternity Home Munirka",
  "Pt Madan Mohan Malviya Hospital",
  "Puhc Cum Maternity Home And Polyclinic Tughlakabad",
  "Rajan Babu Institute Of Pulmonary Medicine And Tubercolusis",
  "Rajiv Gandhi Super Speciality Hospital Tahirpur Delhi",
  "Rao Tula Ram Memorial Hospital",
  "SAFDARJUNG HOSPITAL",
  "SAFDARJUNG HOSPITAL SUPER SPECIALITY BLOCK SSB",
  "Sanjay Gandhi Memorial Hospital",
  "SATYAWADI RAJA HARISHCHANDRA HOSPITAL",
  "Shri Dada Dev Matri Avum Shishu Chikitsalya Hospital",
  "Swami Dayanand Hospital",
  "Uphc Fatehpurberi",
  "VALLABHBHAI PATEL CHEST INSTITUTE",
  "Veer Savarkar Aarogya Sansthan"
];

const biharHospitals = [
  "AIIMS, Patna, Bihar",
  "Composite Hospital Ssb",
  "DISTRICT HOSPITAL JEHANABAD",
  "Divisional Railway Hospital, Danapur",
  "Indira Gandhi Institute of Medical Sciences, Patna",
  "Instance five test hospital",
  "Sukhdev Prasad Verma Referral Hospital Makhdampur, Jehanabad"
];

const assamHospitals = [
  "100 Bedded Composite Hospital",
  "Agchia Sc",
  "Aiims Guwahati",
  "Cardiothoracic And Neurosciences Center Gauhati Medical College And Hospital, Assam",
  "Ch Bsf Patgaon",
  "Composite Hospital Crpf Dayapur Silchar",
  "Composite Hospital Ssb Salonibari",
  "Dr Ravi Boro Civil Hospital Baksa",
  "Fakhruddin Ali Ahmed Medical College And Hospital",
  "Hamren Sub Divisional Civil Hospital",
  "Lgb Regional Institute Of Mental Health",
  "Mangaldai Civil Hospital",
  "Mukalmua Sdch",
  "Pragjyotishpur Medical College And Hospital",
  "Sdch Bilasipara Diparkuti",
  "Silchar Medical College Hospital",
  "S K Roy Civil Hospital",
  "Swahid Kamalamiri Civil Hospital, Bokakhat",
  "Tinsukia Medical College And Hospital"
];

const chandigarhHospitals = [
  "Civil Hospital 45",
  "Composite Hospital Itbp Chandigarh",
  "Gmc Hospital, Sector 32, Chandigarh",
  "Government Medical College Hospital, Chandigarh",
  "Government Multi Specialty Hospital, Sector-16, Chandigarh",
  "Pgimer, Chandigarh"
];


const andamanandnicobarislandHospitals = [
    
"Bishop John Richardson Hospital Perka",
"Dr. Rajendra Prasad Government Hospital Mayabunder"
];

const andhraPradeshHospitals = [
  "Ahdone",
  "Ah Giddalur",
  "All India Institute Of Medical Sciences Mangalagiri Ap",
  "Area Hospital Aganampudi",
  "Area Hospital Tuni",
  "Area Hospital Yemmiganur",
  "Area Hospital Yerragondapalem",
  "Chc Addanki",
  "Chc Chennekottapalli",
  "Chc Cumbum",
  "Chc Darsi",
  "Chest Disease Hospital Anantaparamu",
  "Civil Dispensary Ap Secretariat Velagapudi",
  "Civil Dispensary Apvvp",
  "Civil Dispensary Kurnool",
  "Community Health Center B Kothakota",
  "Community Health Centre Nandikotkur",
  "Community Health Centre Singanamala",
  "Community Health Centre Veldurthy",
  "Community Health Centre Yallur",
  "District Hospital Anakapalli",
  "District Hospital Atmakur",
  "District Hospital Dhh Aimsr Chittoor",
  "District Hospital Hindupur",
  "District Hospital Madanapalle",
  "District Hospital Parvathipuram",
  "District Hospital Proddatur",
  "District Hospital Tanuku",
  "District Hospital Tekkali",
  "District Hospital Tenali",
  "Dr Ysr Cancer Care Centre",
  "Dr Ysr Government General Hospital Pulivendula",
  "Dr Ysr Kidney Research Centre And Superspecialty Hospital",
  "Government Maternity Hospital Tirupati",
  "Government Regional Eye Hospital Visakhapatnam",
  "Government Sub District Hospital Chirala",
  "Government Victoria Hospital For Women And Children Visakhapatnam",
  "Goverment Maternity Hospital",
  "Institute Of Mental Health Kadapa",
  "King George Hospital Visakhapatnam",
  "Mchadoni",
  "Mch Ongole",
  "Sri Venkateswara Ramnarayan Ruia Government General Hospital",
  "State Cancer Institute",
  "Sub District Hospital Kadari",
  "Sub District Hospital Narasaraopeta",
  "Sub Divisional Hospital Adoni",
  "Super Speciality Hospital Kadapa",
  "Visakha Institute Of Medical Sciences",
  "V Kota"
];
const haryanaHospitals = [
  "Chc Mullana",
  "Community Health Centre Kahanaur",
  "Composite Hospital",
  "Mother Teresa Saket Orthopaedic Hospital, Sector 1 Panchkula",
  "Sdh Hodal"
];
const gujaratHospitals = [
  "All India Institute Of Medical Sciences, Rajkot",
  "Bhavsinhji General Hospital Porbandar",
  "Civil Hospital Petlad",
  "Composite Hospital Crpf Gandhinagar",
  "District Hospital Chhotaudepur",
  "General Hospital Ahwa",
  "General Hospital Anand",
  "General Hospital Botad",
  "General Hospital Deesa",
  "General Hospital Jamkhambhaliya",
  "General Hospital Lunawada",
  "General Hospital Mahuva",
  "General Hospital Tharad",
  "General Hospital, Vijapur",
  "Gmers General Hospital Gandhinagar",
  "G.M.E.R.S. General Hospital Navsari",
  "Gmers General Hospital, Vadnagar",
  "Gmers Medical College And General Hospital Himatnagar",
  "Gmers Medical College Attached Hospital Panchmahal, Godhra",
  "Gmers Medical College & General Hospital Morbi",
  "Goverment Hospital Kadi",
  "Government Hospital Dwarka",
  "Government Hospital Gandhidham",
  "Government Hospital Gondal",
  "Government Hospital Veraval",
  "Government Hospital Wankaner",
  "Guru Gobindsingh Government Hospital",
  "J Z M N General Hospital Nadiad",
  "K K Mehta Government Hospital",
  "M And J Westrn Regional Institute Of Ophthalamology",
  "New Civil Hospital And Government Medical College Surat",
  "PDU Medical College & Hospital Rajkot",
  "Sdh Bardoli",
  "Sdh Dakor",
  "Sdh Devgadh Baria",
  "Sdh Jasdan",
  "Sdh Vansda",
  "Sdh Viramgam",
  "Sdh Visnagar",
  "Sir Takhtasinhji Hospital",
  "State Hospital Dharampur",
  "Sub Disctrict Hospital Singarva",
  "Sub District Hospital",
  "Sub District Hospital Anjar",
  "Sub District Hospital Bhiloda",
  "Sub District Hospital Chikhli",
  "Sub District Hospital Garudeshwar",
  "Sub District Hospital Idar",
  "Sub District Hospital Lathi",
  "Sub District Hospital Mansa",
  "Sub District Hospital Upleta"
];
const himachalPradeshHospitals = [
  "All India Institute Of Medical Sciences Bilaspur",
  "Ch Nurpur",
  "Civil Hospital Joginder Nagar, Himachal Pradesh",
  "Civil Hospital, Manali, Himachal Pradesh",
  "Civil Hospital, Palampur, Himachal Pradesh",
  "Civil Hospital, Sunder Nagar, Himachal Pradesh",
  "Deen Dayal Upadhyaya Zonal Hospital, Shimla, Himachal Pradesh",
  "Netaji Subhash Chandra Bose Zonal Hospital, Mandi, Himachal Pradesh",
  "Phc Hp Secretariat, Shimla, Himachal Pradesh",
  "Regional Hospital, Kullu, Himachal Pradesh",
  "Sri Lal Bahadur Shastri Medical College Hospital",
  "Zonal Hospital, Dharamshala, Himachal Pradesh"
];
const jammuKashmirHospitals = [
  "Associated Hospital, Gmc Rajouri",
  "Associated Hospital, Gmc Rajouri",
  "Associated Hospital Govt Medical College Baramulla",
  "Asym District Hospital Budgam",
  "Composite Hospital Bsf Srinagar",
  "Dh Samba",
  "District Hospital Ganderbal",
  "District Hospital Kulgam",
  "District Hospital Pulwama",
  "District Hospital Ramban",
  "District Hospital Shopian",
  "G. B. Pant Children Hospital, Srinagar, Jammu And Kashmir",
  "Gmc",
  "Gmc Handwara",
  "Government Bone Joint Surgery Hospital",
  "Government Medical College & Associated Hospital, Kathua",
  "Government Medical College Hospital Jammu",
  "Government Psychiatric Diseases Hospital",
  "Government S.M.H.S Hospital",
  "Govt. Chest Diseases Hospital Srinagar",
  "Govt. District Hospital, Bandipora, Jammu And Kashmir",
  "Govt District Hospital Udhampur",
  "Govt. Hospital Gandhi Nagar Jammu",
  "Govt Lalla Ded Hospital",
  "Govt Medical College Anantnag And Associated Hospitals",
  "Govt. Super Speciality Hospital Jammu",
  "Mmc Noorbagh Srinagar",
  "Ntphc Zewan Srinagar",
  "Raja Sukhdev Singh District Hospital Poonch",
  "Sdh Hazratbal Srinagar",
  "Smgs Hospital",
  "Uphc Batmaloo Srinagar",
  "Uphc Lasjan Srinagar",
  "Uphc Nishat Srinagar"
];
const chhattisgarhHospitals = [
  "AIIMS, Raipur, Chhattisgarh",
  "Chc Akaltara",
  "Chc Arjunda",
  "Chc Awapalli",
  "Chc Bagicha",
  "Chc Bamnidih",
  "Chc Basaguda",
  "Chc Bhairamgarh",
  "Chc Bhaiyathan",
  "Chc Bhanupratappur",
  "Chc Bhatgaon",
  "Chc Bilaigarh",
  "Chc Charama",
  "Chc Chhuikhadan",
  "Chc Darima",
  "Chc Dondi",
  "Chc Duldula",
  "Chc Gurur",
  "Chcjaijaipur",
  "Chc Jheet",
  "Chc Kartala",
  "Chc Katghora",
  "Chc Kirandul",
  "Chc Lakhanpur",
  "Chc Lawan",
  "Chc Lormi",
  "Chc Malkharoda",
  "Chc Marwahi",
  "Chc Nawagarh",
  "Chc Odgi",
  "Chc Pandariya",
  "Chc Ramanujnagar",
  "Chc Sanna",
  "Chc Saraipali",
  "Chc Tamanr",
  "Chc Thankhamhariya",
  "Chhattisgarh Institute Of Medical Sciences Bilaspur (C. G.)",
  "Civil Hospital Nagri",
  "Civil Hospital Wadrafnagar",
  "Community Health Center Chhotedongar",
  "Community Health Center Geedam",
  "Community Health Center Rajpur",
  "Community Health Center Ramanujganj",
  "Community Health Center Risali",
  "Composite Hospital Crpf Jagdalpur",
  "Composite Hospital Crpf Raipur",
  "District Ayurved Hospital Jagdalpur",
  "District Hospital Dantewada",
  "District Hospital Gaurella Pendra Marwahi",
  "District Hospital Raipur",
  "District Hospital Sarangarh",
  "Government Ayurved Hospital Dallirajhara",
  "Govt Hospital Chc Bade Kilepal",
  "Kumar Sahab Late Shree Dilip Singh Judev Ji Government Superspeciality Hospital, Bilaspur",
  "Late Baliram Kashyap Memorial Govt Medical College Jagdalpur",
  "Lt. Bisahu Das Mahant Memorial Medical College Associated Indira Gandhi Hospital Korba",
  "Phc Birkoni",
  "Phc Junwanikhurd",
  "Phc Khamhariya",
  "Phc Mungaser",
  "Phc Tendukona",
  "Pt Jnm Medical College And Associated Dr Bhim Rao Ambedkar Memorial Hospital Raipur",
  "Rani Dhanraj Devi Phc Korba",
  "Sant Baba Guru Ghasidas Ji Memorial Govt Hospital"
];
const arunachalPradeshHospitals = [
  "Chc Itafort"
];
const jharkhandHospitals = [
  "All India Institute of Medical Sciences AIIMS Deoghar",
  "Central Institute Of Psychiatry Government of India",
  "CH, CRPF Ranchi",
  "Civil Hospital Gumla",
  "Community Health Center Meharma",
  "Community Health Centre Nimdih",
  "District Hospital",
  "District Hospital Chatra",
  "District Hospital Ramgarh",
  "District Hospital, Ranchi, Jharkhand",
  "Hazaribagh Medical College",
  "Medinirai Medical College Hospital",
  "MGM Medical College & Hospital, Jamshedpur",
  "Rajendra Institute Of Medical Sciences",
  "Referral Hospital",
  "Sadar Hospital Bokaro",
  "Sadar Hospital Chaibasa",
  "Sadar Hospital East Singhbhum",
  "Sadar Hospital, East Singhbhum",
  "Sadar Hospital Giridih",
  "Sadar Hospital Ranchi"
];







function Hospitals() {
  const { state } = useParams();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const hospitals =
   state === "Delhi" ? delhiHospitals : 
     state === "Bihar" ? biharHospitals :
     state === "Andaman and Nicobar" ? andamanandnicobarHospitals:
     state === "Andhra Pradesh" ? andhraPradeshHospitals :
     state === "Assam" ? assamHospitals :
     state === "Chandigarh" ? chandigarhHospitals :
        state === "Haryana" ? haryanaHospitals :
        state === "Gujarat" ? gujaratHospitals :
        state === "Himachal Pradesh" ? himachalPradeshHospitals :
        state === "Jammu and Kashmir" ? jammuKashmirHospitals :
        state === "Chhattisgarh" ? chhattisgarhHospitals :
        state === "Arunachal Pradesh" ? arunachalPradeshHospitals :
        state === "Jharkhand" ? jharkhandHospitals :



     [];

  const filteredHospitals = hospitals.filter(h =>
    h.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="hospital-page">
      <h2>Select Hospital in {state}</h2>

      {/* Search box */}
      <input
        type="text"
        placeholder="Type Hospital Name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      {/* Hospital list */}
      <ul className="hospital-list">
        {filteredHospitals.map((hospital, idx) => (
          <li key={idx} className="hospital-card">
            <span>{hospital}</span>
            <Link to={`/appointment-booking/${state}/${hospital}`}>
              <button className="book-btn">Book Appointment</button>
            </Link>
          </li>
        ))}
      </ul>

      {/* Prev / Next buttons */}
      <div className="nav-btns">
        <button onClick={() => navigate(-1)}>⬅ Previous</button>
        <button onClick={() => navigate(`/appointment/${state}`)}>Next ➡</button>
      </div>
    </div>
  );
}

export default Hospitals;
