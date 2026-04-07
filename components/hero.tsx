"use client";

import { Bot, BookOpen, BrainCircuit, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Hero() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 xl:py-40 bg-slate-50/50">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-slate-900">
              张泽凡 <span className="text-corporate">Zefan Zhang</span>
            </h1>
            <div className="flex flex-wrap justify-center gap-2 text-lg md:text-xl text-slate-600 font-medium">
              <Badge variant="corporate" className="text-sm px-3 py-1 h-8">
                <BrainCircuit className="w-4 h-4 mr-1.5" /> 产品经理实习生
              </Badge>
              <Badge variant="outline" className="text-sm px-3 py-1 h-8">
                <BookOpen className="w-4 h-4 mr-1.5" /> 天津大学 985 计算机科学与技术
              </Badge>
            </div>
          </div>
          
          <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm text-slate-700 leading-relaxed text-left md:text-center max-w-2xl">
            <p className="mb-4">
              具备扎实的底层技术逻辑，深谙大语言模型与 RAG 架构边界。擅长把复杂的概率性技术转化为稳定可靠的商业产品方案。
            </p>
            <p>
              拥有 <span className="font-bold text-corporate">3 个 0-1 产品项目全链路落地经验</span>，熟练掌握需求拆解、Figma 高保真原型设计与 MVP 敏捷交付。
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Sparkles className="w-5 h-5 text-corporate" />
              <span>复杂信息降维</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Bot className="w-5 h-5 text-corporate" />
              <span>RAG 与 LLM 应用</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <BrainCircuit className="w-5 h-5 text-corporate" />
              <span>B端中后台设计</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
