const girl = document.getElementById('girl');
const jury = document.getElementById('jury');
const message = document.getElementById('message');
const dialogueBox = document.getElementById('dialogue-box');
const dialogueText = document.getElementById('dialogue-text');

let girlX = 100;
let girlY = 0;
const speed = 10;
const stageHeight = 100;
let showingDialogue = false;
let dialogueIndex = 0;
let movingLeft = false;
let movingRight = false;

// 💬 Partes del mensaje largo, divididas en frases
const dialogues = [
  "Ahora le daremos entrega al título de la mejor novia del mundo a la niña más hermosa de este mundo: mi amada Alejandra.",
  "Desde que te conocí me di cuenta que eras una chica diferente al resto.",
  "Me di cuenta que tenías una dulzura que muy pocas personas tienen.",
  "Y aunque al principio tuve miedo de enamorarme, en el fondo mi corazón sabía que eras especial.",
  "A medida que te fui conociendo, me di cuenta que en tan poco tiempo ya te habías convertido en una de las personas más importantes de mi mundo.",
  "Y que solo quería que fuéramos novios y compartir todo lo que he podido compartir contigo en estos 6 meses.",
  "¿Quién diría que en menos de un año pude vivir tantas cosas junto a ti?",
  "Pude estar en uno de tus mejores momentos y sé que estaré para muchos más.",
  "Desde lo más profundo de mi corazón te digo que de verdad te amo.",
  "Para mí, después de Dios, eres lo más importante.",
  "Aunque a veces las cosas se pongan difíciles o discutamos, sé que siempre las vamos a arreglar.",
  "Porque nos amamos como nadie.",
  "Te amo. Quiero tener una vida entera contigo.",
  "Sinceramente, jamás aprendería a vivir sin ti.",
  "Te amo con todo mi corazón y para mí es un honor decir: esa chica es mi novia. ❤️"
];

function updatePosition() {
  girl.style.left = girlX + 'px';
  girl.style.bottom = girlY + 'px';
}

function checkCollision() {
  const girlRect = girl.getBoundingClientRect();
  const juryRect = jury.getBoundingClientRect();

  const isColliding = !(
    girlRect.right < juryRect.left ||
    girlRect.left > juryRect.right ||
    girlRect.bottom < juryRect.top ||
    girlRect.top > juryRect.bottom
  );

  if (isColliding && !showingDialogue) {
    startDialogue();
  }
}

function startDialogue() {
  showingDialogue = true;
  dialogueIndex = 0;
  showDialogue();
}

function showDialogue() {
  dialogueBox.classList.add('show');
  dialogueText.textContent = dialogues[dialogueIndex];
}

function nextDialogue() {
  dialogueIndex++;
  if (dialogueIndex < dialogues.length) {
    showDialogue();
  } else {
 dialogueBox.classList.remove('show');
message.style.display = 'block';
girl.src = './assets/girl-title.png';

// Mostrar escena final al tocar después del mensaje
document.addEventListener('click', showFinalSceneOnce);
}

function showFinalSceneOnce() {
  // Solo una vez
  document.removeEventListener('click', showFinalSceneOnce);
  setTimeout(() => {
    document.getElementById('final-scene').classList.add('show');
  }, 1000); // pequeño delay opcional
}
}

// Movimiento por teclado
document.addEventListener('keydown', (e) => {
  if (showingDialogue) return;

  switch (e.key) {
    case 'ArrowRight':
      girlX += speed;
      break;
    case 'ArrowLeft':
      girlX -= speed;
      break;
    case 'ArrowUp':
      if (girlY < stageHeight) girlY += speed;
      break;
    case 'ArrowDown':
      if (girlY > 0) girlY -= speed;
      break;
  }

  if (girlX < 0) girlX = 0;
  if (girlX > 765) girlX = 765;

  updatePosition();
  checkCollision();
});

// Avanzar diálogo con clic o Enter
document.addEventListener('click', () => {
  if (showingDialogue) nextDialogue();
});
document.addEventListener('keydown', (e) => {
  if (showingDialogue && e.key === 'Enter') {
    nextDialogue();
  }
});

// === 🎮 MOVIMIENTO EN CELULAR ===

// Zona de toque izquierda y derecha
const leftZone = document.createElement('div');
const rightZone = document.createElement('div');

leftZone.style.position = rightZone.style.position = 'absolute';
leftZone.style.top = rightZone.style.top = '0';
leftZone.style.bottom = rightZone.style.bottom = '0';
leftZone.style.width = rightZone.style.width = '50%';
leftZone.style.zIndex = rightZone.style.zIndex = '1000';
leftZone.style.left = '0';
rightZone.style.right = '0';

leftZone.id = 'left-touch-zone';
rightZone.id = 'right-touch-zone';

document.body.appendChild(leftZone);
document.body.appendChild(rightZone);

// Touch handlers
leftZone.addEventListener('touchstart', () => { movingLeft = true; });
leftZone.addEventListener('touchend', () => { movingLeft = false; });
rightZone.addEventListener('touchstart', () => { movingRight = true; });
rightZone.addEventListener('touchend', () => { movingRight = false; });

// Loop para mover desde touch
function mobileMovementLoop() {
  if (!showingDialogue) {
    if (movingLeft) girlX -= speed;
    if (movingRight) girlX += speed;

    if (girlX < 0) girlX = 0;
    if (girlX > 765) girlX = 765;

    updatePosition();
    checkCollision();
  }

  requestAnimationFrame(mobileMovementLoop);
}
mobileMovementLoop();

document.addEventListener('touchstart', (e) => {
  if (showingDialogue) return; // no se mueve durante diálogos

  const touch = e.touches[0];
  const screenX = touch.clientX;
  const screenY = touch.clientY;

  const girlRect = girl.getBoundingClientRect();
  const girlCenterX = girlRect.left + girlRect.width / 2;
  const girlCenterY = girlRect.top + girlRect.height / 2;

  const dx = screenX - girlCenterX;
  const dy = screenY - girlCenterY;

  // Determinar la dirección dominante
  if (Math.abs(dx) > Math.abs(dy)) {
    if (dx > 0) {
      moveGirl('right');
    } else {
      moveGirl('left');
    }
  } else {
    if (dy < 0) {
      moveGirl('up');
    } else {
      moveGirl('down');
    }
  }
});
