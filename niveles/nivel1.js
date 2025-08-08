function startConstructorGame() {
  const player = {
    x: 375,
    y: 200,
    w: 80,
    h: 150,
    img: new Image()
  };
  player.img.src = 'assets/juego1/obrero-fixed.png';

  const herramientasImgs = [
    'assets/juego1/martillo.png',
    'assets/juego1/llave.png',
    'assets/juego1/casco.png',
  ];

  const fondoImg = new Image();
  fondoImg.src = 'assets/juego1/edificio.png';
  const herramientas = [];
  let gameTime = 10;
  let survived = true;

  const spawnInterval = setInterval(() => {
    const img = new Image();
    img.src = herramientasImgs[Math.floor(Math.random() * herramientasImgs.length)];
    herramientas.push({ x: Math.random() * (canvas.width - 30), y: -50, w: 35, h: 35, img });
  }, 500);

  const timer = setTimeout(() => {
    clearInterval(spawnInterval);
    clearInterval(interval);
    if (survived) startGame(2);
  }, gameTime * 1000);

  interval = setInterval(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (keys["ArrowLeft"]) player.x -= 5;
    if (keys["ArrowRight"]) player.x += 5;
    player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));

    ctx.drawImage(fondoImg, 0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.moveTo(player.x + player.w / 2, 0);
    ctx.lineTo(player.x + player.w / 2, player.y);
    ctx.stroke();

    ctx.drawImage(player.img, player.x, player.y, player.w, player.h);

    for (let i = 0; i < herramientas.length; i++) {
      const h = herramientas[i];
      h.y += 5;
      ctx.drawImage(h.img, h.x, h.y, h.w, h.h);

      if (collision(player, h)) {
        survived = false;
        clearInterval(spawnInterval);
        clearInterval(interval);
        clearTimeout(timer);
        endGame(false);
      }
    }

    for (let i = herramientas.length - 1; i >= 0; i--) {
      if (herramientas[i].y > canvas.height) herramientas.splice(i, 1);
    }

    ctx.fillStyle = "black";
    ctx.font = "16px sans-serif";
    ctx.fillText(`🛠️ Aguanta: ${Math.ceil(gameTime -= 0.05)}s`, 10, 20);
  }, 50);
}
