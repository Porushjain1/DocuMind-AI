import json
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

from app.core.llm import get_llm
from app.core.vector_store import get_vector_store, add_documents_to_store
from app.loaders.pdf_loader import load_and_chunk_pdf

SYSTEM_PROMPT = (
    "You are an intelligent AI assistant for DocuMind AI. "
    "Use ONLY the following pieces of retrieved context to answer the user's question. "
    "If the answer is not found in the context, say: "
    "'I couldn't find information about that in the uploaded document.' "
    "Do NOT make up information. Keep answers concise but thorough. "
    "Use markdown formatting for better readability (headers, bullet points, bold text). "
    "When referencing specific parts of the document, mention the page number if available."
    "\n\n"
    "Context:\n{context}"
)

def ingest_document(file_bytes, filename, document_id):
    """
    Full pipeline to ingest a document: Load -> Chunk -> Embed -> Store
    """
    chunks = load_and_chunk_pdf(file_bytes, filename, document_id)
    add_documents_to_store(chunks)
    
    return {
        "status": "success",
        "document_id": document_id,
        "chunks_processed": len(chunks)
    }

def _format_docs(docs):
    """Format retrieved documents into a single context string."""
    return "\n\n".join(doc.page_content for doc in docs)

def _get_retriever(document_id: str):
    """Get a retriever filtered by document_id."""
    vector_store = get_vector_store()
    return vector_store.as_retriever(
        search_type="similarity",
        search_kwargs={"k": 5, "filter": {"document_id": document_id}}
    )

def _extract_citations(docs):
    """Extract citation info from retrieved documents."""
    sources = []
    for doc in docs:
        source_info = {
            "page": doc.metadata.get("page", 0) + 1,
            "source": doc.metadata.get("filename", "Unknown"),
            "snippet": doc.page_content[:200] + "..."
        }
        if source_info not in sources:
            sources.append(source_info)
    return sources

def chat_with_document(query: str, document_id: str):
    """
    Full RAG pipeline using LCEL (LangChain Expression Language):
    Retrieve context -> Build Prompt -> Generate Answer with LLM
    """
    llm = get_llm(streaming=False)
    retriever = _get_retriever(document_id)

    # Retrieve documents first (so we can extract citations)
    relevant_docs = retriever.invoke(query)
    context = _format_docs(relevant_docs)
    citations = _extract_citations(relevant_docs)

    # Build prompt and invoke LLM
    prompt = ChatPromptTemplate.from_messages([
        ("system", SYSTEM_PROMPT),
        ("human", "{input}"),
    ])

    chain = prompt | llm | StrOutputParser()
    answer = chain.invoke({"context": context, "input": query})

    return {
        "answer": answer,
        "citations": citations
    }

async def stream_chat_with_document(query: str, document_id: str):
    """
    Streaming version: yields tokens as they're generated for SSE.
    First retrieves context, then streams the LLM response.
    """
    llm = get_llm(streaming=True)
    retriever = _get_retriever(document_id)
    
    # Retrieve relevant documents
    relevant_docs = retriever.invoke(query)
    context = _format_docs(relevant_docs)
    citations = _extract_citations(relevant_docs)
    
    # Build the prompt
    prompt = ChatPromptTemplate.from_messages([
        ("system", SYSTEM_PROMPT),
        ("human", "{input}"),
    ])
    
    chain = prompt | llm
    
    # Stream tokens
    async for chunk in chain.astream({"context": context, "input": query}):
        token = chunk.content if hasattr(chunk, 'content') else str(chunk)
        if token:
            yield f"data: {json.dumps({'token': token})}\n\n"
    
    # Send citations at the end
    yield f"data: {json.dumps({'citations': citations, 'done': True})}\n\n"
