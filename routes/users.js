
const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();


/*
- Return all details from user.json file to client as JSON format
*/
router.get('/profile', (req,res) => {
  res.sendFile(path.join(__dirname, '../user.json'));
});

/*
- Modify /login router to accept username and password as JSON body parameter
- Read data from user.json file
- If username and  passsword is valid then send resonse as below 
    {
        status: true,
        message: "User Is valid"
    }
- If username is invalid then send response as below 
    {
        status: false,
        message: "User Name is invalid"
    }
- If passsword is invalid then send response as below 
    {
        status: false,
        message: "Password is invalid"
    }
*/
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  // Read user data from user.json file
  fs.readFile(__dirname + '/../user.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({
        status: false,
        message: "Server Error"
      });
    }
    
    const userData = JSON.parse(data);
    
    // Check if username is valid
    if (userData.username !== username) {
      return res.json({
        status: false,
        message: "User Name is invalid"
      });
    }
    
    // Check if password is valid
    if (userData.password !== password) {
      return res.json({
        status: false,
        message: "Password is invalid"
      });
    }
    
    // Both username and password are valid
    res.json({
      status: true,
      message: "User Is valid"
    });
  });
});

/*
- Modify /logout route to accept username as parameter and display message
    in HTML format like <b>${username} successfully logout.<b>
*/
router.get('/logout/:username', (req,res) => {
  const { username } = req.params;
  res.send(`<b>${username} successfully logged out.</b>`);
});

module.exports = router;