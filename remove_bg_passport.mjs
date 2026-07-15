import { removeBackground } from '@imgly/background-removal-node';
import fs from 'fs';

const imagePath = 'file:///D:/PixaID/public/demo-passport.png';
const outputPath = 'D:\\\\PixaID\\\\public\\\\demo-passport-nobg.png';

async function main() {
    console.log("Removing background...");
    const blob = await removeBackground(imagePath);
    const buffer = Buffer.from(await blob.arrayBuffer());
    fs.writeFileSync(outputPath, buffer);
    console.log("Saved to " + outputPath);
}

main().catch(console.error);
