import { Ship } from "./Ship.js";

test("Gets hit succesfully", ()=>{
    let ship = new Ship(4);
    ship.hit();
    expect(ship.hits).toBe(1);
})

test("isSunk returns true when sunk and false when not", ()=>{
    let ship = new Ship (3);
    ship.hit();
    expect(ship.isSunk()).toBeFalsy;
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBeTruthy;
})