const express = require('express'); // needs node express
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello To Dinner Byte!'); // hello message for the builder
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`); // server running message
});
