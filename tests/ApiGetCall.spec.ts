import { test, expect, request, APIRequestContext } from '@playwright/test'

let reqContext2: APIRequestContext

// test.beforeAll("base URL at test level", async()=>{
//     reqContext2 = await request.newContext({
//         baseURL: "https://restful-booker.herokuapp.com/booking",
//         extraHTTPHeaders:{
//             Accpet:"application/json"
//         }
        
//     })
// })

test("api get call pract", async({request})=>{

    const respp = await request.get("https://restful-booker.herokuapp.com/booking/3", {
        headers: {
            Accept: "application/json"
        }
    })

    console.log(await respp.json())
}
)

test("get call with request at test level", async()=>{

    const reqContext=await request.newContext({
        baseURL:"https://restful-booker.herokuapp.com/booking",
        extraHTTPHeaders:{
            Accept:"application/json"
        }
    })
    const resp2=await reqContext.get("/booking")
    console.log(await resp2.json())
})



test("baseURL at project level", async({request})=>{
    const resp4 = await request.get("/booking")
    console.log(await resp4.json())
})

test("test 5 with id", async({request})=>{
    const resp5=await request.get("/booking/3")

    console.log(await resp5.json())
})



test("test 6 with fn", async({request})=>{
    const resp6=await request.get("/booking?firstname=Susan");

    console.log(await resp6.json())
}) 


test("test 7 query param", async({request})=>{
    const resp7=await request.get("/booking", {
        params:{
            firstname:"Jim",
            lastname:"Ericsson"
        }
    });

    console.log(await resp7.json())
}) 

test("test 8 query param validation", async({request})=>{
    const resp8=await request.get("/booking/3")

    console.log(await resp8.json())

    // expect(resp8.status()).toBe(200)
    // expect(resp8.ok()).toBeTruthy()

    expect(await resp8.json()).toMatchObject(
        {
    "firstname": "Sally",
    "lastname": "Jones",
    "totalprice": 975,
    "depositpaid": true,
    "bookingdates": {
        "checkin": "2021-06-21",
        "checkout": "2022-04-01"
    },
    "additionalneeds": "Breakfast"
}
    )
})