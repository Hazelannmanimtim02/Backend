import { fetchStudent } from "../controllers/StudentController.js";
import express from "express";

const studentRoutes = express.Router();

studentRoutes.get('/all', fetchStudent);
studentRoutes.post('/new', StudentController.create);




export default studentRoutes;