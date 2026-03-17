const express = require("express");

// import mongoose using require


// (in the terminal) npm i express mongoose


const app = express();

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});


// create a studentSchema with name, grade, advisory, and fav subject

// connect your schema to a model called Student

// create a route hanlder for /g12 that returns every student in grade 12

// create a route hanlder for /me that returns yourself without using your name

// create a route hanlder for /friend that returns someone at your table using their name

async function startServer() {
  // before you run your code, uncomment the following and add your info
    // await new ...({...}).save();

  await mongoose.connect(
    "..."
  );

  app.listen(3000, () => {
    console.log(`Server is running!`);
  });
}

startServer();
