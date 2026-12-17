const express = require('express');
const app = express();
const cors = require('cors');
const { connectDb } = require('./dbConnection');
const student = require('./schema')
const port = 8001;

connectDb();//calling db connection 

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.post('/formData', async (req, res) => {

    try {

        const { id, firstName, lastName, dob, gender, email, phone, course, department, year, address, city, state, pincode } = req.body;

        console.log(id)

        if (!id || !firstName || !lastName || !dob || !gender || !email || !phone || !course || !department || !year || !address || !city || !state || !pincode) {

            return res.status(400).json({
                success: false,
                message: "Each field is mandatory"
            })
        }

        if (!/^\d{6}$/.test(String(pincode))) {
            return res.status(400).json({
                success: false,
                message: "Pincode must contain exactly 6 digits"
            });
        }

        const ids = await student.findOne({ roll_no: id })

        if (ids) {
            return res.json({
                success: false,
                message: "Roll No is already present"
            });
        }

        if (!ids) {
            const studentRegistration = await student.create({
                roll_no: id,
                name: firstName + " " + lastName,
                dob: dob,
                gender: gender,
                email: email,
                phone: phone,
                course: course,
                department: department,
                year: year,
                address: address,
                city: city,
                state: state,
                pincode: pincode
            })
            if (studentRegistration) {
                res.status(200).json({
                    success: true,
                    message: "Student data submitted successfully"
                })
            }

        }
    }
    catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Duplicate data already exists"
            })
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }



});


app.listen(port, () => { console.log(`Server running at http://localhost:${port}`) })