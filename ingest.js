// ✅ New
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { PineconeStore } from '@langchain/pinecone';
import { embeddings, pineconeIndex, namespace } from './pinecone.js';


//load pdf file

const loader = new PDFLoader("unit1.pdf");
const docs = await loader.load();
console.log(docs)

//chunks them

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100,
});

const chunks = await splitter.splitDocuments(docs);
console.log(chunks);

//embeddings and vector store

await PineconeStore.fromDocuments(chunks, embeddings, {
    pineconeIndex,
    namespace,
});

console.log("all data is stored in vector database")