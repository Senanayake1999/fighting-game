const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let character = "";

// Sprite
const sprite = new Image();

// Player
let player = {
  x: 100,
  y: 300,
  width: 64,
  height: 64,
  velocityY: 0,
  jumping: false,
  hp: 100,
  lastAttack: 0
};

// Enemy
let enemy = {
  x: 600,
  y: 300,
  width: 50,
  height: 50,
  hp: 100,
  lastAttack: 0
};

// Fireballs
let fireballs = [];

// Controls
let keys = {};
document.addEventListener("keydown", e => keys[e.key.toLowerCase()] = true);
document.addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);

const gravity = 0.5;

// Character select
function selectCharacter(type) {
  character = type;

  if (type === "ninja") {
    sprite.src = "https://i.imgur.com/JYUB0m3.png";
  } else {
    sprite.src = "https://i.imgur.com/JYUB0m3.png";
  }

  document.getElementById("menu").style.display = "none";
  canvas.style.display = "block";

  gameLoop();
}

// Game loop
function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Movement
  if (keys["a"]) player.x -= 5;
  if (keys["d"]) player.x += 5;

  if (keys["w"] && !player.jumping) {
    player.velocityY = -10;
    player.jumping = true;
  }

  player.y += player.velocityY;
  player.velocityY += gravity;

  if (player.y >= 300) {
    player.y = 300;
    player.jumping = false;
  }

  // Enemy follow
  if (enemy.x > player.x) enemy.x -= 2;
  else enemy.x += 2;

  let now = Date.now();

  // Player attack
  if (keys[" "] && now - player.lastAttack > 300) {
    if (Math.abs(player.x - enemy.x) < 60) {
      enemy.hp -= 5;
    }
    player.lastAttack = now;
  }

  // Fireball
  if (keys["f"]) {
    fireballs.push({ x: player.x + 50, y: player.y + 20 });
  }

  fireballs.forEach((f, i) => {
    f.x += 7;
    ctx.fillStyle = "orange";
    ctx.fillRect(f.x, f.y, 10, 5);

    if (Math.abs(f.x - enemy.x) < 30) {
      enemy.hp -= 10;
      fireballs.splice(i, 1);
    }
  });

  // Enemy attack
  if (Math.abs(enemy.x - player.x) < 60 && now - enemy.lastAttack > 800) {
    player.hp -= 5;
    enemy.lastAttack = now;
  }

  // Draw player
  ctx.drawImage(sprite, player.x, player.y, player.width, player.height);

  // Draw enemy
  ctx.fillStyle = "red";
  ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);

  // Health bars
  ctx.fillStyle = "lime";
  ctx.fillRect(20, 20, player.hp * 2, 15);
  ctx.fillRect(580, 20, enemy.hp * 2, 15);

  // End
  ctx.fillStyle = "white";
  ctx.font = "30px Arial";

  if (enemy.hp <= 0) {
    ctx.fillText("🏆 YOU WIN!", 300, 200);
    return;
  }

  if (player.hp <= 0) {
    ctx.fillText("💀 YOU LOSE!", 300, 200);
    return;
  }

  requestAnimationFrame(gameLoop);
}