import { Ship } from "./Ship.js";

class Gameboard {
  //0 represents an empty space
  //X represents an empty hit space
  //Any number besides 0 represents
  //#X represents a space hit and with a ship (determined by the number)
  constructor() {
    this.board = [];
    for (let r = 0; r < 10; r++) {
      let row = [];
      for (let c = 0; c < 10; c++) {
        row.push("0");
      }
      this.board.push(row);
    }
    this.ships = [];
  }

  placeShip(letter, number, direction, length) {
    const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
    const row = number - 1;
    const col = letters.findIndex((item) => item === letter.toUpperCase());
    const ship = new Ship(length);
    if (row < 0 || row > 9 || col < 0 || col > 9){
      throw Error("Row or Column are not within bounds!");
      return;
    }
    if (direction === "n" && row - ship.length >= 0) {
      for (let i = 0; i < ship.length; i++) {
        if (this.board[row - i][col] !== "0") {
          throw Error("Ships overlap!");
          return;
        }
      }
      this.ships.push(ship);
      for (let i = 0; i < ship.length; i++) {
        this.board[row - i][col] = this.ships.length + "";
      }
    } else if (direction === "s" && row + ship.length <= 10) {
      for (let i = 0; i < ship.length; i++) {
        if (this.board[row + i][col] !== "0") {
          throw Error("Ships overlap!");
          return;
        }
      }
      this.ships.push(ship);
      for (let i = 0; i < ship.length; i++) {
        this.board[row + i][col] = this.ships.length + "";
      }
    } else if (direction === "e" && col + ship.length <= 10) {
      for (let i = 0; i < ship.length; i++) {
        if (this.board[row][col + i] !== "0") {
          throw Error("Ships overlap!");
          return;
        }
      }
      this.ships.push(ship);
      for (let i = 0; i < ship.length; i++) {
        this.board[row][col + i] = this.ships.length + "";
      }
    } else if (direction === "w" && col - ship.length >= 0) {
      for (let i = 0; i < ship.length; i++) {
        if (this.board[row][col - i] !== "0") {
          throw Error("Ships overlap!");
          return;
        }
      }
      this.ships.push(ship);
      for (let i = 0; i < ship.length; i++) {
        this.board[row][col - i] = this.ships.length + "";
      }
    } else {
      throw Error("Out of bounds!");
      return;
    }
  }

  receiveAttack(letter, number) {
    const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
    const row = number - 1;
    const col = letters.findIndex((item) => item === letter.toUpperCase());
    const check = [...this.board[row][col]];
    if (check.includes("X")) throw Error("Already a hit here!")
    else if(this.board[row][col] === "0"){
        this.board[row][col] = "X";
    } else {
        this.ships[Number(this.board[row][col]) - 1].hit();
        this.board[row][col] += "X";
    }
  }

  allSunk(){
    let done = true;
    for(const ship of this.ships){
      if (!ship.isSunk()){
        done = false;
        break;
      }
    }
    return done;
  }
}

export { Gameboard };
