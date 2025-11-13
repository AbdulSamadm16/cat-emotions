const continueBtn = document.getElementById("continue-btn");
const acceptTerms = document.getElementById("accept-terms")
const acceptMailList = document.getElementById("mail-list")

continueBtn.addEventListener("click", function () {
  if(acceptTerms.checked){
    console.log("terms accepted")
  }else{
    console.log("terms refused")
  }

    if(acceptMailList.checked){
    console.log("mail accepted")
  }else{
    console.log("mail refused")
  }
});

// create another label in html with text "add me to your mailing list"
// create a new input with type checkbox connect the checkbox to label
// when the continueBtn clicked after selecting checkbox console log newsletter subscribed, if not selected and btn clicked print, newsletter not subscribed
