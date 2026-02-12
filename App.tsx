
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Flower2 } from 'lucide-react';
import * as mammoth from 'mammoth';
import { useGemini } from './hooks/useGemini';
import { AppStatus, HistoryItem, FileData } from './types';
import { PRESETS } from './constants';
import { parseGeminiOutput } from './utils/parser';
import { ErrorBanner } from './components/UI';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ResultStats } from './components/ResultStats';
import { ReportViewer } from './components/ReportViewer';
import { generateReport } from './services/DocxGenerator';
import { generatePresentation } from './services/PptxGenerator';

const PeachBlossom = ({ className = "w-5 h-5" }: { className?: string }) => (
  <div className={`${className} text-pink-500 flex items-center justify-center`}>
    <Flower2 strokeWidth={2.5} />
  </div>
);

const ApricotBlossom = ({ className = "w-5 h-5" }: { className?: string }) => (
  <div className={`${className} text-yellow-500 flex items-center justify-center`}>
    <Flower2 strokeWidth={2.5} />
  </div>
);

const App: React.FC = () => {
  const [fileData, setFileData] = useState<FileData | null>(null);
  const [inputText, setInputText] = useState(PRESETS[1].prompt);
  const [activePreset, setActivePreset] = useState(PRESETS[1].id);
  const [userKey, setUserKey] = useState<string>('');
  const [showKey, setShowKey] = useState(false);
  const [keySaved, setKeySaved] = useState(false);

  // History states
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const scrollRef = useRef<HTMLDivElement>(null);

  const { status, error, rawOutput, processFile, resetState, setRawOutput } = useGemini();

  useEffect(() => {
    // Load API Key
    const savedKey = localStorage.getItem('VISION_SCRIPT_KEY');
    if (savedKey) {
      setUserKey(savedKey);
      setKeySaved(true);
    }

    // Load History
    const savedHistory = localStorage.getItem('VISION_SCRIPT_HISTORY');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Lỗi tải lịch sử");
      }
    }
  }, []);

  const saveKey = () => {
    localStorage.setItem('VISION_SCRIPT_KEY', userKey);
    setKeySaved(true);
    setTimeout(() => setKeySaved(false), 2000);
  };

  const saveToHistory = (output: string, name: string, preset: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      fileName: name,
      timestamp: Date.now(),
      rawOutput: output,
      activePreset: preset
    };

    const updatedHistory = [newItem, ...history].slice(20); // Lưu tối đa 20 bản ghi
    setHistory(updatedHistory);
    localStorage.setItem('VISION_SCRIPT_HISTORY', JSON.stringify(updatedHistory));
  };

  const loadFromHistory = (item: HistoryItem) => {
    setFileData({ base64: '', mimeType: 'restored', name: item.fileName });
    setRawOutput(item.rawOutput); // Using exposed setter from hook
    setActivePreset(item.activePreset as any);
    // Cuộn lên đầu
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteHistoryItem = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const updatedHistory = history.filter(item => item.id !== id);
    setHistory(updatedHistory);
    localStorage.setItem('VISION_SCRIPT_HISTORY', JSON.stringify(updatedHistory));
  };

  const handleFile = async (file: File) => {
    const isImage = file.type.startsWith('image/');
    const isPdf = file.type === 'application/pdf';
    const isWord = file.name.endsWith('.docx') || file.name.endsWith('.doc');

    const setError = (msg: string) => { alert(msg); }; // Temporary alert for file errors handled in UI

    if (!isImage && !isPdf && !isWord) {
      setError("Chỉ hỗ trợ Ảnh, PDF, Word.");
      return;
    }

    try {
      if (isWord) {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        setFileData({ base64: `data:text/plain;base64,${btoa(unescape(encodeURIComponent(result.value)))}`, mimeType: 'text/plain', name: file.name });
      } else {
        const reader = new FileReader();
        reader.onloadend = () => setFileData({ base64: reader.result as string, mimeType: file.type, name: file.name });
        reader.readAsDataURL(file);
      }
      resetState();
    } catch (err) {
      setError("Lỗi đọc tệp.");
    }
  };

  const handleProcess = async () => {
    if (!fileData) return;
    try {
      const result = await processFile(fileData, inputText, activePreset, userKey);
      saveToHistory(result, fileData.name, activePreset);
    } catch (err) {
      // Error handled in hook
    }
  };

  const parsedData = useMemo(() => parseGeminiOutput(rawOutput), [rawOutput]);

  const handleDownloadDocx = async () => {
    if (!fileData || !parsedData.tableRows || parsedData.tableRows.length === 0) {
      return;
    }

    try {
      const blob = await generateReport(fileData, parsedData);
      const element = document.createElement("a");
      element.href = URL.createObjectURL(blob);
      element.download = `VisionScript_Bao_Cao_${fileData.name.replace(/\.[^/.]+$/, "") || 'Document'}.docx`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } catch (error) {
      console.error("Export DOCX failed:", error);
      alert("Lỗi khi xuất file báo cáo.");
    }
  };

  const handleDownloadPptx = async () => {
    if (!fileData || !parsedData.tableRows || parsedData.tableRows.length === 0) {
      return;
    }

    try {
      await generatePresentation(fileData, parsedData);
    } catch (error) {
      console.error("Export PPTX failed:", error);
      alert("Lỗi khi xuất file trình chiếu.");
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-800 font-sans overflow-hidden">
      <Sidebar
        userKey={userKey} setUserKey={setUserKey}
        showKey={showKey} setShowKey={setShowKey}
        keySaved={keySaved} saveKey={saveKey}
        fileData={fileData} handleFile={handleFile}
        activePreset={activePreset} setActivePreset={setActivePreset}
        setInputText={setInputText}
        status={status} handleProcess={handleProcess}
        history={history} loadFromHistory={loadFromHistory}
        deleteHistoryItem={deleteHistoryItem}
      />

      <main className="flex-grow flex flex-col bg-[#F1F5F9]/20 relative">
        <Header status={status} parsedData={parsedData} handleDownloadDocx={handleDownloadDocx} handleDownloadPptx={handleDownloadPptx} />

        <div className="flex-grow p-10 overflow-hidden flex flex-col items-center gap-6">
          {error && <div className="w-full max-w-6xl"><ErrorBanner message={error} /></div>}

          <ResultStats parsedData={parsedData} />

          <ReportViewer ref={scrollRef} status={status} rawOutput={rawOutput} parsedData={parsedData} />
        </div>

        <footer className="h-12 flex items-center justify-center bg-purple-50 border-t border-purple-100 shadow-[0_-2px_10px_rgba(168,85,247,0.05)] gap-4">
          <PeachBlossom className="w-5 h-5 animate-pulse" />
          <p className="text-[13px] font-black tracking-[0.2em] text-purple-700 uppercase">TRƯỜNG TH&THCS BÃI THƠM 1994 - 2026</p>
          <ApricotBlossom className="w-5 h-5 animate-pulse" />
        </footer>
      </main>

      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 10px; }
        .font-serif { font-family: 'Crimson Pro', serif; }
      `}} />
    </div>
  );
};

export default App;
