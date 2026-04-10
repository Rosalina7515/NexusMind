from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import asyncio
from dotenv import load_dotenv
import os

# 加载 .env 文件中的配置
load_dotenv()

# 现在你就可以用 os.getenv() 获取了，比如：
# OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

app = FastAPI(title="NexusMind API")

# 允许前端跨域请求
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class KnowledgeInput(BaseModel):
    content: str

@app.post("/api/v1/ingest")
async def ingest_data(payload: KnowledgeInput):
    """
    接收前端输入，模拟多智能体流转过程
    """
    if not payload.content:
        raise HTTPException(status_code=400, detail="内容不能为空")

    # 模拟智能体处理延迟
    await asyncio.sleep(2)

    # 模拟智能体提取出的图谱数据
    new_node_id = f"节点_{hash(payload.content) % 1000}"
    
    return {
        "status": "success",
        "message": "多智能体已完成数据提取与入库",
        "extracted_data": {
            "node": {"id": new_node_id, "group": 4, "val": 15},
            "link": {"source": "大语言模型", "target": new_node_id, "label": "动态关联"}
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)