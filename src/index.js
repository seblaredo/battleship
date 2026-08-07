import "./styles.css";
import { Player } from "./Player.js";
import { DomManager } from "./DomManager.js";

let domManager = new DomManager();
let player = new Player("player");
let computer = new Player("computer");
let gameStarted = false;
let gameOver = false;
let currentLength = 5;
let computerLength = 5;

domManager.populatePlayerBoard(player.board.board);
domManager.populateComputerBoard(computer.board.board);
domManager.changeMessage(
  "Click your board (bottom) to start placing your ships! Currently placing length: 5",
);

domManager.computerDomBoard.addEventListener("click", (e) => {
  if (e.target.classList.length === 2) {
    if (gameStarted && !gameOver) {
      let coords = [...e.target.classList];
      try {
        computer.board.receiveAttack(coords[0], coords[1]);
        domManager.changeErrorMessage("");
        domManager.populateComputerBoard(computer.board.board);
        const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
        let succesful = false;
        while (!succesful) {
          try {
            const randomLetter =
              letters[Math.floor(Math.random() * letters.length)];
            const randomNumber = Math.floor(Math.random() * 10 + 1);
            player.board.receiveAttack(randomLetter, randomNumber);
            succesful = true;
            domManager.populatePlayerBoard(player.board.board);
          } catch (error) {
            console.warn(error.message + " trying again...");
          }
        }
        if(computer.board.allSunk()){
          gameOver = true;
          domManager.changeMessage("Player wins! Reload to restart");
        } else if (player.board.allSunk()){
          gameOver = true;
          domManager.changeMessage("Computer wins! Reload to restart");
        }
      } catch (error) {
        domManager.changeErrorMessage(error.message);
      }
    }
  }
});

domManager.domBoard.addEventListener("click", (e) => {
  if (e.target.classList.length === 2) {
    if (!gameStarted && !gameOver) {
      let coords = [...e.target.classList];
      try {
        player.board.placeShip(
          coords[0],
          coords[1],
          prompt("Direction of ship (n, s, e, w)"),
          currentLength,
        );
        domManager.changeErrorMessage("");
      } catch (error) {
        domManager.changeErrorMessage(error.message);
      }
      placeShipHandler();
      domManager.populatePlayerBoard(player.board.board);
      if (player.board.ships.length === 5) {
        gameStarted = true;
        domManager.changeMessage(
          "Start playing! Press computer board (top) to attack",
        );
        placeComputerShips();
      }
    }
  }
});

function placeShipHandler() {
  switch (player.board.ships.length) {
    case 0:
      currentLength = 5;
      domManager.changeMessage(`Currently placing ship of length: 5`);
      break;
    case 1:
      currentLength = 4;
      domManager.changeMessage(`Currently placing ship of length: 4`);
      break;
    case 2:
      currentLength = 3;
      domManager.changeMessage(`Currently placing ship of length: 3`);
      break;
    case 3:
      currentLength = 3;
      domManager.changeMessage(`Currently placing ship of length: 3`);
      break;
    case 4:
      currentLength = 2;
      domManager.changeMessage(`Currently placing ship of length: 2`);
      break;
      deafult: break;
  }
}

function computerShipAmountHandler() {
  switch (computer.board.ships.length) {
    case 0:
      computerLength = 5;
      break;
    case 1:
      computerLength = 4;
      break;
    case 2:
      computerLength = 3;
      break;
    case 3:
      computerLength = 3;
      break;
    case 4:
      computerLength = 2;
      break;
      deafult: break;
  }
}

function placeComputerShips() {
  while (computer.board.ships.length !== 5) {
    try {
      computerShipAmountHandler();
      const directions = ["n", "s", "e", "w"];
      const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
      const randomDirection =
        directions[Math.floor(Math.random() * directions.length)];
      const randomLetter = letters[Math.floor(Math.random() * letters.length)];
      const randomNumber = Math.floor(Math.random() * 10 + 1);
      computer.board.placeShip(
        randomLetter,
        randomNumber,
        randomDirection,
        computerLength,
      );
    } catch (error) {
      console.warn(error.message + " trying again...");
    }
  }
  domManager.populateComputerBoard(computer.board.board);
}
