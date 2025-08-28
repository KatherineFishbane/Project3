"use strict";
const app = new PIXI.Application();
loadImages();

let stage;
let assets;

let sceneWidth, sceneHeight;



let startScene;
let gameScene,fishCurs, fish;
let endScene;
let winScene;


let fishes = [];
let fishTypes = [];
let mossy = [];

let hunger;
let cleanliness;
let temp;

let hasBegun;

let warningLabel;

let mossContainer;

let music;

//loads images and calls setup
async function loadImages() {
    
    PIXI.Assets.addBundle("sprites", {
      fishCursor: "images/curs0r.png",
      placeHolderFish: "images/placeHolderFish.png",
      moss: "images/moss.png",
      anchovy: "images/anchovhy.png",
      beta: "images/beta.png",
      blenny: "images/blennyFish.png",
      butterfly: "images/butterfly.png",
      clown: "images/clownTown.png",
      cusk: "images/cuskfish.png",
      blue: "images/glo-blue.png",
      green: "images/glo-green.png",
      pink: "images/glo-pink.png",
      goldFish: "images/goldfish.png",
      helio: "images/helio.png",
      jelly: "images/Jellyfish.png",
      lion: "images/lionfish.png",
      morray: "images/morrayEel.png",
      octopus: "images/octopus.png",
      rat: "images/rattailfish.png",
      tetra: "images/Tetra.png",
      leed: "images/theRareAndExtinctLeed.png",
    });
  
    
    assets = await PIXI.Assets.loadBundle("sprites", (progress) => {
      //console.log(`progress=${(progress * 100).toFixed(2)}%`); 
    });
  
    setup();
  }

  //sets gamescenes and stats to default values, Creates the cursor and an array filled with all the possible fish textures
  async function setup() {
    await app.init({ width: 1200, height: 800 });

    document.body.appendChild(app.canvas);

    stage = app.stage;
    sceneWidth = app.renderer.width;
    sceneHeight = app.renderer.height;

    startScene = new PIXI.Container();
    stage.addChild(startScene);

    gameScene = new PIXI.Container();
    gameScene.visible = false;
    stage.addChild(gameScene);

    endScene = new PIXI.Container();
    endScene.visible = false;
    stage.addChild(endScene);

    winScene = new PIXI.Container();
    winScene.visible = false;
    stage.addChild(winScene);

    mossContainer = new PIXI.Container();
    gameScene.addChild(mossContainer);

    createLabelsAndButtons();

    app.ticker.add(gameLoop);

    fishCurs = new Cursor(assets.fishCursor);
    gameScene.addChild(fishCurs);

    fishTypes.push(assets.placeHolderFish);
    fishTypes.push(assets.anchovy);
    fishTypes.push(assets.beta);
    fishTypes.push(assets.blenny);
    fishTypes.push(assets.butterfly);
    fishTypes.push(assets.clown);
    fishTypes.push(assets.cusk);
    fishTypes.push(assets.blue);
    fishTypes.push(assets.green);
    fishTypes.push(assets.pink);
    fishTypes.push(assets.goldFish);
    fishTypes.push(assets.helio);
    fishTypes.push(assets.jelly);
    fishTypes.push(assets.lion);
    fishTypes.push(assets.morray);
    fishTypes.push(assets.octopus);
    fishTypes.push(assets.rat);
    fishTypes.push(assets.tetra);
    fishTypes.push(assets.leed);
    hunger = 150;
    cleanliness = 50;
    temp = 50;
    hasBegun = false;

    //for some reason when I put this in create labels and buttons it broke?
    warningLabel = new PIXI.Text("", {
        fill: 0xff0000,
        fontSize: 24,
        fontFamily: "Georgia",
        stroke: 0x000000,
        strokeThickness: 2,
    });
    warningLabel.anchor.set(1, 0);
    warningLabel.x = sceneWidth - 10;
    warningLabel.y = 10;
    gameScene.addChild(warningLabel);

    setInterval(() => {
        if (gameScene.visible && hasBegun && cleanliness > 80 && temp > 80) {
            createFish();
        }
    }, 10000);

}

//creates most of the text styles and button styles
function createLabelsAndButtons() {
    let buttonStyle = {
        fill: 0xff0000,
        fontSize: 96,
        fontFamily: "Georgia",
    };


    let startLabel1 = new PIXI.Text("Aquarius", {
        fill: 'blue',
        fontSize: 96,
        fontFamily: "Georgia",
        stroke: 0xff0000,
        strokeThickness: 6,
    });
    startLabel1.x = 50;
    startLabel1.y = 120;
    startScene.addChild(startLabel1);

    let startLabel2 = new PIXI.Text("Hey would you mind watching my fish? I'll be back in a bit", {
        fill: 'blue',
        fontSize: 30,
        fontFamily: "Georgia",
        stroke: 0xff0000,
        strokeThickness: 6,
    });
    startLabel2.x = 50;
    startLabel2.y = 260;
    startScene.addChild(startLabel2);

    let startLabel3 = new PIXI.Text("Just feed them and clean the tank! oh and the heater is broken so you may need to adjust the temp", {
        fill: 'blue',
        fontSize: 20,
        fontFamily: "Georgia",
        stroke: 0xff0000,
        strokeThickness: 6,
    });
    startLabel3.x = 50;
    startLabel3.y = 380;
    startScene.addChild(startLabel3);


    let startButton = new PIXI.Text("Enter", buttonStyle);
    startButton.x = sceneWidth / 2 - startButton.width / 2;
    startButton.y = sceneHeight - 100;
    startButton.interactive = true;
    startButton.buttonMode = true;
    startButton.on("pointerup", startGame);
    startButton.on("pointerover", (e) => (e.target.alpha = 0.7));
    startButton.on("pointerout", (e) => (e.target.alpha = 1.0));
    startScene.addChild(startButton);

    
    let gameButtonStyle = {
        fill: 0x00ff00,
        fontSize: 48,
        fontFamily: "Georgia",
        stroke: 0x000000,
        strokeThickness: 4,
    };

    let adjustTempButton = new PIXI.Text("Temp", gameButtonStyle);
    adjustTempButton.x = 50;
    adjustTempButton.y = 50;
    adjustTempButton.interactive = true;
    adjustTempButton.buttonMode = true;
    adjustTempButton.on("pointerup", adjustTemp);
    adjustTempButton.on("pointerover", (e) => (e.target.alpha = 0.7));
    adjustTempButton.on("pointerout", (e) => (e.target.alpha = 1.0));
    gameScene.addChild(adjustTempButton);

    let adjustHungerButton = new PIXI.Text("Feed", gameButtonStyle);
    adjustHungerButton.x = 50;
    adjustHungerButton.y = 150;
    adjustHungerButton.interactive = true;
    adjustHungerButton.buttonMode = true;
    adjustHungerButton.on("pointerup", adjustHunger);
    adjustHungerButton.on("pointerover", (e) => (e.target.alpha = 0.7));
    adjustHungerButton.on("pointerout", (e) => (e.target.alpha = 1.0));
    gameScene.addChild(adjustHungerButton);

    let adjustCleanlinessButton = new PIXI.Text("Clean", gameButtonStyle);
    adjustCleanlinessButton.x = 50;
    adjustCleanlinessButton.y = 250;
    adjustCleanlinessButton.interactive = true;
    adjustCleanlinessButton.buttonMode = true;
    adjustCleanlinessButton.on("pointerup", adjustCleanliness);
    adjustCleanlinessButton.on("pointerover", (e) => (e.target.alpha = 0.7));
    adjustCleanlinessButton.on("pointerout", (e) => (e.target.alpha = 1.0));
    gameScene.addChild(adjustCleanlinessButton);

    let endLabel = new PIXI.Text("you killed all the fish. I hope you are happy", {
        fill: 'blue',
        fontSize: 30,
        fontFamily: "Georgia",
        stroke: 0xff0000,
        strokeThickness: 6,
    });
    endLabel.x = 50;
    endLabel.y = 120;
    endScene.addChild(endLabel);

    let winLabel = new PIXI.Text("how did... whose fish are these? where did they come from? A winner is you", {
        fill: 'blue',
        fontSize: 25,
        fontFamily: "Georgia",
        stroke: 0xff0000,
        strokeThickness: 6,
    });
    winLabel.x = 50;
    winLabel.y = 120;
    winScene.addChild(winLabel);
}

//sets the game scene to visible when the start button is pressed
function startGame(){
    if (!music) {
        music = new Howl({
            src: ["music/Chi[p.mp3"],
            loop: true,             
            volume: 0.2,            
        });
    }
    music.play(); 
    startScene.visible = false;
    gameScene.visible = true;
}

//moves the cursor with the mouse and calls functions when required
function gameLoop() {

    let dt = 1 / app.ticker.FPS;
    if (dt > 1 / 12) dt = 1 / 12;

    let mousePosition = app.renderer.events.pointer.global;
    let amt = 6 * dt;
    let newX = lerp(fishCurs.x, mousePosition.x, amt);
    let newY = lerp(fishCurs.y, mousePosition.y, amt);

    let w2 = fishCurs.width / 2;
    let h2 = fishCurs.height / 2;
    fishCurs.x = clamp(newX, 0 + w2, sceneWidth - w2);
    fishCurs.y = clamp(newY, 0 + h2, sceneHeight - h2);


    for (let fish of fishes) {
        fish.update(dt);
    }
    //upon gamescene start with three fish
    if (fishes.length == 0 && gameScene.visible == true && hasBegun == false) {
        createFish();
        createFish();
        createFish();
       hasBegun = true;
    }
    //decreases stats when game is played
    if (gameScene.visible == true) {
        decreaseStats(dt);
    }
    //if hunger gets to low Kill That Fish!!!!!! same withe temp, cleanliness doesnt kill them
    if(hunger == 0){
        killThatFish();
        hunger = 80;
    }
    if(cleanliness == 0){
        temp -= 1;
        cleanliness = 15
    }
    if(temp == 0){
        temp = 80;
        killThatFish();
    }
    //if all the fish are dead end the game
    if(fishes.length == 0 && hasBegun == true){
        end();
    }
    
    updateWarnings();
    //if there are enough fishes your friend returns home
    if(fishes.length >= 10){
        winGame();
    }
}



let statTimer = 0;

//lowers stats and creates moss
function decreaseStats(dt) {
    statTimer += dt;

    if (statTimer >= 1) { 
        temp = Math.max(0, temp - 1);
        cleanliness = Math.max(0, cleanliness - (2 * fishes.length));
        hunger = Math.max(0, hunger - (3 * fishes.length));


        if (cleanliness <= 50 && mossy.length === 0) {
            createMoss(3); // Add 3 moss
        } else if (cleanliness <= 25 && mossy.length === 3) {
            createMoss(6); // Add 6 moss
        } else if (cleanliness == 0 && mossy.length === 9) {
            createMoss(15); // Add 15 moss
        }

        //console.log(`Stats: Hunger: ${hunger}, Cleanliness: ${cleanliness}, Temperature: ${temp}`);
        statTimer = 0; 
    }
}


//creates fish at random positions
function createFish() {
    //console.log("fish created #" + fishes.length);
    let len = fishTypes.length;
    let chosenFish = Math.floor(Math.random() * len);
    let fishAsset = fishTypes[chosenFish];
    
    
    let xFish = Math.random() * app.screen.width; 
    let yFish = Math.random() * app.screen.height; 
    
    fishes.push(new Fish(fishAsset, xFish, yFish));
    app.stage.addChild(fishes[fishes.length - 1]);
}

//maxes out hunger (upped to 175 after playtesters requests)
function adjustHunger(){
    hunger = 175;
}
//maxes out cleanliness and destroys the moss
function adjustCleanliness() {
    cleanliness = 175;

    
    mossy.forEach((moss) => {
        mossContainer.removeChild(moss);
        moss.destroy(); 
    });
    mossContainer.removeChildren();
    //commenting this out gives me an error?
    console.log(mossy.length);
    mossy = []; 
}

//maxes out temp
function adjustTemp(){
    temp = 175;
}

//creates moss at a random point
function createMoss(count) {
    for (let i = 0; i < count; i++) {
        let x = Math.random() * sceneWidth; 
        let y = Math.random() * sceneHeight; 

        let moss = new Moss(assets.moss, x, y);
        mossy.push(moss);
        gameScene.addChild(moss);
        mossContainer.addChild(moss);
    }
}

//upon game loss displays the game over screen
function end(){
    endScene.visible = true;
    gameScene.visible = false;

}

//deletes a fish and animates it dying
function killThatFish() {
    if (fishes.length > 0) {
        let fishToRemove = fishes.pop();
        showWarning("A fish has died. you monster");
        fishToRemove.alpha = 0.5; 
        
        
        setTimeout(() => {
            fishToRemove.remove(); 
            gameScene.removeChild(fishToRemove);
        }, 2000); 
    }
}
        
    

//low stats warning
function updateWarnings() {
    let warnings = [];

    if (hunger < 25) warnings.push("Your fish are starving, careful they might eat eachother!");
    if (temp < 25) warnings.push("Your fish are freezing, careful they might spill blood to warm up!");
    if(cleanliness<25) warnings.push("moss is clogging the heater its not a big deal but watch out");

    warningLabel.text = warnings.join("\n");
}

//dead fish warning
function showWarning(message) {
    let warning = new PIXI.Text(message, {
        fill: 0xff0000,
        fontSize: 36,
        fontFamily: "Georgia",
        stroke: 0x000000,
        strokeThickness: 4,
    });
    warning.anchor.set(0.5);
    warning.x = sceneWidth / 2;
    warning.y = 200; 

    gameScene.addChild(warning);

    
    setTimeout(() => {
        gameScene.removeChild(warning);
    }, 2000);
}

//sets the correct scenes upon winning the game
function winGame(){
    winScene.visible = true;
    gameScene.visible = false;
}

