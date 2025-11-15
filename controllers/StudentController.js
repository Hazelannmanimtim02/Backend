import * as StudentModel from "../models/StudentModel.js";

export const fetchStudent = async (req, res) =>{
    try{
        const student = await StudentModel.getStudent();
        res.status(200).json({success: true, message: student});
    }catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

export const createStudents = async (req, res) =>{
    const {name, srcode, course,} = req.body
    try{
        const studentId = await StudentModel.insertStudents(name, srcode, course);
        res.status(200).json({success: true, message: studentId});
    }catch(e){
        console.log(e);
        res.status(500).json({ success: false, message: "Internal Server Error"})
    }
}

export const editStudents = async (req, res) =>{
    const {name, srcode, course,} = req.body
    const {studentId} = req.params

    try{
        const updateStudent = await StudentModel.updateStudents(name, srcode, course, studentId);
        res.status(200).json({success: true, message: updateStudent});
    }catch(e){
        console.log(e);
        res.status(500).json({ success: false, message: "Internal Server Error"})
    }
}

export const deleteStudents = async (req, res) =>{
    const {studentId} = req.params
    try{
        const deletedId = await StudentModel.deleteStudents(studentId);
        res.status(200).json({success: true, message: deletedId});
    }catch(e){
        console.log(e);
        res.status(500).json({ success: false, message: "Internal Server Error"})
    }
}
