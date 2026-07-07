import { test, expect } from '@playwright/test'

test('get call assertion', async ({ request }) => {
  const resp10 = await request.get('/booking/4')

  console.log(await resp10.json())

  expect(resp10.status()).toBe(200)
  expect(resp10.ok()).toBeTruthy()

  expect(await resp10.json()).toMatchObject({
   
    "firstname": "Sally",
    "lastname": "Jackson",
    "totalprice": 910,
    "depositpaid": false,
    "bookingdates": {
        "checkin": "2025-10-07",
        "checkout": "2026-06-30"
    },
    "additionalneeds": "Breakfast"
})

const respObject=await resp10.json();

await expect(respObject.firstname).toBe("Sally");
await expect(respObject.lastname).toBe("Jackson");
await expect(respObject.totalprice).toBe(910);
await expect(respObject.depositpaid).toBe(false);
await expect(respObject.bookingdates.checkin).toBe("2025-10-07");
await expect(respObject.bookingdates.checkout).toBe("2026-06-30");
await expect(respObject.additionalneeds).toBe("Breakfast");

})