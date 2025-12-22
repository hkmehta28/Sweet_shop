import app from './app';
import dotenv from 'dotenv';

dotenv.config();

console.log('!!! SERVER STARTING - DIRECT TS MODE !!!');

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
