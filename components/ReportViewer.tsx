
import React, { forwardRef } from 'react';
import {
    FileSearch,
    Loader2,
    BookMarked,
    CheckCircle,
    MessageSquareWarning,
    Lightbulb
} from 'lucide-react';
import { Card } from './UI';
import { AppStatus, ParsedData } from '../types';

interface ReportViewerProps {
    status: AppStatus;
    rawOutput: string;
    parsedData: ParsedData;
}

export const ReportViewer = forwardRef<HTMLDivElement, ReportViewerProps>(({ status, rawOutput, parsedData }, ref) => {
    return (
        <Card className="w-full max-w-6xl flex-grow bg-white shadow-2xl rounded-[40px] overflow-hidden border-none flex flex-col relative">
            <div ref={ref} className="flex-grow p-10 overflow-y-auto custom-scrollbar relative">
                {status === AppStatus.IDLE ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-200 gap-6">
                        <FileSearch className="w-24 h-24 stroke-[1] opacity-20" />
                        <p className="font-black uppercase tracking-[0.3em] text-[12px] opacity-40">CHUYÊN GIA ĐANG ĐỢI TÀI LIỆU...</p>
                    </div>
                ) : status === AppStatus.LOADING && !rawOutput ? (
                    <div className="h-full flex flex-col items-center justify-center">
                        <Loader2 className="w-12 h-12 animate-spin text-pink-500" />
                        <span className="mt-4 font-black text-pink-500 uppercase tracking-widest text-[11px]">Giáo sư đang rà soát từng câu chữ...</span>
                    </div>
                ) : (
                    <div className="space-y-12">
                        {parsedData.reportData && (
                            <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-8">
                                    <BookMarked className="w-6 h-6 text-purple-600" />
                                    <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-widest">PHÂN TÍCH SƯ PHẠM CHI TIẾT</h3>
                                </div>

                                <div className="flex flex-col gap-8">
                                    <div className="space-y-4 p-8 rounded-[32px] bg-emerald-50/40 border border-emerald-100 hover:shadow-lg hover:shadow-emerald-50/50 transition-all">
                                        <div className="flex items-center gap-3 text-emerald-700 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                                                <CheckCircle className="w-5 h-5" />
                                            </div>
                                            <span className="text-[12px] font-black uppercase tracking-widest">ƯU ĐIỂM SÁNG GIÁ</span>
                                        </div>
                                        <p className="text-[15px] font-medium text-slate-700 leading-[1.8] whitespace-pre-wrap">
                                            {parsedData.reportData?.detailed_insights?.strengths || "Đang tổng hợp..."}
                                        </p>
                                    </div>

                                    <div className="space-y-4 p-8 rounded-[32px] bg-red-50/40 border border-red-100 hover:shadow-lg hover:shadow-red-50/50 transition-all">
                                        <div className="flex items-center gap-3 text-red-700 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                                                <MessageSquareWarning className="w-5 h-5" />
                                            </div>
                                            <span className="text-[12px] font-black uppercase tracking-widest">HẠN CHẾ CẦN LƯU Ý</span>
                                        </div>
                                        <p className="text-[15px] font-medium text-slate-700 leading-[1.8] whitespace-pre-wrap">
                                            {parsedData.reportData?.detailed_insights?.weaknesses || "Đang phân tích..."}
                                        </p>
                                    </div>

                                    <div className="space-y-4 p-8 rounded-[32px] bg-blue-50/40 border border-blue-100 hover:shadow-lg hover:shadow-blue-50/50 transition-all">
                                        <div className="flex items-center gap-3 text-blue-700 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                                                <Lightbulb className="w-5 h-5" />
                                            </div>
                                            <span className="text-[12px] font-black uppercase tracking-widest">LỜI KHUYÊN NÂNG TẦM</span>
                                        </div>
                                        <p className="text-[15px] font-medium text-slate-700 leading-[1.8] whitespace-pre-wrap">
                                            {parsedData.reportData?.detailed_insights?.pedagogical_advice || "Chờ ý kiến chuyên gia..."}
                                        </p>
                                    </div>
                                </div>
                            </section>
                        )}
                    </div>
                )}
            </div>
        </Card>
    );
});
