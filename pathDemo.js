import path from "path";
import url from 'url';
const filepath ="public/index.html"


console.log(path.dirname(filepath));
console.log(path.basename(filepath))
console.log(path.extname(filepath));

console.log(path.parse(filepath))


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)
console.log(__filename);
console.log(__dirname);
console.log(import.meta.url)


const filrpath2 = path.join(__dirname, 'index.html');
console.log(filrpath2)