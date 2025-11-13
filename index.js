import { catsData } from "./data.js"

const emotionRadios = document.getElementById("emotion-radios")
const getImageBtn = document.getElementById("get-image-btn")
const gifsOnlyOption = document.getElementById("gifs-only-option")
const memeModalInner = document.getElementById("meme-modal-inner")
const memeModal = document.getElementById("meme-modal")
const closeBtn = document.getElementById("meme-modal-close-btn")


emotionRadios.addEventListener("change",highlightCheckedOption)

getImageBtn.addEventListener("click",renderCat)

closeBtn.addEventListener("click",function(){
  memeModal.style.display = "none"
})


function renderCat(){
  const catObject = getsingleCatObject()

  memeModalInner.innerHTML = `<img class = "cat-img" src="./images/${catObject.image}"/>`
  memeModal.style.display = "flex"
}

function getsingleCatObject(){
  const catsArray = getMatchingCatsArray()
  if(catsArray.length===1){
    return catsArray[0]
  }else{
    const randomNumber = Math.floor(Math.random(catsArray)* catsArray.length)
    return catsArray[randomNumber]
  }
}



function getMatchingCatsArray(){
  if(document.querySelector(`input[type = "radio"]:checked`)){
    const isGif = gifsOnlyOption.checked;
    // console.log(isGif)
    // console.log(document.querySelector(`input[type = "radio"]:checked`).value)

    const selectedEmotion = document.querySelector(`input[type = "radio"]:checked`).value
    const MatchingCatsArray = catsData.filter(function(cat){
      // return cat.emotionTags.includes(selectedEmotion)
      if(isGif){
              return cat.emotionTags.includes(selectedEmotion) && cat.isGif === true
      }else{
        return cat.emotionTags.includes(selectedEmotion)
      }   
    })
   return MatchingCatsArray
  }
}


function highlightCheckedOption(e){
  const radios = document.getElementsByClassName("radio")
  for(let radio of radios){
    radio.classList.remove("highlight")
  }
  document.getElementById(e.target.id).parentElement.classList.add("highlight")
}

function getEmotionsArray(cats){
  const emotionsArray =[]
  for(let cat of cats){
  for(let emotion of cat.emotionTags){
 if(!emotionsArray.includes(emotion)){
  emotionsArray.push(emotion)
 }
  }
}
return emotionsArray
}

function renderEmotionsRadio(cats){
  let radioItems = ""
  const emotions = getEmotionsArray(cats)
  for(let emotion of emotions){
    radioItems += `<div class="radio">
    <label for="${emotion}">${emotion}</label>
    <input type ="radio" id = "${emotion}" value = "${emotion}" name ="emotions"/>
    </div>`
  }
  emotionRadios.innerHTML = radioItems
}
renderEmotionsRadio(catsData)

