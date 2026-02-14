# Classrooms

## Test Data:

- **POST /api/students Body:**

```
{
"name": "Ali",
"email": "ali@example.com"
}
```

- **POST /api/classrooms Body:**

```
{
"name": "Node.js Class",
"students": ["PASTE_STUDENT_ID_1", "PASTE_STUDENT_ID_2"]
}
```

- **GET /api/classrooms:** Get the list of classrooms populated by students names.

## Environment Variables

Create .env file with the following variables:

```
DBURL=mongodb://127.0.0.1:27017/class
PORT=5000
```

## Run the Server

`npm install` : to install the dependencies
`npm start` : to run the server

The server will run on [http://localhost:5000](http://localhost:5000) or [http://localhost:3000](http://localhost:3000)
