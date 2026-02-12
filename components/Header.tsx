
import React from 'react';
import { ShieldCheck, Loader2, FileDown, Projector } from 'lucide-react';
import { Button } from './UI';
import { AppStatus, ParsedData } from '../types';

interface HeaderProps {
    status: AppStatus;
    parsedData: ParsedData;
    handleDownloadDocx: () => void;
    handleDownloadPptx: () => void;
}

export const Header: React.FC<HeaderProps> = ({ status, parsedData, handleDownloadDocx, handleDownloadPptx }) => {
    return (
        <header className="h-20 bg-blue-50/90 backdrop-blur-md border-b border-blue-100 flex items-center justify-between px-10 z-10 shadow-sm w-full">
            <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-pink-500" />
                <div className="flex flex-col justify-center">
                    <h2 className="text-[13px] font-black text-pink-600 uppercase tracking-widest leading-none">KẾT QUẢ HIỆU ĐÍNH TỪ GIÁO SƯ</h2>
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.6em] mt-1 ml-0.5">CHUYÊN GIA 45 NĂM KINH NGHIỆM</span>
                </div>
            </div>
            {status === AppStatus.LOADING && (
                <div className="flex items-center gap-2 text-pink-600 font-black text-[10px] animate-pulse">
                    <Loader2 className="w-4 h-4 animate-spin" /> ĐANG QUÉT DỮ LIỆU...
                </div>
            )}
            {parsedData.tableRows.length > 0 && (
                <div className="flex items-center gap-3">
                    <Button size="sm" variant="outline" onClick={handleDownloadPptx} className="rounded-full px-4 h-9 text-[10px] font-black bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100 shadow-sm shadow-orange-100 flex items-center gap-2">
                        <Projector className="w-4 h-4" /> PPTX
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleDownloadDocx} className="rounded-full px-6 h-10 text-[11px] font-black bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 shadow-sm shadow-emerald-100 flex items-center gap-2">
                        <FileDown className="w-4 h-4" /> TẢI FILE WORD ({parsedData.tableRows.length} LỖI)
                    </Button>
                </div>
            )}
        </header>
    );
};
