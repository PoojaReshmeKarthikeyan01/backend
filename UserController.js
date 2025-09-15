const User = require('../models/user');
//get/api/users
const getAllUsers = async (req, res,next) => {
    try{
        const users = await User.find();
        res.json(users);
       } catch (error) {
        next(error);
       }
    };

    const createuser = async (req, res,next) => {
        try{
           console.log(req.body);
            const Users =  await User.create(req.body);
            res.status(201).json(Users);
              } catch (error) {
            console.log(error);

        
        }
        };
//update/put
        const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Extract only the phone field (optional, for safety)
    const updateData = {};
    if (req.body.phone) {
      updateData.phone = req.body.phone;
    }

    const updated = await User.findByIdAndUpdate(id, updateData, { new: true });

    if (!updated) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(updated);
  } catch (error) {
    console.error(error);
    next(error);
  }
};


    //u can add more controller functions here for other user-related operations
module.exports = {
     getAllUsers,
        createuser,
        updateUser



};