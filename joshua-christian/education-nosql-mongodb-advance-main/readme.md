# MongoDB Advance

## Register & Login
Proses register & login di GraphQL kurang lebih sama seperti di REST API, kita tetap menggunakan **BcryptJS** untuk hash password & **Jsonwebtoken** untuk membuat token

**Register Flow**
- Proses register hanyalah membuat user baru, tetapi ada hal yang perlu diperhatikan yaitu password, password user baru harus kita lindungi.
- **Bcryptjs** digunakan untuk melindungi password pada saat pembuatan user baru, alias sebelum data user baru masuk ke database.
- Tambahkan validasi-vaidasi yang diperlukan pada saat register user baru seperti email & password harus di input, email harus unik , password minimal 5 ,etc
- Pastikan di input type tidak ada createdAt / updatedAt karena kita akan menggunakan timestamp dari mongodb, bukan di input secara manual

**Login Flow**
- Pastikan proses login kita anggap adalah sebuah mutation (karena butuh inputan user)
- Buatlah validasi email & password harus di input
- Proses yang pertama yaitu kita harus mencari dengan menggunakan email bahwa user yang ingin masuk sudah terdaftar atau belum, jika belum maka kita kirimkan pesan error
- Lalu kita harus membandingkan password yang diinputkan oleh user dengan password yang ada di database, kita menggunakan bcryptjs untuk membandingkan password tersebut, jika password tidak sama maka kita kirimkan pesan error
- Setelah melewati validasi, kita harus membuat token untuk user yang sudah login dengan menggunakan bantuan **Jsonwebtoken**, token ini nantinya akan digunakan untuk proses authentication user

## Context
kita bisa menggunakan **Context** untuk menyimpan data-data yang kita butuhkan untuk proses authentication. Data yang ada di **Context** akan kita kirimkan ke setiap resolver yang kita buat, sehingga kita bisa mengecek apakah user yang mengakses data tersebut sudah login atau belum

**Authentication Flow**
- Proses authentication pada GraphQL hampir sama dengan REST API, kita menggunakan token yang kita buat pada saat user login
- Lalu tokennya dikirim melalui header dengan menggunakan **Bearer Token**
- Lalu kita bisa mendecode tokennya agar informasi user yang login bisa kita gunakan untuk proses selanjutnya
- Ubah id user yang kita dapatkan dari token menjadi **ObjectId** agar bisa digunakan untuk mencari data user di database
- hasil dari context adalah hasil token yang sudah di decode


## Aggregation
Aggregation adalah proses pengolahan data yang dilakukan oleh MongoDB, proses ini bisa kita gunakan untuk melakukan query yang kompleks, seperti group, sort, filter, etc. 

Di MongoDB, kita bisa menggunakan **Stage** untuk melakukan proses aggregation, setiap stage memiliki fungsi masing-masing, seperti :
- `$match`: untuk filter data, 
- `$lookup` : untuk join data,
- `$unwind` : untuk mengembalikan data yang berupa array menjadi object,
- `$project` : untuk memilih field yang akan di tampilkan,
- etc

[Dokumentasi Aggregation](https://www.mongodb.com/docs/manual/aggregation)



