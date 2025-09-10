import express from 'express'

const router = express.Router();

router
    .route("/")
    // Get/Read
    .get((req, res) =>{
        res.send('Testing, Home Path')
    });
    
router
    .get("/error", (req, res, next) => {
        throw new Error("Test error: Somethings not right!")
    });
export default router;