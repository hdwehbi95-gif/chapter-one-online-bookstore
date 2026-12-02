const books = [
  {
    id: 3,
    title: "Diary of a Wimpy Kid",
    author: "Jeff Kinney",
    category: "Fiction",
    image: "https://wimpykid.com/wp-content/uploads/2021/10/1.png",
    angledCover: true,
    price: "$14.00",
    priceValue: 14,
    description: "Greg Heffley records the ups and downs of starting middle school in his journal."
  },
  {
    id: 4,
    title: "Diary of a Wimpy Kid: Rodrick Rules",
    author: "Jeff Kinney",
    category: "Fiction",
    image: "https://wimpykid.com/wp-content/uploads/2021/10/2.png",
    angledCover: true,
    price: "$14.00",
    priceValue: 14,
    description: "Greg tries to keep an embarrassing secret from getting out, but his older brother Rodrick knows what happened."
  },
  {
    id: 5,
    title: "Diary of a Wimpy Kid: The Last Straw",
    author: "Jeff Kinney",
    category: "Fiction",
    image: "https://wimpykid.com/wp-content/uploads/2021/10/3.png",
    angledCover: true,
    price: "$14.00",
    priceValue: 14,
    description: "Greg's dad wants him to toughen up, and Greg has to find a way around his plans."
  },
  {
    "id": 6,
    "title": "Diary of a Wimpy Kid: Dog Days",
    "author": "Jeff Kinney",
    "category": "Fiction",
    "image": "https://wimpykid.com/wp-content/uploads/2021/10/4.png",
    "angledCover": true,
    "price": "$14.00",
    priceValue: 14,
    "description": "Greg has big plans for a lazy summer, but his family has other ideas."
  },
  {
    "id": 7,
    "title": "Diary of a Wimpy Kid: The Ugly Truth",
    "author": "Jeff Kinney",
    "category": "Fiction",
    "image": "https://wimpykid.com/wp-content/uploads/2021/10/5.png",
    "angledCover": true,
    "price": "$14.00",
    priceValue: 14,
    "description": "Greg faces new responsibilities and the awkward surprises of growing up."
  },
  {
    "id": 8,
    "title": "Diary of a Wimpy Kid: Cabin Fever",
    "author": "Jeff Kinney",
    "category": "Fiction",
    "image": "https://wimpykid.com/wp-content/uploads/2021/10/6.png",
    "angledCover": true,
    "price": "$14.00",
    priceValue: 14,
    "description": "A snowstorm traps Greg at home just as he is trying to stay out of trouble."
  },
  {
    "id": 9,
    "title": "Five Nights at Freddy's: The Silver Eyes",
    "author": "Scott Cawthon and Kira Breed-Wrisley",
    "category": "Horror",
    "image": "images/covers/silver-eyes-angled.png",
    "angledCover": true,
    "price": "$15.00",
    priceValue: 15,
    "description": "Charlie and her friends return to Freddy Fazbear's Pizza and uncover what the abandoned restaurant has been hiding."
  },
  {
    "id": 10,
    "title": "Five Nights at Freddy's: The Twisted Ones",
    "author": "Scott Cawthon and Kira Breed-Wrisley",
    "category": "Horror",
    "image": "images/covers/twisted-ones-angled.png",
    "angledCover": true,
    "price": "$15.00",
    priceValue: 15,
    "description": "A new string of disturbing discoveries forces Charlie to face what she thought she had left behind."
  },
  {
    "id": 11,
    "title": "Five Nights at Freddy's: The Fourth Closet",
    "author": "Scott Cawthon and Kira Breed-Wrisley",
    "category": "Horror",
    "image": "images/covers/fourth-closet-angled.png",
    "angledCover": true,
    "price": "$15.00",
    priceValue: 15,
    "description": "John and his friends look for answers as familiar faces and disappearances pull them back into the mystery."
  },
  {
    "id": 12,
    "title": "Minecraft: The Island",
    "author": "Max Brooks",
    "category": "Adventure",
    "image": "images/covers/minecraft-island-angled.png",
    "angledCover": true,
    "price": "$15.00",
    priceValue: 15,
    "description": "A stranded explorer must figure out the rules of a blocky island to survive."
  },
  {
    "id": 13,
    "title": "Minecraft: The Crash",
    "author": "Tracey Baptiste",
    "category": "Adventure",
    "image": "images/covers/minecraft-crash-angled.png",
    "angledCover": true,
    "price": "$15.00",
    priceValue: 15,
    "description": "Bianca enters a virtual Minecraft world and searches for her missing friend."
  },
  {
    "id": 14,
    "title": "Minecraft: The Lost Journals",
    "author": "Mur Lafferty",
    "category": "Adventure",
    "image": "images/covers/minecraft-lost-journals-angled.png",
    "angledCover": true,
    "price": "$15.00",
    priceValue: 15,
    "description": "An old journal leads two friends through a portal into the Nether."
  },
  {
    "id": 15,
    "title": "Holes",
    "author": "Louis Sachar",
    "category": "Fiction",
    "image": "https://covers.openlibrary.org/b/isbn/9780374312640-M.jpg?default=false",
    "price": "$15.00",
    priceValue: 15,
    "description": "Stanley digs holes at a desert camp and starts to suspect the warden is looking for something."
  },
  {
    "id": 16,
    "title": "Charlotte's Web",
    "author": "E. B. White",
    "category": "Fiction",
    "image": "https://covers.openlibrary.org/b/isbn/9780064400558-M.jpg?default=false",
    "price": "$15.00",
    priceValue: 15,
    "description": "A clever spider named Charlotte comes up with a plan to save her friend Wilbur."
  },
  {
    id: 17,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    category: "Fiction",
    image: "images/covers/to-kill-a-mockingbird.png",
    angledCover: true,
    price: "$15.00",
    priceValue: 15,
    description: "Scout Finch grows up in a small Alabama town as her father defends a man in a trial that divides their community."
  },
  {
    id: 18,
    title: "Harry Potter and the Goblet of Fire",
    author: "J.K. Rowling",
    category: "Adventure",
    image: "images/covers/goblet-of-fire.png?v=2",
    angledCover: true,
    price: "$18.00",
    priceValue: 18,
    description: "Harry is unexpectedly chosen to compete in the Triwizard Tournament, where dangerous tasks hide a larger threat."
  },
  {
    id: 19,
    title: "Dracula",
    author: "Bram Stoker",
    category: "Horror",
    image: "images/covers/dracula.png?v=2",
    angledCover: true,
    price: "$16.00",
    priceValue: 16,
    description: "After Count Dracula makes his way to England, a small group pieces together his plans and tries to stop him."
  },
  {
    id: 20,
    title: "Captain Underpants and the Tyrannical Retaliation of the Turbo Toilet 2000",
    author: "Dav Pilkey",
    category: "Fiction",
    image: "images/covers/captain-underpants.png",
    angledCover: true,
    price: "$15.00",
    priceValue: 15,
    description: "George, Harold, and Captain Underpants face the return of the Turbo Toilet 2000."
  }
];
