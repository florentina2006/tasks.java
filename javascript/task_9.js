//Arrow Function Version
const getStatusArrow = (name, marks) => {

    if (marks >= 40) {
        return `${name} has PASSED`;
    }

    else {
        return `${name} has FAILED`;
    }

};

console.log(getStatusArrow("Kabir", 35));
