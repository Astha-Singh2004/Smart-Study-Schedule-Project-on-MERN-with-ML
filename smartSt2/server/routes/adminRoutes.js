const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController'); 

router.post('/login', adminController.adminLogin);
router.get('/users', adminController.getAllUsers);
router.put('/users/:id', adminController.updateUser);
router.delete('/users/:id', adminController.deleteUserAndSchedules);
router.get('/subjectschedule', adminController.getSchedulesByEmail);


module.exports = router;
