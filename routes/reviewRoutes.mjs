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

export default router;