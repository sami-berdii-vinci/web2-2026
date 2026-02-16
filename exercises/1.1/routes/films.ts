import { Router } from "express";

const router = Router();

const defaultFilms =[
    {
        id: 1,
        title: "The Shawshank Redemption",
        director: "Frank Darabont",
        duration: 142,
        budget: 25000000,
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        imageURL: "https://m.media-amazon.com/images/I/51NiGlapXlL._AC_.jpg"
    },
    {
        id: 2,
        title: "The Godfather",
        director: "Francis Ford Coppola",
        duration: 175,
        budget: 6000000,
    },
    {
        id: 3,
        title: "The Dark Knight",
        director: "Christopher Nolan",
        duration: 152,
        description: "When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on the people of Gotham. The Dark Knight must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        imageURL: "https://m.media-amazon.com/images/I/51EbJjlL8-L._AC_.jpg"
    }
];

router.get("/", (_req, res) => {
    return res.json(defaultFilms);
});


export default router;