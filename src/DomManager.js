class DomManager {
  constructor() {
    this.domBoard = document.querySelector("#board");
    this.computerDomBoard = document.querySelector("#computerBoard");
    this.testDiv = document.querySelector("#messages");
    this.errorDiv = document.querySelector("#errors");
  }

  populatePlayerBoard(board) {
    this.domBoard.replaceChildren();
    let empty = document.createElement("p");
    this.domBoard.append(empty);
    for (let r = 0; r < 11; r++) {
      for (let c = 0; c < 10; c++) {
        if (r === 0) {
          let letter = document.createElement("p");
          letter.textContent = String.fromCharCode("A".charCodeAt(0) + c);
          this.domBoard.append(letter);
        } else {
          let boardElement = document.createElement("div");
          let square = board[r - 1][c];
          boardElement.classList.add(String.fromCharCode(c + "A".charCodeAt(0)));
          boardElement.classList.add(r);
          if (square === "0") {
          } else if (square === "X") {
            boardElement.id = "hit";
          } else if ([...square].includes("X")) {
            boardElement.id = "shiphit";
          } else {
            boardElement.id = "ship";
          }
          this.domBoard.append(boardElement);
        }
      }
      let number = document.createElement("p");
      if (r !== 10) {
        number.textContent = r + 1;
        this.domBoard.append(number);
      }
    }
  }

  populateComputerBoard(board) {
    this.computerDomBoard.replaceChildren();
    let empty = document.createElement("p");
    this.computerDomBoard.append(empty);
    for (let r = 0; r < 11; r++) {
      for (let c = 0; c < 10; c++) {
        if (r === 0) {
          let letter = document.createElement("p");
          letter.textContent = String.fromCharCode("A".charCodeAt(0) + c);
          this.computerDomBoard.append(letter);
        } else {
          let boardElement = document.createElement("div");
          let square = board[r - 1][c];
          boardElement.classList.add(String.fromCharCode(c + "A".charCodeAt(0)));
          boardElement.classList.add(r);
          if (square === "0") {
          } else if (square === "X") {
            boardElement.id = "hit";
          } else if ([...square].includes("X")) {
            boardElement.id = "shiphit";
          } 
          this.computerDomBoard.append(boardElement);
        }
      }
      let number = document.createElement("p");
      if (r !== 10) {
        number.textContent = r + 1;
        this.computerDomBoard.append(number);
      }
    }
  }

  changeMessage(message){
    this.testDiv.textContent = message;
  }

  changeErrorMessage(message){
    this.errorDiv.textContent = message;
  }
}

export { DomManager };
