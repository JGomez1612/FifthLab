export default function globalError(err, req, res, next) {
    res.status(500).send(err.message);
}

