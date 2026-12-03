$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(
      -50,
      canvas.height - 10,
      canvas.width + 100,
      200,
      "rgb(118, 0, 233)",
    ); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    // toggleGrid();

    // TODO 2 - Create Platforms
    createPlatform(200, 620, 180, 20, "hotpink");
    createPlatform(450, 510, 180, 20, "cyan");
    createPlatform(720, 410, 180, 20, "lime");
    createPlatform(980, 320, 180, 20, "orange");
    createPlatform(680, 210, 180, 20, "yellow");
    createPlatform(360, 160, 180, 20, "purple");

    // TODO 3 - Create Collectables
    createCollectable("diamond", 510, 460, 0.5, 0.7);
    createCollectable("database", 1040, 270, 0, 0);
    createCollectable("grace", 420, 110, 0.5, 0.7);

    // TODO 4 - Create Cannons
    createCannon("top", 400, 2000);
    createCannon("right", 450, 2500);
    createCannon("left", 250, 3000);

    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
