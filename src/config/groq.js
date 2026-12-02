const {ChatGroq}=require('@langchain/groq')
// import { ChatGroq } from '@langchain/groq'
require('dotenv').config()
const model=new ChatGroq({
    model:'openai/gpt-oss-120b',
    apiKey:process.env.GROQ_API_KEY
})
module.exports=model;