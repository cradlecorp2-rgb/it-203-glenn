$(document).ready(function(){

    var users = []; // store users in array

    // Switch to Login
    $("#showLogin").click(function(){
        $("#registerForm").hide();
        $("#loginForm").show();
    });

    // Switch to Register
    $("#showRegister").click(function(){
        $("#loginForm").hide();
        $("#registerForm").show();
    });

    // Register
    $("#registerBtn").click(function(){

        var fname = $("#fname").val();
        var mname = $("#mname").val();
        var lname = $("#lname").val();
        var email = $("#regEmail").val();
        var password = $("#regPassword").val();

        if(fname != "" && lname != "" && email != "" && password != ""){

            var user = {
                firstname: fname,
                middlename: mname,
                lastname: lname,
                email: email,
                password: password
            };

            users.push(user);

            $("#popupText").html(
                "Registration Successful!<br><br>" +
                "Name: " + fname + " " + mname + " " + lname + "<br>" +
                "Email: " + email
            );

            $("#popupBox").show();

        } else {
            alert("Please fill all required fields");
        }
    });

    // Login
    $("#loginBtn").click(function(){

        var email = $("#loginEmail").val();
        var password = $("#loginPassword").val();
        var found = false;
        var fullname = "";

        for(var i = 0; i < users.length; i++){
            if(users[i].email == email && users[i].password == password){
                found = true;
                fullname = users[i].firstname + " " + users[i].lastname;
                break;
            }
        }

        if(found){
            $("#popupText").html(
                "Login Successful!<br><br>Welcome " + fullname
            );
            $("#popupBox").show();
        } else {
            alert("Invalid email or password");
        }

    });

    $("#closePopup").click(function(){
        $("#popupBox").hide();
    });

    $("#buy").click(function(){
        alert("Thank you for Purchasing");
    });

    $("#add").click(function(){
        alert("Added to Cart");
    });

    $("#buys").click(function(){
        alert("Thank you for Purchasing");
    });

    $("#adds").click(function(){
        alert("Added to Cart");
    });
    
    $("#buyss").click(function(){
        alert("Thank you for Purchasing");
    });

    $("#ads").click(function(){
        alert("Added to Cart");
    });


});