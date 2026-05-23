from fastapi import APIRouter, UploadFile, File, HTTPException, Form
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from app.services.rag_pipeline import (
    ingest_document, 
    chat_with_document, 
    stream_chat_with_document,
)
from app.core.vector_store import delete_document_vectors

router = APIRouter()

class ChatRequest(BaseModel):
    query: str
    document_id: str

class DeleteRequest(BaseModel):
    document_id: str

@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...), 
    document_id: str = Form(...)
):
    try:
        file_bytes = await file.read()
        result = ingest_document(file_bytes, file.filename, document_id)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/chat")
async def chat_with_doc(request: ChatRequest):
    try:
        result = chat_with_document(request.query, request.document_id)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/chat/stream")
async def stream_chat(request: ChatRequest):
    """SSE endpoint for streaming chat responses token-by-token."""
    try:
        return StreamingResponse(
            stream_chat_with_document(request.query, request.document_id),
            media_type="text/event-stream",
            headers={
                "Cache-Control": "no-cache",
                "Connection": "keep-alive",
                "X-Accel-Buffering": "no",
            }
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/delete")
async def delete_document(request: DeleteRequest):
    """Delete all vectors for a document from the vector store."""
    try:
        delete_document_vectors(request.document_id)
        return {"status": "success", "document_id": request.document_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
