from dotenv import load_dotenv
import os
from pathlib import Path

from langchain_groq import ChatGroq

load_dotenv()

ssl_cert_file = os.getenv("SSL_CERT_FILE")
if ssl_cert_file and not Path(ssl_cert_file).exists():
    os.environ.pop("SSL_CERT_FILE", None)

chatModel = ChatGroq(
    model="llama-3.1-8b-instant",
    api_key=os.getenv("GROQ_API_KEY"),
)