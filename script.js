// Function jab koi button press hota hai (number ya operator)
function press(value){
    // Display me value add karta hai
    document.getElementById("display").value += value;
}

// Function display ko clear karta hai (C button)
function clearDisplay(){
    // Display empty kar deta hai
    document.getElementById("display").value = "";
}

// Function calculation ke liye (= button)
function calculate(){

    // Display se input value lete hain
    let result = document.getElementById("display").value;

    try {
        // Expression ko calculate karta hai (jaise 2+3*4)
        document.getElementById("display").value = eval(result);

    } catch (e) {
        // Agar koi error aaye (wrong input), to "Error" show karega
        document.getElementById("display").value = "Error";
    }
}