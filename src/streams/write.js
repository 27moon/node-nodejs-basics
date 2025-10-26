import fs from 'fs';
import { once } from 'events';

const filePath = './src/streams/files/fileToWrite.txt';

const write = async () => {
  try {
  console.log('Type something. Press Ctrl+D or Ctrl+C to exit.');

  const writeStream = fs.createWriteStream(filePath);

  process.stdin.pipe(writeStream);
  await once(writeStream, 'finish')
  } catch (error) {
    console.error(error);
  }
};

await write();
