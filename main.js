const fs = require('fs');
const { program } = require('commander');

program
  .option('-i, --input <path>', 'шлях до файлу для читання')
  .option('-o, --output <path>', 'шлях до файлу для запису результату')
  .option('-d, --display', 'вивід результату у консоль')
  .option('-s, --survived', 'відображати лише пасажирів, які вижили')
  .option('-a, --age', 'відображати вік пасажирів');

program.parse(process.argv);
const options = program.opts();

if (!options.input) {
  console.error("Please, specify input file");
  process.exit(1);
}

if (!fs.existsSync(options.input)) {
  console.error("Cannot find input file");
  process.exit(1);
}

if (!options.display && !options.output) {
  process.exit(0);
}

try {
  const fileContent = fs.readFileSync(options.input, 'utf-8');

  const data = fileContent.trim().split('\n').map(line => JSON.parse(line));
  
  let results = [];
  
  data.forEach(passenger => {
    if (options.survived && passenger.Survived !== "1" && passenger.Survived !== 1) {
      return;
    }

    let outputParts = [passenger.Name];
    if (options.age && passenger.Age !== null) {
      outputParts.push(passenger.Age);
    }
    outputParts.push(passenger.Ticket);
    
    results.push(outputParts.join(' '));
  });

  const outputText = results.join('\n');

  if (options.display) {
    console.log(outputText);
  }

  if (options.output) {
    fs.writeFileSync(options.output, outputText);
  }

} catch (error) {
  console.error("Error:", error.message);
}