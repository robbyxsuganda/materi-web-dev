# Vue Directives

## What is [Directives](https://vuejs.org/guide/essentials/template-syntax.html#directives) in Vue?

Directives dalam vue adalah atribut khusus yang digunakan untuk memberikan instruksi pada elemen DOM. Directives biasanya diawali dengan `v-` dan digunakan untuk mengikat data, menangani event, dan melakukan manipulasi DOM.

## [Built-in Directives](https://vuejs.org/api/built-in-directives.html#built-in-directives)
Vue udah siapin beberapa directives bawaan yang bisa kita pake, diantaranya:
- `v-text`: Digunakan untuk binding text ke dalam HTML. V-text sebenarnya sama fungsinya dengan text interpolation.
- `v-html`: Digunakan untuk binding HTML ke dalam HTML lainnya. Ekspektasi inputnya adalah sebuah string yang merupakan komponen HTML.
- `v-show`: Digunakan untuk mengubah visibilitas komponen berdasarkan value V-show (true/false).
- `v-if`: Digunakan untuk merender komponen secara kondisional berdasarkan value dari V-if (true/false).
- `v-else`& `v-else-if`: Digunakan bersamaan dengan V-if, di mana kita bisa merender komponen tertentu berdasarkan kondisi.
- `v-for`: Digunakan untuk menampilkan data di dalam array atau data yang berulang.
- `v-on` / `@`: Digunakan dalam event listener. Misalnya button memiliki event listener click, form memiliki event listener submit.
- `v-bind` / `:` : Digunakan untuk binding atribut ke tag HTML.
- `v-model`: Digunakan untuk melakukan binding terhadap input atau komponen. Penggunaan v-model terbatas pada elemen input, select, textarea, dan components.
- `v-slot` / `#` : Digunakan untuk mendefinisikan slot pada komponen, biasa digunakan pada komponen yang memiliki slot lebih dari 1.
- `v-pre`: Digunakan untuk tidak melakukan kompilasi pada suatu komponen. Jika kita menggunakan v-pre, jika ada text interpolation, maka akan ditampikan sebagai raw mustache di dalam komponen. 
- `v-once`: Digunakan untuk merender komponen hanya sekali saja dan tidak adaptif terhadap perubahan state maupun props.

## v-show vs v-if
Contoh sebelumnya, v-show dan v-if sama-sama berfungsi untuk menampilkan komponen secara kondisional. Lalu apa bedanya? Perbedaan dari v-show dan v-if dalam menampilkan komponen adalah mekanismenya. v-show hanya akan mengubah properti display pada HTML, sehingga komponen yang sebenarnya tidak terlihat pada layar ternyata sudah ada di DOM namun dengan display hidden. Namun, v-if merender komponennya dari awal, sehingga ketika komponen tidak terlihat di layar, dia juga belum berada di dalam DOM.

Kapan penggunaannya secara efisien?

- Gunakan `v-show` ketika kita ingin menampilkan komponen yang sering berubah, karena v-show tidak merender ulang komponen ketika kondisi berubah.
- Gunakan `v-if` ketika kita ingin menampilkan komponen yang jarang berubah, karena v-if akan merender ulang komponen ketika kondisi berubah.


## [Custom Directive](https://vuejs.org/guide/reusability/custom-directives.html#custom-directives)

Custom directive adalah directive yang kita buat sendiri. Custom directive ini bisa kita gunakan untuk melakukan manipulasi DOM, seperti menambahkan event listener, mengubah style, dan lain-lain. Custom directive ini bisa kita buat dengan menggunakan 2 cara yaitu :
- **Local** : menambahkan properti `directives` pada komponen.
```js
const hover = {
  mounted: (el) => el.classList.add("hover:bg-yellow-800"),
}

export default {
  directives: {
    // enables v-hover in template
    hover
  }
}
```
- **Global** : menambahkan `app.directive()` pada main.js.
```js
const hover = {
  mounted: (el) => el.classList.add("hover:bg-yellow-800"),
}

app.directive('hover', hover)
```

Pada custom directive kita juga bisa menggunakan lifecyle hooks seperti : 
- `created`: Hook ini dipanggil ketika directive pertama kali di-bind ke elemen.
- `beforeMount`: Hook ini dipanggil sebelum elemen di-mount ke DOM.
- `mounted`: Hook ini dipanggil setelah elemen di-mount ke DOM.
- `beforeUpdate`: Hook ini dipanggil sebelum elemen di-update.
- `updated`: Hook ini dipanggil setelah elemen di-update.
- `beforeUnmount`: Hook ini dipanggil sebelum elemen di-unmount dari DOM.
- `unmounted`: Hook ini dipanggil setelah elemen di-unmount dari DOM.

Untuk function shorthandnya, kita juga bisa kasih langsung kasih function tanpa harus mendefine hooksnya , otomatis Vue akan menganggap itu adalah `mounted` & `updated` hook, contohnya : 

```js
// global custom directive shorthand
app.directive('color', (el, binding) => {
    // this will be called for both `mounted` and `updated`
    el.style.backgroundColor = binding.value
})
```
