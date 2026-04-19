# Google OAUTH

Pada kali ini kita akan implementasikan `Google login` pada project kita dengan menggunakan `Google OAUTH`. Apa itu `OAUTH`? Kependekan dari `Open Authorization` yaitu sebuah standar terbuka untuk akses delegasi yang umum digunakan sebagai cara bagi pengguna internet untuk memberikan situs web atau aplikasi akses ke informasi mereka di situs web lain tanpa memberikan kredensial mereka. 

**TLDR** nya adalah kita bisa login ke sebuah aplikasi dengan menggunakan akun google kita tanpa memberikan **password** kita ke aplikasi tersebut.

## Setup
Step by step menggunakan `Google OAUTH` pada project kita : 
1. Setup `API KEY` sesuai dokumentasi di [`Google Cloud Console`](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid)
2. Setup client kita sesuai dokumentasi dengan menggunakan package [`@react-oauth/google`](https://www.npmjs.com/package/@react-oauth/google)
3. Setup server kita sesuai dokumentasi untuk verifikasi [token google](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token)

