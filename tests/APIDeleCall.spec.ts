import{test, expect, } from '@playwright/test'

test("dele call", async({request})=>{
    
const resp=await request.delete("/booking/4", {
    headers:
    {
        Authorization:"Basic YWRtaW46cGFzc3dvcmQxMjM="
    }
})

 const resptext=await resp.text()
 
 console.log(resptext)
 
 expect(resp.status()).toBe(201)
 expect(resp.ok()).toBeTruthy()
 expect(resptext).toBe("Created")
})