import express from 'express'

const router = express.Router();

router
    .route("/")
    // Get/Read
    .get((req, res) => {
        res.send('Testing, GET Route')
    })
    // Post/Create
    .post((req, res) => {
        res.send('Testing, POST Route')
    });

router
    .route("/:id")
    // Put/Update
    .put((req, res) => {
        res.send(`Testing, PUT Route: Param value ${req.params.id}`)
    })
    // Delete/Remove
    .delete((req, res) => {
        res.send(`Testing, DELETE Route: Param value ${req.params.id}`)
    });

    // Error Test
router
    .get("/error", (req, res, next) => {
        throw new Error("Test error: Somethings not right!")
    });

export default router;