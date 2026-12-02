import crypto from 'crypto';

//createHash function to create a hash of a given input

const hash = crypto.createHash('sha256');

hash.update('Hello, World!');
const digest = hash.digest('hex');
console.log(digest);

const token = crypto.randomBytes(16).toString('hex');

console.log(token);

const id = crypto.randomUUID();
console.log(id);


const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);


const cipher = crypto.createCipheriv(algorithm, key, iv);
let enc = cipher.update("hello world", 'UTF-8', 'hex');
enc += cipher.final('hex');
console.log(enc );



const decipher = crypto.createDecipheriv(algorithm, key, iv);
let denc = decipher.update(enc, 'hex', 'UTF-8');
denc += decipher.final('UTF-8');
console.log(denc );