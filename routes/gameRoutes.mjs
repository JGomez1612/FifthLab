import express from 'express';
import { games } from '../data/games.mjs';

const router = express.Router();

router
    .route("/")
    // @route GET /games
    // @desc Get all games
    // @access Public
    .get((req, res) => {
        res.json(games);
    })
    // @route POST /games
    // @desc Create new games
    // @access Public
    .post((req, res) => {
        const { title, genre, rating, releaseDate } = req.body;
        let id = games[games.length - 1].id + 1;
        if (title && genre && rating && releaseDate) {
            const game = {
                id: id,
                title: title,
                genre: genre,
                rating: rating,
                releaseDate: releaseDate,
            };
            games.push(game);
            res.json(games[games.length - 1]);
        } else {
            res.json({ error: "Insufficient Data" });
        }
    });

router
    .route("/:id")
    // @route GET /games/:id
    // @desc GET games by ID
    // @access Public
    .get((req, res, next) => {
        const game = games.find((g) => g.id == req.params.id);

        if (game) res.json(game)
        else (next);
    })
    // @route PATCH /games/:id
    // @desc Update games by ID
    // @access Public
    .patch((req, res, next) => {
        const id = req.params.id;
        const data = req.body;
        const game = games.find((game, i) => {
            if (game.id == id) {
                for (const item in data) {
                    games[i][item] = data[item];
                }
                return true;
            }
        })
        if (game) {
            res.json(game)
        } else next();
    })
    // @route DELETE /games/:id
    // @desc Delete games by ID
    // @access Public
    .delete((req, res, next) => {
        const id = req.params.id;
        const game = games.find((game, i) => {
            if (game.id == id) {
                games.splice(i, 1)
                return true;
            }
        });
        if (game) {
            res.json(games);
        } else next();
    });

export default router;