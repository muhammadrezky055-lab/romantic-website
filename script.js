
const input = document.querySelector('input');
const button = document.querySelector('.send-btn');
const chatBox = document.querySelector('.chat-box');

const romanticText = [
  'hai sayangkuu yang cantik🥰💖',
  'gimana hari ini sayangku? 🥺',
  'aku cuma mau bilang...',
  'jangan terlalu capek yaa 🌷',
  'jangan juga suka lambat mam 💞',
  'dan jangan lupa...',
  'ada aku yang selalu smenunggu kamu sayangku 🤍',
  'gimana tamu bulanan nya sayang?🥰',
  'dan hari ini gimana mood ta sayang?😊',
  'aku harap semua aman aman aja yaa sayangku🥰',
  'aku akan tetap disini sayang tunggu ki🥰',
  'always love youu sayangku yang cantik🥰🥰🥰🥰',
  'i love you my future wife🥰😘'

];

const typingText = document.createElement('div');
typingText.classList.add('message','left');
chatBox.appendChild(typingText);

let textIndex = 0;
let charIndex = 0;

function typeAnimation(){

  if(textIndex < romanticText.length){

    const currentText = romanticText[textIndex];

    if(charIndex < currentText.length){

      typingText.innerHTML += currentText.charAt(charIndex);
      charIndex++;

      setTimeout(typeAnimation, 70);

    } else {

      typingText.innerHTML += '<br><br>';
      textIndex++;
      charIndex = 0;

      setTimeout(typeAnimation, 800);
    }
  }
}

// jalankan animasi mengetik
window.onload = () => {
  typeAnimation();
};

button.addEventListener('click', () => {

  const text = input.value.trim();

  if(text === '') return;

  const myMessage = document.createElement('div');
  myMessage.classList.add('message','right');
  myMessage.innerHTML = text;

  chatBox.appendChild(myMessage);

  input.value = '';

  chatBox.scrollTop = chatBox.scrollHeight;
});

input.addEventListener('keypress', function(e){
  if(e.key === 'Enter'){

    const text = input.value.trim();

    if(text === '') return;

    const myMessage = document.createElement('div');
    myMessage.classList.add('message','right');
    myMessage.innerHTML = text;

    chatBox.appendChild(myMessage);

    input.value = '';

    chatBox.scrollTop = chatBox.scrollHeight;
  }
});


