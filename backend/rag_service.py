
from pathlib import Path
import json
import urllib.request

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

ROOT_DIR = Path(__file__).resolve().parents[1]
DOCUMENT_PATH = ROOT_DIR / "rag" / "documents" / "stockpulse_guide.md"

document = DOCUMENT_PATH.read_text(encoding="utf-8")

chunks = [
    section.strip()
    for section in document.split("\n## ")
    if section.strip()
]

vectorizer = TfidfVectorizer(stop_words="english")
document_vectors = vectorizer.fit_transform(chunks)


def retrieve_context(question: str, top_k: int = 3):
    question_vector = vectorizer.transform([question])
    scores = cosine_similarity(question_vector, document_vectors)[0]

    best_indices = scores.argsort()[::-1][:top_k]

    return [chunks[i] for i in best_indices if scores[i] > 0]


def ask_ollama(question: str):
    context_chunks = retrieve_context(question)

    if not context_chunks:
        return "Sorry, project documents mein is sawal ka jawab nahi mila."

    context = "\n\n".join(context_chunks)

    prompt = f"""
    You are StockPulse Lite assistant.
    Answer using only the provided project context.
    If the answer is not available, say you don't know.

    Context:
    {context}

    Question:
    {question}

    Answer:
    """

    payload = {
        "model": "llama3.2:3b",
        "prompt": prompt,
        "stream": False
    }

    request = urllib.request.Request(
        "http://localhost:11434/api/generate",
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"}
    )

    with urllib.request.urlopen(request, timeout=120) as response:
        result = json.loads(response.read().decode("utf-8"))

    return result["response"]
