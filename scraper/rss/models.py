from dataclasses import dataclass
from typing import Optional


@dataclass
class ArticleData:
    title: str
    summary: str
    url: str
    source: str
    published: str
    content: str = ""
    id: Optional[int] = None
    image_url: Optional[str] = None
