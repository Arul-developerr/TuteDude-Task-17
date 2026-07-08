const divide = (a, b) => {
    return new Promise((resolve, reject) => {
        if (b === 0) {
            reject("Division by zero not allowed");
        } else {
            const c = a / b;
            resolve(`The Result: ${c}`); 
        }
    });
};

divide(10, 4).then((data) => {
    console.log(data);
}).catch((error) => {
    console.log(error); 
});

divide(20, 2).then((data) => {
    console.log(data);
})
.catch((error) => {
    console.log(error); 
});

divide(60, 4.5).then((data) => {
    console.log(data);
}).catch((error) => {
    console.log(error); 
});

divide(10, 0).then((data) => {
    console.log(data);
}).catch((error) => {
    console.log(error); 
});
