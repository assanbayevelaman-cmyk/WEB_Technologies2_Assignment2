# Assignment 1 - Books API (Variant 1)

- **Full name:** Assanbayev Yelaman  
- **Group:** SE-2538  
- **Last digit of student ID:** 1  
- **Variant:** Books - `/api/books`, filter by `author`  

## How to install and run

```bash
npm install
npm start    
# or in development mode:  
npm run dev
```

| Method | Path | curl example |  
|---|---|---|  
| GET | `/` | `curl http://localhost:3000/` |  
| GET | `/api/books` | `curl http://localhost:3000/api/books` |  
| GET | `/api/books?author=<value>` | `curl "http://localhost:3000/api/books?author=George%20Orwell"` |  
| GET | `/api/books/:id` | `curl http://localhost:3000/api/books/1` |  
| POST | `/api/books` | `curl -X POST http://localhost:3000/api/books -H "Content-Type: application/json" -d '{"title":"New","author":"Test","year":2020,"isRead":false}'` |  
| PUT | `/api/books/:id` | `curl -X PUT http://localhost:3000/api/books/1 -H "Content-Type: application/json" -d '{"title":"Replaced","author":"Test","year":2021,"isRead":true}'` |  
| PATCH | `/api/books/:id` | `curl -X PATCH http://localhost:3000/api/books/1 -H "Content-Type: application/json" -d '{"isRead":true}'` |  
| DELETE | `/api/books/:id` | `curl -X DELETE http://localhost:3000/api/books/1` | 

## AI usage statement

I used ChatGPT to help understand the assignment requirements and debug the code.