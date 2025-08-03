const express = require("express");
const cors = require("cors");
const app = express();
const port = 8080;

app.use(cors()); //Allow frontend to access API
app.use(express.json()); // parse JSON bodies

app.post("/api/appointment", (req, res) => {
  const data = req.body;

  if(!data.UserId || !data.DoctorId || !data.ClinicId)
  {
    return res.status(400).json({success:false, message:"Missing required fields"});
  }
  console.log("New Appointment:", data);

  res.status(200).json({success:true, message:"Appointment Created", data});
});

app.listen(port, ()=>{
    console.log(`API running at http://localhost:${port}`);
})
