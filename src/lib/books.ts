export type Mood = "adventurous" | "calm" | "romantic" | "curious" | "melancholic";
export type Category = "fiction" | "non-fiction" | "urdu" | "children" | "manga";

export type Book = {
  id: string;
  title: string;
  author: string;
  price: number;
  genre: string;
  pages: number;
  category: Category;
  moods: Mood[];
  isbn: string;
  blurb: string;
  bestseller?: boolean;
};

export const MOODS: { id: Mood; label: string; line: string }[] = [
  { id: "adventurous", label: "Adventurous", line: "Quests, storms and far horizons" },
  { id: "calm", label: "Calm", line: "Slow pages for quiet evenings" },
  { id: "romantic", label: "Romantic", line: "Longing, letters and second chances" },
  { id: "curious", label: "Curious", line: "Ideas that rewire the mind" },
  { id: "melancholic", label: "Melancholic", line: "Beautiful sadness, held gently" },
];

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "fiction", label: "Fiction" },
  { id: "non-fiction", label: "Non-Fiction" },
  { id: "urdu", label: "Urdu Books" },
  { id: "children", label: "Children" },
  { id: "manga", label: "Manga" },
];

export const BOOKS: Book[] = [
  { id: "laws", title: "The 48 Laws of Power", author: "Robert Greene", price: 2499, genre: "Strategy", pages: 452, category: "non-fiction", moods: ["curious"], isbn: "9780140280197", blurb: "Three thousand years of the history of power, distilled into forty-eight laws.", bestseller: true },
  { id: "alchemist", title: "The Alchemist", author: "Paulo Coelho", price: 1299, genre: "Fable", pages: 208, category: "fiction", moods: ["calm", "adventurous"], isbn: "9780062315007", blurb: "A shepherd boy follows his dream across the desert and finds himself.", bestseller: true },
  { id: "dune", title: "Dune", author: "Frank Herbert", price: 1899, genre: "Sci-Fi", pages: 617, category: "fiction", moods: ["adventurous", "curious"], isbn: "9780441172719", blurb: "Spice, sandworms and prophecy on the desert planet Arrakis.", bestseller: true },
  { id: "atomic", title: "Atomic Habits", author: "James Clear", price: 1599, genre: "Self-help", pages: 320, category: "non-fiction", moods: ["curious", "calm"], isbn: "9780735211292", blurb: "Tiny changes, remarkable results.", bestseller: true },
  { id: "gatsby", title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 999, genre: "Classic", pages: 180, category: "fiction", moods: ["romantic", "melancholic"], isbn: "9780743273565", blurb: "Glitter, longing and a green light across the bay.", bestseller: true },
  { id: "pride", title: "Pride and Prejudice", author: "Jane Austen", price: 899, genre: "Romance", pages: 432, category: "fiction", moods: ["romantic"], isbn: "9780141439518", blurb: "Elizabeth Bennet, Mr Darcy, and the wit that binds them.", bestseller: true },
  { id: "kite", title: "The Kite Runner", author: "Khaled Hosseini", price: 1199, genre: "Drama", pages: 371, category: "fiction", moods: ["melancholic"], isbn: "9781594631931", blurb: "Friendship, betrayal and redemption between Kabul and California.", bestseller: true },
  { id: "sapiens", title: "Sapiens", author: "Yuval Noah Harari", price: 1999, genre: "History", pages: 498, category: "non-fiction", moods: ["curious"], isbn: "9780062316097", blurb: "A brief history of humankind, from foragers to algorithms.", bestseller: true },
  { id: "hobbit", title: "The Hobbit", author: "J.R.R. Tolkien", price: 1499, genre: "Fantasy", pages: 310, category: "fiction", moods: ["adventurous"], isbn: "9780547928227", blurb: "Bilbo Baggins is swept into a quest for dragon gold." },
  { id: "1984", title: "1984", author: "George Orwell", price: 1099, genre: "Dystopia", pages: 328, category: "fiction", moods: ["curious", "melancholic"], isbn: "9780451524935", blurb: "Big Brother is watching, and Winston Smith dares to think." },
  { id: "notebook", title: "The Notebook", author: "Nicholas Sparks", price: 899, genre: "Romance", pages: 214, category: "fiction", moods: ["romantic", "melancholic"], isbn: "9780446605236", blurb: "A love story read aloud, one page at a time." },
  { id: "ikigai", title: "Ikigai", author: "García & Miralles", price: 999, genre: "Wellbeing", pages: 208, category: "non-fiction", moods: ["calm"], isbn: "9780143130727", blurb: "The Japanese secret to a long and happy life." },
  { id: "prince", title: "The Little Prince", author: "A. de Saint-Exupéry", price: 699, genre: "Children", pages: 96, category: "children", moods: ["calm", "melancholic"], isbn: "9780156012195", blurb: "What is essential is invisible to the eye." },
  { id: "walden", title: "Walden", author: "Henry D. Thoreau", price: 799, genre: "Nature", pages: 352, category: "non-fiction", moods: ["calm"], isbn: "9780691096124", blurb: "Two years in a cabin by a pond, and a life lived deliberately." },
  { id: "treasure", title: "Treasure Island", author: "R.L. Stevenson", price: 849, genre: "Adventure", pages: 292, category: "children", moods: ["adventurous"], isbn: "9780141321004", blurb: "Pirates, maps and Long John Silver." },
  { id: "forty", title: "The Forty Rules of Love", author: "Elif Shafak", price: 1399, genre: "Sufi Fiction", pages: 354, category: "urdu", moods: ["romantic", "calm"], isbn: "9780143118527", blurb: "Rumi, Shams of Tabriz, and the forty rules of a love that transforms." },
  { id: "jujutsu-1", title: "Jujutsu Kaisen, Vol. 1", author: "Gege Akutami", price: 1299, genre: "Action Manga", pages: 192, category: "manga", moods: ["adventurous", "curious"], isbn: "9781974710027", blurb: "A cursed relic pulls Yuji Itadori into a secret world of sorcerers and monsters." },
  { id: "berserk-1", title: "Berserk, Vol. 1", author: "Kentaro Miura", price: 1499, genre: "Dark Fantasy Manga", pages: 224, category: "manga", moods: ["adventurous", "melancholic"], isbn: "9781506711980", blurb: "Guts begins a brutal journey through a dark fantasy world ruled by ambition and fate." },
  { id: "vagabond-1", title: "Vagabond, Vol. 1", author: "Takehiko Inoue", price: 1399, genre: "Historical Manga", pages: 224, category: "manga", moods: ["adventurous", "curious"], isbn: "9781421520544", blurb: "A young swordsman searches for strength, purpose and the meaning of being invincible." },
  { id: "chainsaw-1", title: "Chainsaw Man, Vol. 1", author: "Tatsuki Fujimoto", price: 1199, genre: "Supernatural Manga", pages: 192, category: "manga", moods: ["adventurous", "curious"], isbn: "9781974709939", blurb: "Denji and his devil-dog companion take on a world that never plays fair." },
  { id: "spy-family-1", title: "Spy x Family, Vol. 1", author: "Tatsuya Endo", price: 1099, genre: "Comedy Manga", pages: 208, category: "manga", moods: ["calm", "romantic"], isbn: "9781974709932", blurb: "A spy, an assassin and a telepath pretend to be a family in this warm-hearted comedy." },
  { id: "death-note-1", title: "Death Note, Vol. 1", author: "Tsugumi Ohba", price: 1299, genre: "Thriller Manga", pages: 200, category: "manga", moods: ["curious", "melancholic"], isbn: "9781421501680", blurb: "A mysterious notebook gives its owner the power to decide who lives and who dies." },
  { id: "demon-slayer-1", title: "Demon Slayer, Vol. 1", author: "Koyoharu Gotouge", price: 1199, genre: "Action Manga", pages: 192, category: "manga", moods: ["adventurous", "melancholic"], isbn: "9781974700523", blurb: "Tanjiro begins his journey to save his sister and defeat the demons who changed his family forever." },
  { id: "demon-slayer-2", title: "Demon Slayer, Vol. 2", author: "Koyoharu Gotouge", price: 1199, genre: "Action Manga", pages: 192, category: "manga", moods: ["adventurous", "curious"], isbn: "9781974700530", blurb: "Tanjiro faces new demons while learning what it takes to survive as a Demon Slayer." },
  { id: "demon-slayer-3", title: "Demon Slayer, Vol. 3", author: "Koyoharu Gotouge", price: 1199, genre: "Action Manga", pages: 192, category: "manga", moods: ["adventurous", "curious"], isbn: "9781974700547", blurb: "A dangerous mission brings Tanjiro closer to the truth behind the demons." },
  { id: "jujutsu-2", title: "Jujutsu Kaisen, Vol. 2", author: "Gege Akutami", price: 1299, genre: "Action Manga", pages: 192, category: "manga", moods: ["adventurous", "curious"], isbn: "9781974710034", blurb: "Yuji enters the world of jujutsu sorcery as new curses gather around him." },
  { id: "jujutsu-3", title: "Jujutsu Kaisen, Vol. 3", author: "Gege Akutami", price: 1299, genre: "Action Manga", pages: 192, category: "manga", moods: ["adventurous", "curious"], isbn: "9781974710041", blurb: "The students face a deadly threat that tests every spell and instinct they have." },
  { id: "jujutsu-4", title: "Jujutsu Kaisen, Vol. 4", author: "Gege Akutami", price: 1299, genre: "Action Manga", pages: 192, category: "manga", moods: ["adventurous", "curious"], isbn: "9781974710058", blurb: "A new chapter begins as the young sorcerers confront curses beyond their training." },
];

export const formatPrice = (n: number) => `Rs. ${n.toLocaleString("en-US")}`;
export const findBook = (id: string) => BOOKS.find((b) => b.id === id);
export const coverUrl = (b: Book) => `https://covers.openlibrary.org/b/isbn/${b.isbn}-L.jpg?default=false`;
