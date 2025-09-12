import express from 'express';
import { reviews } from '../data/reviews.mjs'

const router = express.Router()

router
    .route("/")
    .get((req,res) => {
        res.json(reviews);
    })
    .post((req, res) => {
        const { userId, gameId, rating, comment, date} = req.body
        let id = reviews[reviews.length - 1].id + 1;
        if(userId && gameId && rating && comment && date) {
            const review = {
                id: id,
                userId: userId,
                gameId: gameId,
                rating: rating,
                comment: comment,
                date: date,
            };
            reviews.push(review);
            res.json(reviews[reviews.length - 1]);
        } else {
            res.json({ error: "Insufficient Data"});
        }
    });

router
    .route("/:id")
    .get((req, res, next) => {
        const review = reviews.find((r) => r.id == req.params.id);

        if (review) res.json(review)
            else(next);
    })
    .patch((req, res, next) => {
        const id = req.params.id;
        const data = req.body;
        const review = reviews.find((review, i) => {
            if (review.id == id) {
                for (const item in data) {
                    reviews[i][item] = data[item];
                }
                return true;
            }
        })
        if (review) {
            res.json(review)
        } else next();
    })
    .delete((req, res, next) => {
        const id = req.params.id;
        const review = reviews.find((review, i) => {
            if(review.id == id) {
                reviews.splice(i, 1)
                return true;
            }
        });
        if (review) {
            res.json(reviews)
        } else next();
    });

export default router;