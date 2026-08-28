const express = require("express");
const app = express();
const port = 4900;
app.use(express.json());
// DATA:
let user = [
    {id: 1, name: "Hamza"},
    {id: 2, name: "adnan"},
    {id: 3, name: "pappu"},
    {id: 4, name: "jamal"},
];
//GET METHOD:
app.get('/user',(req,res) => {
    res.json(user);
});

//POST METHID:
app.post('/user', (req,res) =>{
    const newUser = {
        id: user.length+1,
        name: req.body.name
    };
    user.push(newUser);
    res.json(newUser);
});

//PUT METHOD:
app.put('/user', (req,res) => {
    const id = Number(req.params.id);
    const users = user.find(user => user.id === id);
    if(!users){
        return res.status(404).json({message: "user is unknown "});
    }
    user.name = req.body.name;
    re.json(user);
});
//DELETE METHOD:
app.delete("/uuser/:id", (req,res) => {
    const id = Number(req.params.id);

    const userIndex = user.findIndex(user => user.id === id);
    if(userIndex === -1){
        return res.status(404).json({message: "User is known unknown bro"});
    }
    const deleteUser = user.splice(userIndex, 1);

    res.json(deleteUser);
});

app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});

module.exports = app;