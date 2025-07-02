import express from 'express';
import cors from 'cors';
const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.post('/generate-files', (req, res) => {
  const { prompt, projectName } = req.body;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <title>${projectName || 'My Project'}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello from ${projectName || 'My Project'}!</h1>
  <p>${prompt || ''}</p>
</body>
</html>
`;

  const css = `
body { font-family: Arial, sans-serif; background: #f0f0f0; }
h1 { color: #333; }
`;

  const java = `
public class Main {
  public static void main(String[] args) {
    System.out.println("Hello from ${projectName || 'My Project'}!");
  }
}
`;

  res.json({
    files: {
      "index.html": html,
      "style.css": css,
      "Main.java": java
    },
    instructions: "Open index.html in your browser. Compile Main.java with javac and run with java Main."
  });
});

app.listen(PORT, () => {
  console.log(`File generator API running on http://localhost:${PORT}`);
}); 