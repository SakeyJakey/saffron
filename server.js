import { handler } from './build/handler.js';
import express from 'express';

const app = express();

app.use(express.static("public"))
app.use(express.static("static"))

app.use(handler);

app.listen(3000, () => {
	console.log('listening on port 3000');
});
