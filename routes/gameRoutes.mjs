import express from 'express';
import { games } from '../data/games.mjs';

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

router
    .route("/:id")
    .get((req, res, next) => {
        const game = games.find((g) => g.id == req.params.id);

        if (game) res.json(game)
            else(next);
    })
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
    .delete((req, res, next) => {
        const id = req.params.id;
        const game = games.find((game, i) => {
            if(game.id == id){
            games.splice(i, 1)
            return true;
            }
        });
        if (game) {
            res.json(games);
        } else next();
    });

export default router;