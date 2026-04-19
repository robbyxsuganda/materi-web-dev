# GraphQL Server

[**GraphQL**](https://graphql.org/learn/) adalah bahasa query untuk API dan runtime untuk menjalankan query tersebut dengan menggunakan tipe data yang kita definisikan. GraphQL memungkinkan kita untuk menentukan tipe data yang kita inginkan, dan mendapatkan data tersebut dalam satu kali request.

## GraphQL vs REST API
Lebih bagus mana antara GraphQL & REST API? Jawabannya, **tergantung**.

**REST API** lebih baik untuk aplikasi yang sederhana, sedangkan **GraphQL** lebih baik untuk aplikasi yang kompleks. 

![GraphQL VS REST API](image.png)

- **GraphQL** memungkinkan kita untuk mendapatkan data yang kita butuhkan dalam satu kali request
- **REST API** memerlukan beberapa kali request untuk mendapatkan data yang kita butuhkan.

## Kapan dan kenapa menggunakan GraphQL?
- **Ketika aplikasi kita kompleks**, kita memerlukan GraphQL untuk mendapatkan data yang kita butuhkan dalam satu kali request.
- **Ketika aplikasi kita memerlukan performa yang baik**, kita memerlukan GraphQL untuk mengoptimalkan request yang kita kirimkan ke server.
- **Ketika aplikasi kita memerlukan dokumentasi yang baik**, kita memerlukan GraphQL untuk mendokumentasikan tipe data yang kita gunakan.

## Demo GraphQL Server
Kita akan menggunakan [**Apollo Server**](https://www.apollographql.com/docs/apollo-server/getting-started) untuk membuat GraphQL server.

Apa itu **Apollo Server**? Apollo Server adalah library yang digunakan untuk mempermudah kita membuat GraphQL server.

### [Schema](https://www.apollographql.com/docs/apollo-server/schema/schema)
Schema adalah deskripsi data yang kita punya, biasanya kita membuat sebuah schema dengan menggunakan nama variable **typeDefs**. Untuk jenis-jenis data yang bisa kita gunakan di GraphQL, kita bisa lihat di [Dokumentasi Scalar Type](https://www.apollographql.com/docs/apollo-server/schema/schema#scalar-types).
<br>
```js
// Schema, berisi deskripsi data yang kita punya
const typeDefs = `#graphql
  # Untuk menulis komen di graphql, gunakan "#"
  # "Book" type untuk mendefinisikan kolom yang bisa kita dapatkan lewat query untuk semua buku dari data kita.

  type Book {
    id : ID 
    title: String
    author: String
  }

  # "Query" type untuk mendifinisikan query /entry point yang bisa diakses oleh client, dalam hal ini query "books" yang akan mengembalikan array dari "Book" type.
  # GET
  type Query {
    books: [Book]
    book(bookId : ID) : Book
  }
`
```

### [Resolver](https://www.apollographql.com/docs/apollo-server/data/resolvers)
Resolver adalah fungsi yang digunakan untuk mengambil data dari database atau sumber data lainnya. Resolver seperti controller (REST API), semua logic yang berhubungan untuk mendapatkan data yang dibutuhkan ada disini

```js
const resolvers = {
    Query: {
        books: () => {
            // your logic

            return books
        },
        book: (parent, args, contextValue, info) => {
            // cara dapetin ID nya gimana?
            // by default, setiap resolver menerima 4 parameter
            const { bookId } = args

            const book = books.find((el) => el.id === +bookId)

            return book
        }
    },
};
```
By default, setiap resolver menerima 4 [argument](https://www.apollographql.com/docs/apollo-server/data/resolvers#resolver-arguments):
- **parent** : hasil dari resolver sebelumnya, biasanya digunakan untuk nested resolver
- **args** : parameter input yang dikirimkan oleh client
- **contextValue** : objek yang berisi informasi yang bisa diakses oleh semua resolver, biasanya digunakan untuk menyimpan informasi user yang sedang login, seperti token, user id, dll.
- **info** : informasi tentang query yang sedang dijalankan, biasanya digunakan untuk optimasi


### [Mutation Type](https://www.apollographql.com/docs/apollo-server/schema/schema#the-mutation-type)
Mutation type adalah type khusus yang digunakan untuk memodifikasi data yang ada di server, seperti menambahkan data baru, mengupdate data, atau menghapus data. Biasanya digunakan untuk operasi **POST**, **PUT**, **PATCH**, dan **DELETE**.

- Schema :
```js
const typeDefs = `#graphql
  # "Mutation" type untuk memodifikasi data yang ada di server, dalam hal ini menambahkan data baru ke dalam server.
  # POST / PUT / PATCH / DELETE
  type Mutation {
    addBook(title: String, author: String): Book
  }
`
```

- Resolver :
```js
const resolver = {
    Mutation: {
        addBook: (parent, args, contextValue, info) => {
            const { title, author } = args

            const newBook = {
                id: books.length + 1,
                title,
                author
            }

            books.push(newBook)

            return newBook
        }
    }
}
```

### [Input type](https://www.apollographql.com/docs/apollo-server/schema/schema#input-types)
Input type adalah type khusus yang digunakan untuk mengelompokkan parameter yang banyak menjadi satu. Konteksnya disini adalah ketika kita ingin menambahkan atau mengupdate data buku, kita bisa mengelompokkan parameter title dan author menjadi satu input type bernama BookInput.

- Schema :
```js
const typeDefs = `#graphql
  # input type untuk mengelompokkan parameter yang banyak menjadi satu
  input BookInput {
    title: String
    author: String
  }

  type Mutation {
    addBook(payload : BookInput): Book
    updateBook(bookId: ID, payload: BookInput): Book
  }
`
```

- Resolver :
```js
const resolver = {
    Mutation: {
        addBook: (parent, args, contextValue, info) => {
            const { payload } = args
            const { title, author } = payload

            const newBook = {
                id: books.length + 1,
                title,
                author
            }

            books.push(newBook)

            return newBook
        },
        updateBook: (parent, args, contextValue, info) => {
            const { bookId, payload } = args
            const { title, author } = payload

            const bookIndex = books.findIndex((el) => el.id === +bookId)

            if (bookIndex === -1) {
                throw new Error('Book not found')
            }

            books[bookIndex] = {
                ...books[bookIndex],
                title,
                author
            }

            return books[bookIndex]
        }
    }
}
```

### [Context](https://www.apollographql.com/docs/apollo-server/data/context)
Untuk mengamankan GraphQL server, kita bisa menggunakan **Context**. Context adalah objek yang berisi informasi yang bisa diakses oleh semua resolver, biasanya digunakan untuk menyimpan informasi user yang sedang login, seperti token, user id, dll.

```js
const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
    context: async ({ req,res }) => {
        return {
            authN : "ini authN",
            authZ : "ini authZ"
        }
    },
});
```

**Cara akses context di resolver**
```js
const resolver = {
    Query: {
        books: (parent, args, contextValue, info) => {
            console.log(contextValue.authN)
            console.log(contextValue.authZ)
            return books
        }
    }
}
```