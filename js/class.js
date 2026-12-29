 let percentage = 78;
 let grade;
 if (percentage >= 85) {
 grade = "A";
 } else if (percentage >= 70) {
 grade = "B";
 } else if (percentage >= 60) {
 grade = "C";
 } else if (percentage >= 50) {
 grade = "D";
 } else {
 grade = "F";
 }
 document.write("Percentage: " + percentage + "%<br>");
 document.write("Grade: " + grade);


 let num = 10;
 document.write("<b>Table of " + num + "</b><br>");
 for (let i = 1; i <= 20; i++) {
 document.write(num + " x " + i + " = " + (num * i) + "<br>");
 }
`<br></br>`


 // while loop: add the marks of 4 quizzes
 let quiz = 1;
 let total = 0;
 while (quiz <= 4) {
 total += 8; // each quiz scored 8
 quiz++;
 }

` <br></br>`

 document.write("Total of 4 quizzes: " + total + "<br>");
 // do...while runs at least once
 let count = 10;
 do {
 document.write("count is " + count + "<br>");
 count++;
 } while (count < 10);