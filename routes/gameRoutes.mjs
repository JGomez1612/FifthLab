import express from 'express'
import { games } from '../data/games.mjs'

const router = express.Router();

router
    .route("/")
    .get((req, res) => {
        res.json(games);
    })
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
            res.json({ error: "Insufficient Data"});
        }
    });

export default router;