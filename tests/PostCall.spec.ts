import{test, expect, request, APIRequestContext} from '@playwright/test'

test("post call with request at test level", async({request})=>{

    const resp1=await request.post("/booking", {
        data:{
    "firstname": "kiranv3",
    "lastname": "vanteru3",
    "totalprice": 910,
    "depositpaid": false,
    "bookingdates": {
        "checkin": "2025-10-07",
        "checkout": "2026-06-30"
    },
    "additionalneeds": "Alchohol"
}
    })

    const respJson=await resp1.json()
    console.log(respJson)

    expect(resp1.status()).toBe(200)
    expect(resp1.ok()).toBeTruthy()

    expect(respJson.booking).toMatchObject({
    "firstname": "kiranv3",
    "lastname": "vanteru3",
    "totalprice": 910,
    "depositpaid": false,
    "bookingdates": {
        "checkin": "2025-10-07",
        "checkout": "2026-06-30"
    },
    "additionalneeds": "Alchohol"
    }
    )
    expect(respJson.booking.additionalneeds).toBe("Alchohol")
    })