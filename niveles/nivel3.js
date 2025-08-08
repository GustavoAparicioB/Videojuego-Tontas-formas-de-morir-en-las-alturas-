function startGloboGame() {
  const player = {
    x: canvas.width / 2 - 20,
    y: canvas.height - 300,
    w: 120,
    h: 160,
    vy: -2,
    gravity: 0.3
  };

  let thrustCounter = 0;
  let elapsedTime = 0;
  const gameDuration = 10;
  let wind = (Math.random() * 1.2 - 0.6);
  const birds = [];

  const rocketImg = new Image();
  rocketImg.src = "assets/juego3/cohete.png";

  const bgImg = new Image();
  bgImg.src = "assets/juego3/fondo.png";

  const birdImages = [
    new Image(),
    new Image(),
    new Image()
  ];
  birdImages[0].src = "assets/juego3/pajaro1.png";
  birdImages[1].src = "assets/juego3/pajaro2.png";
  birdImages[2].src = "assets/juego3/pajaro3.png";

  function spawnBird() {
    const type = Math.floor(Math.random() * 3);
    const width = 80;
    const height = 80;
    const x = Math.random() * (canvas.width - width - 60) + 30;
    birds.push({ x, y: -height, w: width, h: height, type });
  }

  const birdSpawner = setInterval(spawnBird, 1200);

  interval = setInterval(() => {
    ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.03) wind = (Math.random() * 1.2 - 0.6);

    player.vy += player.gravity;
    player.y += player.vy;
    player.x += wind;

    if (keys["ArrowLeft"]) player.x -= 4;
    if (keys["ArrowRight"]) player.x += 4;

    if (keys["ArrowUp"]) {
      thrustCounter++;
      keys["ArrowUp"] = false;
    }

    if (keys["ArrowDown"]) {
      clearInterval(birdSpawner);
      clearInterval(interval);
      endGame(false);
      return;
    }

    if (thrustCounter >= 4) {
      player.vy = -6;
      thrustCounter = 0;
    }

    ctx.drawImage(rocketImg, player.x, player.y, player.w, player.h);

    birds.forEach((b) => {
      b.y += 3;
      ctx.drawImage(birdImages[b.type], b.x, b.y, b.w, b.h);

      if (
        player.x < b.x + b.w &&
        player.x + player.w > b.x &&
        player.y < b.y + b.h &&
        player.y + player.h > b.y
      ) {
        clearInterval(birdSpawner);
        clearInterval(interval);
        endGame(false);
      }
    });

    ctx.fillStyle = "black";
    ctx.font = "16px sans-serif";
    ctx.fillText(`🕒 Tiempo: ${(gameDuration - elapsedTime).toFixed(1)}s`, 10, 20);
    ctx.fillText(`💨 Viento: ${wind.toFixed(2)}`, 10, 40);

    if (
      player.y + player.h > canvas.height ||
      player.y < 0 ||
      player.x < 0 ||
      player.x + player.w > canvas.width
    ) {
      clearInterval(birdSpawner);
      clearInterval(interval);
      endGame(false);
      return;
    }

    elapsedTime += 0.05;
    if (elapsedTime >= gameDuration) {
      clearInterval(interval);
      clearInterval(birdSpawner);
      endGame(true);
    }
  }, 50);
}
