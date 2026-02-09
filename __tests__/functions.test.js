const { sumArray, countWords,findMax,isDivisible} = require('../js/functions');

describe("Test for function sumArray",()=>{
    it("should return a positive number with a positive number array",()=>{
        const auxList = [3,52,13];
        expect(sumArray(auxList)).toBeGreaterThan(0);
    });
    it("should return a negative number with a negative number array",()=>{
        const auxList = [-3,-7,-32,-12];
        expect(sumArray(auxList)).toBeLessThan(0);
    });
    it("should return 0 for a empty list",()=>{
        const auxList = [];
        expect(sumArray(auxList)).toBe(0);
    });
    it("should return 0 for a empty list",()=>{
        const auxList = [31,412,0,54];
        expect(sumArray(auxList)).toBeGreaterThanOrEqual(0);
        const auxList2 = [0];
        expect(sumArray(auxList2)).toBe(0);
    });
});

describe("Test for function countWords",()=>{
    it("should return the number of words in the sentence 'Necesito realizar el pago de la tarjeta (7 words)'",()=>{
        const msg = 'Necesito realizar el pago de la tarjeta';
        expect(countWords(msg)).toBe(7);
    });
    it("should return the number of words of the sentence with spaces in the start and the end",()=>{
        const msg ="  Tengo que cambiar una tecla del teclado   ";
        expect(countWords(msg)).toBe(7);
    });
    it("should return 0 for a empty string",()=>{
        const msg = "";
        expect(countWords(msg)).toBe(0);
    });
    it("should return the number of words with spaces between the words",()=>{
        const msg = "Este    es   un   mensaje  con    espacios";
        expect(countWords(msg)).toBe(6);
    });
});

describe("Test for funtion findMax",()=>{
    it("should return a positive number in a positive array number",()=>{
        const auxList = [123, 543, 12, 7645, 92];
        expect(findMax(auxList)).toBe(7645);
        expect(findMax(auxList)).toBeGreaterThan(0);
    });
    it("should return a negative number in a negative array number",()=>{
        const auxList = [-3442,-32566,-123,-15,-567];
        expect(findMax(auxList)).toBe(-15);
        expect(findMax(auxList)).toBeLessThan(0);
    });
    it("should return a null value for a empty string",()=>{
        const auxList = [];
        expect(findMax(auxList)).toBeNull();
    });
    it("should return one value for a array with the same number",()=>{
        const auxList = [45,45,45,45,45,45];
        expect(findMax(auxList)).toBe(45);

    });
});

describe("Test for function isDivisible",()=>{
    it("should return true for a valid division",()=>{
        expect(isDivisible(36,6)).toBe(true);
    });
    it("should return false for a invalid division",()=>{
        expect(isDivisible(122,7)).toBe(false);
    });
    it("should return a error message for a divider equal to 0",()=>{
        const result = isDivisible(54,0);
        expect(result).toBe("No se puede dividir entre cero");
        expect(typeof result).toBe("string");
    });
    it("should return a boolean for negative values",()=>{
        expect(isDivisible(-36,-6)).toBe(true);
        expect(isDivisible(-122,-7)).toBe(false);
    });
});