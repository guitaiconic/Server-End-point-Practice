//LOAD MODULES

import express from "express";
import dotenv from "dotenv";

dotenv.config();
const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());

//Check Health Status
app.get("/api/health", healthStatus);

function healthStatus(req: any, res: any) {
  res.json({
    status: "ok",
    message: "Server is healthy",
    code: 200,
  });
}

//List 5 breads of Cat

//DATA
const catBreeds: string[] = [
  "Persian",
  "Siamese",
  "Bengal",
  "Maine Coon",
  "Sphynx",
];
app.get("/api/cat", breedsOfCat);

function breedsOfCat(req: any, res: any) {
  if (catBreeds.length === 0) {
    return res.status(404).json({ message: "no cat breeds found" });
  }
  return res.json({
    status: 201,
    message: catBreeds,
  });
}

//USER. PROFILE
const userProfile: any = {
  name: "Iconic",
  age: "23",
  email: "iconic@gmail.com",
};

app.get("/api/me", UserData);

function UserData(req: any, res: any) {
  return res.status(201).json({ message: userProfile });
}

app.listen(port, () => {
  `Server is running on port ${port}`;
});
