import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";

test("Gameboard places a ship succesfully", () => {
  const gameBoard = new Gameboard();
  gameBoard.placeShip("A", 1, "s", 3);
  expect(gameBoard.board[0][0]).toMatch("1");
  expect(gameBoard.board[1][0]).toMatch("1");
  expect(gameBoard.board[2][0]).toMatch("1");
  expect(gameBoard.board[3][0]).toMatch("0");
});

test("Gameboard returns error when out of bounds", () => {
  const gameBoard = new Gameboard();
  expect(() => gameBoard.placeShip("A", 1, "n", 4)).toThrow(Error);
});

test("Gameboard returns error if ships overlap", () => {
  const gameBoard = new Gameboard();
  gameBoard.placeShip("A", 1, "s", 3);
  expect(() => gameBoard.placeShip("C", 1, "w", 3)).toThrow(Error);
});

test("Receives attacks, marks them, and sends hit to boat", () => {
  const gameBoard = new Gameboard();
  gameBoard.placeShip("B", 2, "s", 3);
  gameBoard.placeShip("C", 2, "s", 3);
  gameBoard.receiveAttack("B", 2);
  gameBoard.receiveAttack("C", 3);
  expect(gameBoard.board[1][1]).toMatch("1X");
  expect(gameBoard.board[2][2]).toMatch("2X");
});

test("Marks hits that didnt land", () => {
  const gameBoard = new Gameboard();
  gameBoard.placeShip("B", 2, "s", 3);
  gameBoard.receiveAttack("A", 1);
  expect(gameBoard.board[0][0]).toMatch("X");
});

test("allSunk returns false when some ships arent sunk", () => {
  const gameBoard = new Gameboard();
  gameBoard.placeShip("A", 1, "s", 2);
  gameBoard.receiveAttack("A", 1);
  expect(gameBoard.allSunk()).toBeFalsy;
});

test("allSunk returns true when all ships are sunk", () => {
  const gameBoard = new Gameboard();
  gameBoard.placeShip("A", 1, "s", 2);
  gameBoard.receiveAttack("A", 1);
  gameBoard.receiveAttack("A", 2);
  expect(gameBoard.allSunk()).toBeTruthy;
});
