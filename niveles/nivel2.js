function startRopeGame() {
  const player = {
    angle: 0,
    angularVelocity: 0,
    img: new Image(),
    x: 400,
    y: 200,
    falling: false,
    fallSpeed: 0
  };
  player.img.src = 'assets/juego2/pan.png';

  const background = new Image();
  background.src = 'assets/juego2/fondo.png';

  let gameTime = 8;
  let isFalling = false;

  interval = setInterval(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(background, 0, 0, canvas.width, canvas.height);

    if (!isFalling) {
      // Movimiento del personaje sobre la cuerda
      player.angularVelocity += (Math.random() - 0.5) * 0.01;
      player.angle += player.angularVelocity;

      if (keys["ArrowLeft"]) player.angle -= 0.04;
      if (keys["ArrowRight"]) player.angle += 0.04;

      player.angularVelocity *= 0.98;

      // Dibuja la cuerda
      ctx.fillStyle = "black";
      ctx.fillRect(0, 200, canvas.width, 5);

      // Dibuja personaje girando
      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.rotate(player.angle);
      ctx.drawImage(player.img, -40, -120, 80, 120);
      ctx.restore();

      // Temporizador
      ctx.fillStyle = "black";
      ctx.font = "16px sans-serif";
      ctx.fillText(`🎪 Aguanta: ${Math.ceil(gameTime -= 0.05)}s`, 10, 20);

      // Si se cae
      if (Math.abs(player.angle) > 0.7) {
        isFalling = true;
        player.fallSpeed = 0;
      }

    } else {
      // Animación de caída
      player.y += player.fallSpeed;
      player.fallSpeed += 1;

      ctx.fillStyle = "black";
      ctx.fillRect(0, 200, canvas.width, 5);

      ctx.drawImage(player.img, player.x - 40, player.y - 60, 80, 120);

      if (player.y > canvas.height + 100) {
        clearInterval(interval);
        endGame(false);
      }
    }
  }, 50);

  // Pasar al siguiente nivel si no cae
  setTimeout(() => {
    if (!isFalling) {
      clearInterval(interval);
      startGame(3);
    }
  }, gameTime * 1000);
}
