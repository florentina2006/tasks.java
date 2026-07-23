//Task 7: Skip or Stop Early
let students7 = [
    { name: "Riya", marks: 78 },
    { name: "Aman", marks: 85 },
    { name: "Zoya", marks: 92 },
    { name: "Kabir", marks: 65 }
];

for (let i = 0; i < students7.length; i++) {

    if (students7[i].marks < 70) {
        continue;
    }

    console.log(`${students7[i].name}: ${students7[i].marks} marks`);
}
