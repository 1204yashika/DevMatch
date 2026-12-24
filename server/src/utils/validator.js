

const validateProfileEditData = (data={})=>{
    const allowedEditFields = ["firstName", "lastName", "emailId", "photoUrl", "gender", "age", "about", "skills"];

    const ifValid = Object.keys(data).every(field=>allowedEditFields.includes(field));

    return ifValid;
}


module.exports = {validateProfileEditData}