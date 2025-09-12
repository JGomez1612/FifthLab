import express from 'express';
import { users } from '../data/users.mjs';

const router = express.Router();

router
    .route("/")
    // @route GET /users
    // @desc Get all users
    // @access Public
    .get((req, res) => {
        res.send(users)
    })
    // @route POST /users
    // @desc Create new users
    // @access Public
    .post((req, res) => {
        const { name, username, email } = req.body;
        if (name && username && email) {
            if (users.find((user) => user.username == username)) {
                res.status(400).json({ err: "Username currently being used." });
                return;
            }
            const user = {
                id: users[users.length - 1].id + 1, // Find the last users id number and add one to it.
                name,
                username,
                email,
            }

            users.push(user);

            res.json(user);
        } else res.status(400).json({ msg: "Insuffecient Data" })
    });

router
    .route("/:id")
    // @route GET /users/:id
    // @desc Get Users by ID
    // @access Public
    .get((req, res, next) => {
        const user = users.find((user) => user.id == req.params.id);

        if (user) res.json(user);
        else next();
    })
    // @route PATCH /users/:id
    // @desc Update Users by ID
    // @access Public
    .patch((req, res, next) => {
        const id = req.params.id;
        const data = req.body;

        const user = users.find((user, i) => {
            if (user.id == id) {
                for (const item in data) {
                    users[i][item] = data[item];
                }
                return true
            }
        })
        if (user) {
            res.json(users)
        } else next();
    })
    // @route DELETE /users/:id
    // @desc Delete Users by ID
    // @access Public
    .delete((req, res, next) => {
        const id = req.params.id;
        const user = users.find((user, i) => {
            if (user.id == id) {
                users.splice(i, 1);
                return true;
            }
        })
        if (user) {
            res.json(users);
        } else next();
    });

// Error Test
router
    .get("/error", (req, res, next) => {
        throw new Error("Test error: Somethings not right!")
    });

export default router;