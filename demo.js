//import fs from 'fs';
import fs from 'fs/promises';

// fs.readFile('textfile', 'utf8', (err, data) => {
//   if (err) {
//     console.error('Error reading file:', err);
//     return;
//   } 
//   console.log('file data', data)
// })


// const data = fs.readFileSync('textfile', 'utf8')

// console.log('file data', data)

// fs.readFile('textfile', 'utf8').catch((err) => {
//   console.error('Error reading file:', err);
// }).then((data) => {
//   console.log('file data', data)
// })

// readfile async await

async function getFile() {

    try{
            const data = await fs.readFile('textfile', 'utf8');
            console.log('file data', data)
    }
    catch(err) {   
        console.log('Error reading file:', err);
    }
}


async function writeFile() {

    try{
            const data = await fs.writeFile('textfile', 'Hello world');
            console.log('file data', data)
    }
    catch(err) {   
        console.log('Error writing file:', err);
    }
}



async function appendFile() {

    try{
            const data = await fs.appendFile('textfile', 'Hello world');
            console.log('file data', data)
    }
    catch(err) {   
        console.log('Error appending to file:', err);
    }
}
writeFile();
appendFile()
getFile();
