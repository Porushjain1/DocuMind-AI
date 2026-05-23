import os
from langchain_chroma import Chroma
from app.core.embeddings import get_embeddings

# Use a local directory for ChromaDB persistence
PERSIST_DIRECTORY = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "chroma_db")

def get_vector_store():
    """
    Initializes and returns the Chroma Vector Store.
    ChromaDB auto-persists when persist_directory is set.
    """
    embeddings = get_embeddings()
    
    vector_store = Chroma(
        collection_name="documind_collection",
        embedding_function=embeddings,
        persist_directory=PERSIST_DIRECTORY
    )
    return vector_store

def add_documents_to_store(docs):
    """
    Adds document chunks to the Chroma vector store.
    """
    vector_store = get_vector_store()
    vector_store.add_documents(docs)
    return True

def delete_document_vectors(document_id: str):
    """
    Deletes all vectors for a specific document from the store.
    """
    vector_store = get_vector_store()
    results = vector_store.get(where={"document_id": document_id})
    if results and results["ids"]:
        vector_store.delete(ids=results["ids"])
    return True
