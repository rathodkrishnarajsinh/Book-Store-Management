const { authorsTable } = require('../models/authors.model');
const db = require("../db");
const { eq , sql } = require("drizzle-orm");
const { title } = require('node:process');
const { error } = require('node:console');

exports.getAllAuthors = async function (req , res) {
  const author = await db.select().from(authorsTable);
  return res.status(200).json(author);
}

exports.getAuthorsById = async function (req , res) {
  const [author] = await db.select().from(authorsTable).where(eq(authorsTable.id,req.params.id));
  if(!author){
    return res.status(404).json({ error : `Given ${req.params.id} does not exist`});
  }
  return res.json(author);
}

exports.createAuthor = async function(req,res){
  const{firstName , lastName , email} = req.body;
  const [result] = await db.insert(authorsTable).values({
    firstName,lastName,email,
  }).returning({ id : authorsTable.id});
return res.json({ Message: "Author has been created" , id:result.id});
}