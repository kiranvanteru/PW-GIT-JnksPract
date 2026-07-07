import{test, expect} from '@playwright/test'

test("put call ", async({request})=>{
    const resp1=await request.put("/booking/7", {
        headers: {
            Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="
        },
        data: {
    "firstname": "Markput1",
    "lastname": "Jonesput1",
    "totalprice": 568,
    "depositpaid": true,
    "bookingdates": {
        "checkin": "2022-01-26",
        "checkout": "2024-02-10"
    },
    "additionalneeds": "Breakfastalchohol"
}
    })

const respJson=await resp1.json()
console.log(respJson)   
expect(resp1.status()).toBe(200)
expect(resp1.ok()).toBeTruthy() 
expect(respJson).toMatchObject({
       "firstname": "Markput1",
    "lastname": "Jonesput1",
    "totalprice": 568,
    "depositpaid": true,
    "bookingdates": {
        "checkin": "2022-01-26",
        "checkout": "2024-02-10"
    },
    "additionalneeds": "Breakfastalchohol"
}
)
expect(respJson.additionalneeds).toBe("Breakfastalchohol")

const resp2=await request.get("/booking/7")
const resp2Json=await resp2.json()
console.log(resp2Json)
expect(resp2.status()).toBe(200)
expect(resp2.ok()).toBeTruthy() 

    
})