# Assignment 2 - Books API with Express (Variant 1)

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

## Architecture  

A request passes through `requestId` (sets `req.id` and `X-Request-Id`), `logger` (logs on `res.on('finish')`), and `express.json()` before reaching the router. The router maps method + path to the validation middleware and the controller, which calls the model and sends the JSON response with `res.status().json()`. The model is the only layer that reads or writes `data/books.json`, and any error goes via `next(err)` to the centralized error handler registered last.  

## What Express replaced  

1. Regex routing -> `express.Router()` and `/:id`  
2. `new URL` + `searchParams` -> `req.query` / `req.params`
3. Manual stream body parsing -> `express.json()`  
4. `res.writeHead` + `JSON.stringify` -> `res.status().json()`  

## AI usage statement

I used ChatGPT to help understand the assignment requirements and debug the code.