import{test, expect} from '@playwright/test'
import apijson from '../TestData/DataAPI.json'

test("api data call with json", async({request})=>{

    const resp1=await request.post("/booking",{
        data: apijson
    })

    const RJson=await resp1.json()
    console.log(RJson)
    expect(resp1.status()).toBe(200)
    expect(resp1.ok()).toBeTruthy()

    expect(RJson.booking).toMatchObject(apijson)

    })

