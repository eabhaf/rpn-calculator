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

var maxRandom = 10;

app.use(bodyParser.json());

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
  const response = { maximum: maxRandom };
  res.send(JSON.stringify(response));
});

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

app.use(express.static('./static'));


// This is your stack; it's a Javascript array.
//
var stack = [];


/*
 * YOUR WORK GOES **BELOW** HERE!
 */

app.post("/push", function(req, res) {
  if (!req.body || !Array.isArray(req.body.values)) {
    return res.status(400).send("bad request\n");
  }

  for (const v of req.body.values) {
    if (typeof v !== "number" || !Number.isFinite(v)) {
      return res.status(400).send("bad request\n");
    }
  }

  stack = stack.concat(req.body.values);
  res.status(200).end();
});

function requireStackSize(n, res) {
  if (stack.length < n) {
    res.status(400).send("bad request\n");
    return false;
  }
  return true;
}

app.get("/length", function(req, res) {
  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(stack.length));
});

app.get("/peek", function(req, res) {
  if (!requireStackSize(1, res)) return;
  const top = stack[stack.length - 1];
  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(top));
});

app.get("/pop", function(req, res) {
  if (!requireStackSize(1, res)) return;
  const v = stack.pop();
  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(v));
});

app.get("/add", function(req, res) {
  if (!requireStackSize(2, res)) return;
  const b = stack.pop();
  const a = stack.pop();
  stack.push(a + b);
  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(""));
});

app.get("/subtract", function(req, res) {
  if (!requireStackSize(2, res)) return;
  const b = stack.pop();
  const a = stack.pop();
  stack.push(a - b);
  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(""));
});

app.get("/multiply", function(req, res) {
  if (!requireStackSize(2, res)) return;
  const b = stack.pop();
  const a = stack.pop();
  stack.push(a * b);
  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(""));
});

app.get("/divide", function(req, res) {
  if (!requireStackSize(2, res)) return;
  const b = stack.pop();
  const a = stack.pop();

  if (b === 0) {
    stack.push(a);
    stack.push(b);
    return res.status(400).send("bad request\n");
  }

  const result = Math.floor(a / b);
  stack.push(result);
  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(""));
});

/*
 * YOUR WORK GOES **ABOVE** HERE.
 */

app.post("/*", function(req, res) { res.status(404).send("not found\n"); });
app.get("/*", function(req, res) { res.status(404).send("not found\n"); });

app.listen(port, function() {
  console.log("listening on port", port, "...");
});

module.exports = app
