const {ChatGoogle}=require('@langchain/google')
require('dotenv').config()
const model=new ChatGoogle({
    model:'gemini-3.6-flash',
    apiKey:process.env.GOOGLE_API_KEY,
})
module.exports=model;