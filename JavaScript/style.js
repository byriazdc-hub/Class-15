// Grade Point Calculate

let mark = 32;


if (mark >= 0 && mark <=32) {
    console.log("Your Mark", mark);
    console.log("Grade: F");
    console.log("Your GPA: 0.00 ");
}
else if (mark >= 33 && mark <= 39) {
    console.log("Your Mark", mark);
    console.log("Grade: D");
    console.log("Your GPA: 1.00 ");
}

else if (mark >= 40 && mark <= 49) {
    console.log("Your Mark", mark);
    console.log("Grade: C");
    console.log("Your GPA: 2.00 ");
}

else if (mark >= 50 && mark <= 59) {
    console.log("Your Mark", mark);
    console.log("Grade: B");
    console.log("Your GPA: 3.00 ");
}

else if (mark >= 60 && mark <= 69) {
    console.log("Your Mark", mark);
    console.log("Grade: A-");
    console.log("Your GPA: 3.50 ");
}
else if (mark >= 70 && mark <= 79) {
    console.log("Your Mark", mark);
    console.log("Grade: A");
    console.log("Your GPA: 4.00 ");
}
else if (mark >= 80 && mark <= 100) {
    console.log("Your Mark", mark);
    console.log("Grade: A+");
    console.log("Your GPA: 5.00 ");
}

else {
    console.log("Invalid Mark.");

}