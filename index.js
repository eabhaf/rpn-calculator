
// **************************************************
// Your changes for task 1 go in this file.
//
// See below.
//
// **************************************************

const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const port = process.env.PORT || 8000;

/**
 * Example of a different API.
 *
 * You can copy the ideas here to write your own API.
 *
 * This is an example of a random number generator.
 *
 * The HTTP endpoints are:
 *
 *   POST /test/maximum
 *
 *      The data is a JSON-encoded maximum for the random number generator, and
 *      this call sets the maximum to that value.
 *
 *   GET /test/maximum
 *
 *      Get the current maximum.
 *
 *   GET /test/random
 *
 *      Return a random number.
 */

var maxRandom = 10;

// For POST requests, parse the JSON-encoded body.  The result is stored
// in req.body. See POST "/test/maximum" example, below.
//
app.use(bodyParser.json());

// Example POST request with a JSON-encoded body.  The body is parsed into
// req.body (see above).
//
app.post("/test/maximum", function(req, res) {
  if ( req.body
       && req.body.hasOwnProperty("maximum")
       && Number.isInteger(req.body.maximum)
       && 0 < req.body.maximum ) {
    maxRandom = req.body.maximum;
    console.log("server: setting maximum to", maxRandom);
    res.setHeader("Content-Type", "text/plain");
    res.send(`server... ok, setting maximum: ${maxRandom}\n`);
  }
  else {
    res.status(400).send("bad request (invalid maximum value)\n");
  }
});

app.get("/test/maximum", function(req, res) {
  console.log("server: getting maximum", maxRandom);
  res.setHeader("Content-Type", "application/json");
  response = { maximum: maxRandom };
  res.send(JSON.stringify(response));
});

// Example GET request (including handling an error case).
//
app.get("/test/random", function(req, res) {
  if (maxRandom <= 0) {
    res.status(400).send("bad request (maximum not set)\n");
  }
  else {
    var r = Math.floor(Math.random() * maxRandom);
    console.log("server... sending random:", r);
    res.setHeader("Content-Type", "application/json");
    res.send(JSON.stringify(r) + "\n");
  }
});

/**
 * Serve static files from the directory ./static.
 */

app.use(express.static('./static'));

/* RPN calculator API.
 *
 * Javascript tips:
 *
 *   - Look carefully at the examples above.  Much of what you need to do
 *     can be achieved by copying and tweaking that code.
 *
 *   - You will need these:
 *       stack = stack.concat(values)
 *       stack.length (length of array "stack", like len(stack) in Python)
 *       value = stack.pop()
 *       stack.push(value)
 *
 *   - For the /push request, the JSON body will already have been parsed by
 *     the body parser above.  You don't need to do anything special.  Just
 *     validate req.body.values, much like the POST example above.
 *
 * The details of the required API are defined in static/README.md.
 */

// This is your stack; it's a Javascript array.
//
var stack = [];













/**
 * (You shouldn't have to change anything ABOVE here.)
 */

/*
 * YOUR WORK GOES **BELOW** HERE!
 *
 * Note...
 * The API above has endpoint names of the form "/test/____" (because it's just a demo).
 *
 * The endpoint names below will not include "/test", so they'll be things like "/pop",
 * or "/push".
 */

// POST /push
app.post("/push", (req, res) => {
    const data = req.body;

    if (!data || !Array.isArray(data.values)) {
        return res.sendStatus(400);
    }

    for (let i = 0; i < data.values.length; i++) {
        if (typeof data.values[i] !== "number") {
            return res.sendStatus(400);
        }
    }

    for (let i = 0; i < data.values.length; i++) {
        stack.push(data.values[i]);
    }

    res.sendStatus(200);
});

// GET /length
app.get("/length", (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(JSON.stringify(stack.length));
});

// GET /peek
app.get("/peek", (req, res) => {
    if (stack.length === 0) {
        return res.sendStatus(400);
    }
    res.setHeader("Content-Type", "application/json");
    res.send(JSON.stringify(stack[stack.length - 1]));
});

// GET /pop
app.get("/pop", (req, res) => {
    if (stack.length === 0) {
        return res.sendStatus(400);
    }
    const value = stack.pop();
    res.setHeader("Content-Type", "application/json");
    res.send(JSON.stringify(value));
});

// GET /add
app.get("/add", (req, res) => {
    if (stack.length < 2) {
        res.setHeader("Content-Type", "text/plain");
        return res.status(400).send("");
    }

    const b = stack.pop();
    const a = stack.pop();
    stack.push(a + b);

    res.setHeader("Content-Type", "text/plain");
    res.send("");
});

// GET /subtract
app.get("/subtract", (req, res) => {
    if (stack.length < 2) {
        res.setHeader("Content-Type", "text/plain");
        return res.status(400).send("");
    }

    const b = stack.pop();
    const a = stack.pop();
    stack.push(a - b);

    res.setHeader("Content-Type", "text/plain");
    res.send("");
});

// GET /multiply
app.get("/multiply", (req, res) => {
    if (stack.length < 2) {
        res.setHeader("Content-Type", "text/plain");
        return res.status(400).send("");
    }

    const b = stack.pop();
    const a = stack.pop();
    stack.push(a * b);

    res.setHeader("Content-Type", "text/plain");
    res.send("");
});

// GET /divide
app.get("/divide", (req, res) => {
    if (stack.length < 2) {
        res.setHeader("Content-Type", "text/plain");
        return res.status(400).send("");
    }

    const b = stack.pop();
    const a = stack.pop();

    if (b === 0) {
        res.setHeader("Content-Type", "text/plain");
        return res.status(400).send("");
    }

    stack.push(Math.floor(a / b));

    res.setHeader("Content-Type", "text/plain");
    res.send("");
});




/**
 * YOUR WORK GOES **ABOVE** HERE.
 *
 * (You shouldn't have to change anything BELOW here.)
 *
 * 404/not found, and start the server on the indicated port.
 */

app.post("/*", function(req, res) { res.status(404).send("not found\n"); });
app.get("/*", function(req, res) { res.status(404).send("not found\n"); });

app.listen(port, function() {
  console.log("listening on port", port, "...");
});

module.exports = app
