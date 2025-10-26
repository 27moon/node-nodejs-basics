import fs from 'fs';
import crypto from 'crypto';

const filePath = './src/hash/files/fileToCalculateHashFor.txt';

const calculateHash = async () => {
    const hash = crypto.createHash('sha256');
    const readStream = fs.createReadStream(filePath)

    readStream.on('data', (chunk) => {
      hash.update(chunk);
    })
    readStream.on('end', () => {
      const result = hash.digest('hex');
      console.log(result);
    })
};

await calculateHash();
