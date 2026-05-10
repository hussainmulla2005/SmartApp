// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    
    // Get form values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let isValid = true;
    
    // Validate name
    if(name === ""){
        document.getElementById("nameError").textContent = "Name is required";
        isValid = false;
    } else {
        document.getElementById("nameError").textContent = "";
    }
    
    // Validate email
    if(email === "" || !email.includes("@") || !email.includes(".")){
        document.getElementById("emailError").textContent = "Please enter a valid email";
        isValid = false;
    } else {
        document.getElementById("emailError").textContent = "";
    }
    
    // Show success message
    if(isValid){
        document.getElementById("formMsg").textContent = "Message sent successfully!";
    }
});

// Quiz Function
function checkAnswer(answer){
    let resultElement = document.getElementById("quizResult");
    
    // Remove previous classes
    resultElement.classList.remove('correct', 'wrong');
    
    // Check answer and show result
    if(answer === 'correct'){
        resultElement.textContent = " Correct! Pizza base is made from dough.";
        resultElement.classList.add('correct');
    } else {
        resultElement.textContent = " Wrong! Try again - pizza base is made from dough.";
        resultElement.classList.add('wrong');
    }
    
    // Make result visible
    resultElement.style.display = 'block';
}

let unused=1;