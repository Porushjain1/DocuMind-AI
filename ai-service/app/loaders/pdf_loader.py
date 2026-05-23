import tempfile
import os
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter

def load_and_chunk_pdf(file_bytes, filename, document_id):
    """
    Loads a PDF from bytes, extracts text, and chunks it.
    Returns a list of Document objects with metadata.
    """
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as temp_file:
        temp_file.write(file_bytes)
        temp_file_path = temp_file.name

    try:
        loader = PyPDFLoader(temp_file_path)
        documents = loader.load()

        # Add custom metadata to each document page
        for doc in documents:
            doc.metadata["document_id"] = document_id
            doc.metadata["filename"] = filename

        # Split text into chunks
        text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=200,
            length_function=len,
            separators=["\n\n", "\n", ". ", " ", ""]
        )
        
        chunks = text_splitter.split_documents(documents)
        return chunks
        
    finally:
        if os.path.exists(temp_file_path):
            os.remove(temp_file_path)
