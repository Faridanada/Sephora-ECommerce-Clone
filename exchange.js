function validateForm() {
  let first = document.forms["myForm"]["fname"].value;
  let last = document.forms["myForm"]["lname"].value;
  let address1 = document.forms["myForm"]["add1"].value;
  let address2 = document.forms["myForm"]["add2"].value;
  let phone = document.forms["myForm"]["mob"].value;
  
   
  if (first == "") {
    alert(" first input must be filled out");
    return false;
  }
else if(last == ""){
alert(" last input must be filled out");
    return false;

}
else if(address1 == ""){
alert("input must be filled out");
    return false;
}
else if(address2 == ""){
alert("input must be filled out");
    return false;
}
else{
alert("input must be filled out");
}

}
