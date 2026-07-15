const fs = require('fs');
const path = require('path');

const brainDir = 'C:\\Users\\Admin\\.gemini\\antigravity-ide\\brain';
let results = [];

function searchDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            searchDir(fullPath);
        } else if (file === 'transcript_full.jsonl' || file === 'transcript.jsonl') {
            const content = fs.readFileSync(fullPath, 'utf8');
            const lines = content.split('\n');
            for (const line of lines) {
                if (line.includes('WhyPixaID.tsx')) {
                    try {
                        const obj = JSON.parse(line);
                        if (obj.tool_calls) {
                            for (const call of obj.tool_calls) {
                                if (call.name === 'write_to_file' || call.name === 'replace_file_content' || call.name === 'multi_replace_file_content') {
                                    if (call.args && call.args.TargetFile && call.args.TargetFile.includes('WhyPixaID.tsx')) {
                                        results.push({
                                            time: obj.created_at,
                                            call: call
                                        });
                                    }
                                }
                            }
                        }
                    } catch(e) {}
                }
            }
        }
    }
}

searchDir(brainDir);
results.sort((a, b) => a.time.localeCompare(b.time));
fs.writeFileSync('d:\\PixaID\\history.json', JSON.stringify(results, null, 2));
console.log('Found ' + results.length + ' modifications.');
