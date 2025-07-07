import { handler } from './build/handler.js';
import express from 'express';

const app = express();

app.use(express.static("public"))
app.use(express.static("static"))

app.use(handler);

app.listen(3000, () => {
	console.log(
`
   _____        __  __                 
  / ____|      / _|/ _|                
 | (___   __ _| |_| |_ _ __ ___  _ __  
  \\___ \\ / _\` |  _|  _| '__/ _ \\| '_ \\ 
  ____) | (_| | | | | | | | (_) | | | |
 |_____/ \\__,_|_| |_| |_|  \\___/|_| |_|
`);


	console.log('Listening on port 3000');
});
