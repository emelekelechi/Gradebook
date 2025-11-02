// An array of five(5) student's object.
let studentGrade =[
  {
    name: "David",
    scores:{
      Task1: 38,
      Task2: 91,
      Task3: 55,
      Task4: 82,
      Task5: 48
    }
  },
  {
    name: "Emeka",
    scores:{
      Task1: 60,
      Task2: 23,
      Task3: 73,
      Task4: 45,
      Task5: 81
    }
  },
  {
    name: "Kelechi",
    scores:{
      Task1: 91,
      Task2: 83,
      Task3: 86,
      Task4: 79,
      Task5: 84
    }
  },
  {
    name: "Daniel",
    scores:{
      Task1: 15,
      Task2: 45,
      Task3: 60,
      Task4: 51,
      Task5: 30
    }
  },
  {
    name: "Geoffrey",
    scores:{
      Task1: 74,
      Task2: 61,
      Task3: 82,
      Task4: 89,
      Task5: 19
    }
  },
];

// calculating the average of an array of student's score using function
function getAverage(student){
  let scores= Object.values(student.scores);
  let total= scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}

// loop through the arrays using forEach() to get individual average
studentGrade.forEach(student => {
  console.log(student.name + "'s average is " + getAverage(student)); 
}); 


