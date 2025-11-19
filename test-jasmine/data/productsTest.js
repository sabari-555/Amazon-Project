import { Product, Clothing, Appliance, products } from "../../data/products.js";

describe("Test Suite : Product Class", () => {
    let product;
    beforeEach(() => {
        product = new Product({
            id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            image: "images/products/athletic-cotton-socks-6-pairs.jpg",
            name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
            rating: {
                stars: 4.5,
                count: 87
            },
            priceCents: 1090,
            keywords: [
                "socks",
                "sports",
                "apparel"
            ]
        })
    })


    it("checking the Products class properties", () => {
        expect(product.id).toEqual("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
        expect(product.name).toEqual("Black and Gray Athletic Cotton Socks - 6 Pairs");
        expect(product.rating).toEqual({ stars: 4.5, count: 87 });
        expect(product.image).toEqual("images/products/athletic-cotton-socks-6-pairs.jpg");
        expect(product.priceCents).toEqual(1090);
    })

    it("testing the getStatsUrl method", () => {
        expect(product.getStarsUrl()).toEqual("images/ratings/rating-45.png");
    })

    it("get the price", () => {
        expect(product.getPrice()).toEqual("$10.90");
    })

    it("does not display any extra info", () => {
        expect(product.extraInfoHtml()).toEqual("");
    })
})

describe("Test suite : Class Clothing", () => {
    let product;
    beforeEach(() => {
        product = new Clothing({
            id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
            image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
            name: "Adults Plain Cotton T-Shirt - 2 Pack",
            rating: {
                stars: 4.5,
                count: 56
            },
            priceCents: 799,
            keywords: [
                "tshirts",
                "apparel",
                "mens"
            ],
            type: "clothing",
            sizeChartLink: "images/clothing-size-chart.png"
        })
    })

    it("checking all properties are correct", () => {
        expect(product.id).toEqual("83d4ca15-0f35-48f5-b7a3-1ea210004f2e");
        expect(product.image).toEqual("images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg");
        expect(product.name).toEqual("Adults Plain Cotton T-Shirt - 2 Pack");
        expect(product.sizeChartLink).toEqual("images/clothing-size-chart.png");
    });

    it("getStarsUrl method", () => {
        expect(product.getStarsUrl()).toEqual("images/ratings/rating-45.png");
    })

    it("display sizeChartLink in extraInfoHtml", () => {
        expect(product.extraInfoHtml()).toContain(
            '<a href="images/clothing-size-chart.png" target="_blank">Size Chart</a>'
        );
    })
})

describe("Test Suite : Class Appliance", () => {
    let product;
    beforeEach(() => {
        product = new Appliance({
            id: "54e0eccd-8f36-462b-b68a-8182611d9add",
            image: "images/products/black-2-slot-toaster.jpg",
            name: "2 Slot Toaster - Black",
            rating: {
                stars: 5,
                count: 2197
            },
            priceCents: 1899,
            keywords: [
                "toaster",
                "kitchen",
                "appliances"
            ],
            type: "appliance",
            instructionLink: "images/appliance-instructions.png",
            warrantyLink: "images/appliance-warranty.png"
        })
    })

     it("checking the Products class properties", () => {
        expect(product.id).toEqual("54e0eccd-8f36-462b-b68a-8182611d9add");
        expect(product.name).toEqual("2 Slot Toaster - Black");
        expect(product.instructionLink).toEqual("images/appliance-instructions.png");
        expect(product.warrantyLink).toEqual("images/appliance-warranty.png");
    });

    it("testing the getStatsUrl method", () => {
        expect(product.getStarsUrl()).toEqual("images/ratings/rating-50.png");
    });

    it("get the price", () => {
        expect(product.getPrice()).toEqual("$18.99");
    });

    it("displays instruction and warrantyLink in extraInfoHtml", () => {
        expect(product.extraInfoHtml()).toContain('<a href="images/appliance-instructions.png" target="_blank">');
        expect(product.extraInfoHtml()).toContain('Warranty Link');
    })
})