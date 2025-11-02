import {formatCurrency} from "../../scripts/utils/money.js";
//unit test
describe("test suite : formatCurrency", () => {
    it("Convert cents into doller", () => {
        expect(formatCurrency(2095)).toEqual("20.95");
    });

    it("Round to nearest number", () =>{
        expect(formatCurrency(2000.5)).toEqual("20.01");
    });

    it("works with 0", () => {
        expect(formatCurrency(0)).toEqual("0.00");
    });
})
