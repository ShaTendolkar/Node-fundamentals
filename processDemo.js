import 'dotenv/config';

console.log(process.argv)


//process .env

console.log(process.env.PORT)

console.log(process.pid)
console.log(process.cwd())

process.on('exit', (code) => {
    console.log(`Process exited with code: ${code}`);
})

process.exit(0)

console.log('after exit');