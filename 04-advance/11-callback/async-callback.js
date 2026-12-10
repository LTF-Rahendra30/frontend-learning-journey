//  ------ Asynchronus Callback -----

const persons = [
  {
    id: 1,
    firstName: "Budi",
    lastName: "Santoso",
    fullName: "Budi Santoso",
    age: 28,
    gender: "Male",
    email: "budi.santoso@example.com",
    phone: "+62 812-3456-7890",
    isActive: true,
    role: "Software Engineer",
    skills: ["JavaScript", "React", "Node.js"],
    address: {
      street: "Jl. Merpati No. 12",
      city: "Jakarta Selatan",
      province: "DKI Jakarta",
      postalCode: "12345"
    },
    joinedDate: "2022-03-15"
  },
  {
    id: 2,
    firstName: "Siti",
    lastName: "Aminah",
    fullName: "Siti Aminah",
    age: 25,
    gender: "Female",
    email: "siti.aminah@example.com",
    phone: "+62 813-9876-5432",
    isActive: true,
    role: "UI/UX Designer",
    skills: ["Figma", "Adobe XD", "User Research"],
    address: {
      street: "Jl. Anggrek No. 45",
      city: "Bandung",
      province: "Jawa Barat",
      postalCode: "40115"
    },
    joinedDate: "2023-01-10"
  },
  {
    id: 3,
    firstName: "Andi",
    lastName: "Pratama",
    fullName: "Andi Pratama",
    age: 34,
    gender: "Male",
    email: "andi.pratama@example.com",
    phone: "+62 857-1122-3344",
    isActive: false,
    role: "Project Manager",
    skills: ["Agile", "Scrum", "Jira", "Leadership"],
    address: {
      street: "Jl. Diponegoro No. 88",
      city: "Surabaya",
      province: "Jawa Timur",
      postalCode: "60241"
    },
    joinedDate: "2020-08-22"
  },
  {
    id: 4,
    firstName: "Dewi",
    lastName: "Lestari",
    fullName: "Dewi Lestari",
    age: 30,
    gender: "Female",
    email: "dewi.lestari@example.com",
    phone: "+62 821-5566-7788",
    isActive: true,
    role: "Data Analyst",
    skills: ["Python", "SQL", "Tableau", "Excel"],
    address: {
      street: "Jl. Malioboro No. 5",
      city: "Yogyakarta",
      province: "DI Yogyakarta",
      postalCode: "55271"
    },
    joinedDate: "2021-11-05"
  },
  {
    id: 5,
    firstName: "Rizky",
    lastName: "Fauzan",
    fullName: "Rizky Fauzan",
    age: 23,
    gender: "Male",
    email: "rizky.fauzan@example.com",
    phone: "+62 878-9900-1122",
    isActive: true,
    role: "Backend Developer",
    skills: ["Go", "PostgreSQL", "Docker"],
    address: {
      street: "Jl. Sudirman No. 101",
      city: "Semarang",
      province: "Jawa Tengah",
      postalCode: "50132"
    },
    joinedDate: "2024-02-01"
  }
];



// ------ Show Only name of persons ------- 
// console.log('Start');

// persons.forEach(person => {

//     // Simulation wait for get data
//     for(let i = 0; i < 10000000; i++){
//         let date = new Date();

//     }
//     console.log(person.fullName)

// });
// console.log('End');

//  ------ Asynchronus Callback and JSON With AJAX -----

function getPersonData(url,success,error){
  let xhr = new XMLHttpRequest();

  xhr.onreadystatechange = function(){
    if( xhr.readyState === 4){
      if(xhr.status === 200){
        success(xhr.response);
      } else if (xhr.status === 404){
        error();
      }
    }
  }

  // Run
  xhr.open('get',url);
  xhr.send();
}


// function success(){}
// function error(){}

// Call function

// getPersonData('persons.json', results => {
  //   const persons = JSON.parse(results);
//   persons.forEach(person => {
  //     console.log(person.fullName);
  //     /* Budi Santoso
  //     Siti Aminah
  //     Andi Pratama
  //     Dewi Lestari
  //     Rizky Fauzan*/
  //   });
  // }, () => {
    
    // });
    // console.log('End');
    
    
    
// ====== try AJAX with JQuery ======
console.log('Start');
$.ajax({
  url: 'persons.json',
  success: (person) => {
    person.forEach(person => {
        console.log(person.fullName);
        // Budi Santoso
  //     Siti Aminah
  //     Andi Pratama
  //     Dewi Lestari
  //     Rizky Fauzan*/
    // [{…}, {…}, {…}, {…}, {…}]
    })
  },
  error: (e) => {
    console.log(e.responseText);
    
  }
})
console.log('End');