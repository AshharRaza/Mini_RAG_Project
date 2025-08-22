import {PDFLoader} from '@langchain/community/document_loaders/fs/pdf'
import {RecursiveCharacterTextSplitter} from '@langchain/textsplitters'
import {GoogleGenerativeAIEmbeddings} from '@langchain/google-genai'
import dotenv from 'dotenv'
import CosineSimilarity from 'compute-cosine-similarity'
import {ChatGoogleGenerativeAI} from '@langchain/google-genai'

dotenv.config()
//Load and Split ka Code hai 
 const model = new GoogleGenerativeAIEmbeddings({
        model:'text-embedding-004',
        apiKey:process.env.API_KEY
    })
    const query = 'What is the name of chapter 2'

async function LoadAndSplit(){
    const loader = new PDFLoader('LangChain_Syllabus.pdf')
const docs = await loader.load()
// console.log(docs)
const splitter = new RecursiveCharacterTextSplitter({
    chunkSize:200,
    chunkOverlap:50,
})
const text = await splitter.splitDocuments(docs)
// console.log(text)
return text

}

async function  CreateEmbeddings() {
    const split = await LoadAndSplit()
    console.log(split.length)

   

    const embeddings = await Promise.all(
        split.map(async(text) => {
       const emb =  await model.embedQuery(text.pageContent)
       return {
        text: text.pageContent,
        emb
       }
    })

    

    )
    // console.log(embeddings)
    return embeddings
     
}

async function QueryEmbedding() {

    const queryEmbedding = await model.embedQuery(query)
    return queryEmbedding
    // console.log(queryEmbedding)

}

async function CosineFunction(){

    const queryEmbedding = await QueryEmbedding()
    const documentEmbedding = await CreateEmbeddings()
    // console.log(documentEmbedding)
    

   const score =  documentEmbedding.map((chunk) => {

    const top = CosineSimilarity(queryEmbedding,chunk.emb)
    return {text:chunk.text,top}
   })
//    console.log(score)
   score.sort((a,b) => b.top - a.top)
   const result = score.slice(0,2)
//    console.log(result)
   const context = result.map((res) => res.text)

//    console.log(context)
   return context
}

async function AskGemini() {

    const text = await CosineFunction();
    const model = new ChatGoogleGenerativeAI({
        model:'gemini-2.0-flash',
        apiKey:process.env.API_KEY
    })
    const result = await model.invoke(`Generative a proper response ${query} and this is an answer ${text} in few lines `)
    console.log(result.content)
}
AskGemini()