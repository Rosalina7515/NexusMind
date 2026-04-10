"use client";

import React, { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Send, Sparkles } from 'lucide-react';
import axios from 'axios';

const ForceGraph3D = dynamic(() => import('react-force-graph-3d'), { ssr: false });

export default function NexusGraph() {
  const graphRef = useRef<any>();
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const [graphData, setGraphData] = useState({
    nodes: [
      { id: '人工智能', group: 1, val: 20 },
      { id: '大语言模型', group: 1, val: 15 },
    ],
    links: [
      { source: '人工智能', target: '大语言模型', label: '包含' },
    ]
  });

  const handleIngest = async () => {
    if (!inputText.trim()) return;
    setIsProcessing(true);
    
    try {
      // 真实调用后端 API
	const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
	const response = await axios.post(`${apiUrl}/api/v1/ingest`, {
	  content: inputText
	});
      
      const { node, link } = response.data.extracted_data;

      setGraphData(prev => ({
        nodes: [...prev.nodes, node],
        links: [...prev.links, link]
      }));
      
      setInputText('');
      
      if (graphRef.current) {
         graphRef.current.d3Force('charge').strength(-120);
      }
    } catch (error) {
      console.error("记忆摄入失败:", error);
      alert("连接后端失败，请确保 backend/main.py 正在运行！");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="relative w-screen h-screen">
      <div className="absolute inset-0">
        <ForceGraph3D
          ref={graphRef}
          graphData={graphData}
          nodeLabel="id"
          nodeAutoColorBy="group"
          backgroundColor="#050505"
        />
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-4">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 flex items-center">
          <Sparkles className="w-6 h-6 text-indigo-400 ml-3" />
          <input 
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleIngest()}
            placeholder="输入想法，建立你的知识突触..."
            className="flex-1 bg-transparent text-white px-4 py-3 outline-none"
            disabled={isProcessing}
          />
          <button 
            onClick={handleIngest}
            disabled={isProcessing}
            className="p-3 bg-indigo-600 rounded-xl text-white"
          >
            {isProcessing ? "处理中..." : <Send className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}