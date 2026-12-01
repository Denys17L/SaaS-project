import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        message: "CampusDAO API is running"
    });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`CampusDAO API running on port ${PORT}`);
});