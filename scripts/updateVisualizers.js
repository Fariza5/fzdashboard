const fs = require('fs');
const path = require('path');

const algorithmsDir = path.join(__dirname, '..', 'src', 'pages', 'algorithms');

const files = fs.readdirSync(algorithmsDir);

files.forEach(file => {
  if (file.endsWith('.jsx')) {
    const filePath = path.join(algorithmsDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');

    // Skip if already imported
    if (content.includes('theoryData')) {
      return;
    }

    const componentName = file.replace('.jsx', '');

    // Add import statement at the top after React
    const importStatement = `import { theoryData } from '../../utils/theoryData';\n`;

    // find index of "import VisualizerContainer"
    const insertIdx = content.indexOf('import VisualizerContainer');
    if (insertIdx !== -1) {
      content = content.slice(0, insertIdx) + importStatement + content.slice(insertIdx);
    }

    // Now inject {...theoryData.ComponentName} into <VisualizerContainer
    const vcRegex = /(<VisualizerContainer\s+[\s\S]*?)(timeComplexity=\{[\s\S]*?\})([\s\S]*?>)/;

    // We insert spaceComplexity, useCases, theory right after timeComplexity
    // We can just spread the theoryData object.

    // Let's inject directly
    content = content.replace(vcRegex, `$1$2\n      spaceComplexity={theoryData.${componentName}?.spaceComplexity}\n      useCases={theoryData.${componentName}?.useCases}\n      theory={theoryData.${componentName}?.theory}$3`);

    fs.writeFileSync(filePath, content);
    console.log(`Updated ${file}`);
  }
});
