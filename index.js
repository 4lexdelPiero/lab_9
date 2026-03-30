const express = require("express");
const app = express();
const port = 3000;
 
app.use(express.static(__dirname));

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

app.get("/", (req, res, next) => {
    res.json({"message":"Ok"})
});

app.get('register.html', (req, res, next) => {
    res.sendFile(__dirname + '/' + 'register.html');
});

app.get('login.html', (req, res, next) => {
    res.sendFile(__dirname + '/' + 'login.html');
});
app.get("/api/users", (req, res, next) => {
    let sql = "select * from utenti"
    let params = []
    db.all(sql, params, (err, rows) => {
        if (err) {
          res.status(400).json({"error":err.message});
          return;
        }
        res.json({
            "message":"success",
            "data":rows || []
        })
      });
});

app.get("/api/user/:id", (req, res, next) => {
    let sql = "select * from utenti where id = ?"
    let params = [req.params.id]
    db.get(sql, params, (err, row) => {
        if (err) {
          res.status(400).json({"error":err.message});
          return;
        }
        res.json({
            "message":"success",
            "data":row || {}
        })
      });
});
