import url from 'url';


let urlStrong = 'https://www.example.com:8080/pathname/?search=test#hash';

let urlObj = new URL(urlStrong);
console.log(urlObj);
console.log(urlObj.pathname);
console.log(url.format(urlObj));

//import.meta.url metadata of current module

console.log(import.meta.url);
console.log(url.fileURLToPath(import.meta.url));

console.log(urlObj.searchParams.get('search'))

urlObj.searchParams.append('id', '5');
console.log(urlObj)

urlObj.searchParams.delete('id');
