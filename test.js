const supertest = require("supertest");
const assert = require("assert");

const app = require("./index");

describe("set", function () {
    it("/get responds with error message when no key provided", (done) => {
        supertest(app)
            .get("/set")
            .expect("Content-Type", /plain/)
            .expect((res) => {
                if (res.text != "no query params sent") {
                    throw new Error(`Unexpected Error message: ${res.text}`);
                }
            })
            .expect(400, done);
    });

    it("/get responds echoes back a single sent KVP", (done) => {
        const key = "someKey";
        const value = "someValue";
        testKVP = {};
        testKVP[key] = value;

        supertest(app)
            .get(`/set?${key}=${value}`)
            .set("Accept", "application/json")
            .expect("Content-Type", /json/)
            .expect((res) => {
                if (!res.body || JSON.stringify(res.body) != JSON.stringify(testKVP)) {
                    throw new Error(`Body does not match sent KVP: ${JSON.stringify(res.body)}`);
                }
            })
            .expect(200, done);
    });

    it("/get can retrieve a sent KVP", (done) => {
        const key = "someKey";
        const value = "someValue";
        testKVP = {};
        testKVP[key] = value;

        const request = supertest(app);

        request
            .get(`/set?${key}=${value}`)
            .expect(200)
            .end((res) => {
                return request
                    .get(`/get?key=${key}`)
                    .set("Accept", "application/json")
                    .expect((res) => {
                        if (!res.text || res.text != value) {
                            throw new Error(`Returned value does not match set value: ${JSON.stringify(res.text)}`);
                        }
                    })
                    .expect(200, done);
            });
    });

    it("/get responds with error message when key not provided", (done) => {
        supertest(app)
            .get("/get")
            .expect("Content-Type", /plain/)
            .expect((res) => {
                if (res.text != "not found") {
                    throw new Error(`Unexpected Error message: ${res.text}`);
                }
            })
            .expect(400, done);
    });

    it("/get responds with error message when key not found", (done) => {
        supertest(app)
            .get("/get?key=unsetKey")
            .expect("Content-Type", /plain/)
            .expect((res) => {
                if (res.text != "not found") {
                    throw new Error(`Unexpected Error message: ${res.text}`);
                }
            })
            .expect(400, done);
    });
});
