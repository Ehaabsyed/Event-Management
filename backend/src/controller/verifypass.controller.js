import Pass from "../models/pass.model.js";

export const verifyPass = async (req, res) => {
  try {
    const { qrData } = req.body;
    const lines = qrData.split('\n');
    const data={}
    lines.forEach(line => {
        const [key, value] = line.split(': ');
        data[key.trim()] = value.trim();
    });
    // console.log(data);
    const isValid= await Pass.findOne({email: data['Email'], ticketId: data['ID']});
    // console.log(isValid);
    
    if(!isValid){
        return res.json({success:false, message: "Invalid Pass"});
    }
    if(isValid.used){
        return res.json({success:false,used:true, message: "Pass Already Used",pass:isValid});
    }
    isValid.used=true;
    isValid.usedAt=new Date();
    await isValid.save();
    return res.json({success:true, message: "Pass Verified Successfully",pass:isValid});
  } catch (error) {
    // console.error("Error verifying pass:", error);
    return res.json({ success: false, message: "INVALID PASS" });
  }

    
}