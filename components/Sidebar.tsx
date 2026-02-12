
import React, { useRef } from 'react';
import {
    Key as KeyIcon,
    Eye,
    EyeOff,
    Upload,
    FileText,
    Zap,
    ChevronRight,
    History as HistoryIcon,
    Clock,
    Trash2,
    BookOpen,
    Pen
} from 'lucide-react';
import { Button } from './UI';
import { PRESETS } from '../constants';
import { AppStatus, HistoryItem, FileData } from '../types';

interface SidebarProps {
    userKey: string;
    setUserKey: (key: string) => void;
    showKey: boolean;
    setShowKey: (show: boolean) => void;
    keySaved: boolean;
    saveKey: () => void;
    fileData: FileData | null;
    handleFile: (file: File) => void;
    activePreset: string;
    setActivePreset: (id: string) => void;
    setInputText: (text: string) => void;
    status: AppStatus;
    handleProcess: () => void;
    history: HistoryItem[];
    loadFromHistory: (item: HistoryItem) => void;
    deleteHistoryItem: (e: React.MouseEvent, id: string) => void;
}

const EduLogo = ({ className = "w-6 h-6" }: { className?: string }) => (
    <div className={`relative ${className}`}>
        <BookOpen className="w-full h-full" strokeWidth={1.5} />
        <Pen className="absolute -top-1 -right-1 w-1/2 h-1/2 text-pink-500" strokeWidth={2.5} />
    </div>
);

export const Sidebar: React.FC<SidebarProps> = ({
    userKey, setUserKey, showKey, setShowKey, keySaved, saveKey,
    fileData, handleFile, activePreset, setActivePreset, setInputText,
    status, handleProcess, history, loadFromHistory, deleteHistoryItem
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
        <aside className="w-80 bg-yellow-50 border-r border-yellow-200 flex flex-col z-30 shadow-2xl h-screen">
            <div className="p-6 border-b border-yellow-100 flex items-center gap-3">
                <div className="bg-white/80 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-200/50">
                    <EduLogo className="text-blue-600 w-7 h-7" />
                </div>
                <div className="flex flex-col justify-center">
                    <h1 className="font-black text-slate-900 text-[22px] tracking-tighter uppercase leading-none">VisionScript</h1>
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.45em] -mt-0.5 ml-0.5">BÃI THƠM 09</span>
                </div>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-7 custom-scrollbar">
                <section className="space-y-3">
                    <label className="text-[10px] font-black text-pink-600 uppercase tracking-widest flex items-center gap-2">
                        <KeyIcon className="w-3 h-3" /> Cấu hình API
                    </label>
                    <div className="relative">
                        <input
                            type={showKey ? "text" : "password"}
                            value={userKey}
                            onChange={(e) => setUserKey(e.target.value)}
                            placeholder="Nhập Gemini API Key..."
                            className="w-full pl-3 pr-10 py-3 text-[11px] font-bold bg-white/60 border-2 border-yellow-100 rounded-2xl focus:ring-4 focus:ring-yellow-200 focus:border-blue-500 outline-none transition-all"
                        />
                        <button onClick={() => setShowKey(!showKey)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-500">
                            {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                    <Button size="sm" variant={keySaved ? "secondary" : "primary"} onClick={saveKey} className="w-full h-10 text-[10px] font-black uppercase rounded-xl shadow-sm">
                        {keySaved ? "ĐÃ LƯU KEY" : "LƯU VÀO TRÌNH DUYỆT"}
                    </Button>
                </section>

                <section className="space-y-3">
                    <label className="text-[10px] font-black text-pink-600 uppercase tracking-widest flex items-center gap-2">
                        <Upload className="w-3 h-3" /> Tài liệu gốc
                    </label>
                    <div
                        className={`relative h-24 rounded-3xl border-2 border-dashed transition-all flex flex-col items-center justify-center p-4 cursor-pointer hover:shadow-inner ${fileData ? 'border-pink-400 bg-pink-50/50' : 'border-yellow-200 bg-white/40'}`}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        {fileData ? (
                            <div className="flex flex-col items-center gap-1">
                                <FileText className="w-5 h-5 text-pink-600" />
                                <span className="text-[11px] font-black text-pink-700 truncate max-w-[150px]">{fileData.name}</span>
                            </div>
                        ) : (
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Tải tệp .docx / Ảnh</p>
                        )}
                        <input type="file" ref={fileInputRef} className="hidden" accept="image/*,application/pdf,.docx" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
                    </div>
                </section>

                <section className="space-y-3">
                    <label className="text-[10px] font-black text-pink-600 uppercase tracking-widest flex items-center gap-2">
                        <Zap className="w-3 h-3" /> Chế độ xử lý
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                        {PRESETS.map(p => (
                            <button
                                key={p.id}
                                title={p.label}
                                onClick={() => { setInputText(p.prompt); setActivePreset(p.id); }}
                                className={`h-12 rounded-2xl border-2 flex flex-col items-center justify-center transition-all group ${activePreset === p.id ? 'bg-pink-600 border-pink-600 text-white shadow-lg shadow-pink-100' : 'bg-white/60 border-yellow-100 text-slate-400 hover:border-pink-200 hover:text-pink-50'}`}
                            >
                                {p.icon}
                                <span className={`text-[7px] font-bold mt-1 uppercase tracking-tighter text-center leading-tight ${activePreset === p.id ? 'text-pink-50' : 'text-slate-400 group-hover:text-pink-400'}`}>
                                    {p.label}
                                </span>
                            </button>
                        ))}
                    </div>
                </section>

                <Button
                    className="w-full bg-slate-900 hover:bg-black py-5 rounded-3xl text-[12px] font-black uppercase shadow-xl flex items-center justify-center gap-3 transition-transform active:scale-95 mt-4"
                    onClick={handleProcess}
                    isLoading={status === AppStatus.LOADING}
                    disabled={!fileData || status === AppStatus.LOADING}
                >
                    BẮT ĐẦU HIỆU ĐÍNH <ChevronRight className="w-4 h-4" />
                </Button>

                <section className="space-y-4 pt-4 border-t border-yellow-200">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <HistoryIcon className="w-3 h-3" /> Lịch sử hiệu đính
                    </label>
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                        {history.length === 0 ? (
                            <div className="py-8 px-4 border-2 border-dashed border-yellow-100 rounded-2xl text-center">
                                <Clock className="w-6 h-6 text-yellow-200 mx-auto mb-2" />
                                <p className="text-[9px] font-bold text-yellow-300 uppercase tracking-tighter">Chưa có bài lưu</p>
                            </div>
                        ) : (
                            history.map(item => (
                                <div
                                    key={item.id}
                                    onClick={() => loadFromHistory(item)}
                                    className="group p-3 bg-white/60 hover:bg-white rounded-2xl border border-yellow-100 hover:border-blue-400 cursor-pointer transition-all relative flex flex-col gap-1 shadow-sm hover:shadow-md"
                                >
                                    <div className="flex justify-between items-start gap-2">
                                        <span className="text-[11px] font-black text-slate-700 truncate flex-grow leading-tight">{item.fileName}</span>
                                        <button
                                            onClick={(e) => deleteHistoryItem(e, item.id)}
                                            className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[8px] font-bold text-blue-500 uppercase px-1.5 py-0.5 bg-blue-50 rounded-md">
                                            {PRESETS.find(p => p.id === item.activePreset)?.label || 'Soát lỗi'}
                                        </span>
                                        <span className="text-[8px] font-medium text-slate-400">
                                            {new Date(item.timestamp).toLocaleDateString('vi-VN')} {new Date(item.timestamp).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </div>
        </aside>
    );
};
