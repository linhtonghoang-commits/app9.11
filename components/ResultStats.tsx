
import React from 'react';
import { AlertTriangle, Award, GraduationCap } from 'lucide-react';
import { Card } from './UI';
import { ParsedData } from '../types';
import { AnalyticsChart } from './AnalyticsChart';

interface ResultStatsProps {
    parsedData: ParsedData;
}

export const ResultStats: React.FC<ResultStatsProps> = ({ parsedData }) => {
    if (!parsedData.reportData && parsedData.tableRows.length === 0) return null;

    return (
        <div className="w-full max-w-6xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="w-full grid grid-cols-6 gap-4">
                <Card className="col-span-1 py-6 px-4 bg-white border-none shadow-xl rounded-[32px] flex flex-col items-center justify-center text-center gap-2 transition-transform hover:scale-105">
                    <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center text-pink-600 mb-1">
                        <AlertTriangle className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col gap-0.5">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">TỔNG SỐ LỖI</p>
                        <p className="text-4xl font-black text-slate-900 leading-none">
                            {parsedData.tableRows.length}
                        </p>
                    </div>
                </Card>

                <Card className="col-span-1 py-6 px-4 bg-white border-none shadow-xl rounded-[32px] flex flex-col items-center justify-center text-center gap-2 transition-transform hover:scale-105">
                    <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 mb-1">
                        <Award className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col gap-0.5">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">XẾP LOẠI</p>
                        <p className={`text-xl font-black leading-none ${parsedData.reportData?.rating === 'Tốt' ? 'text-emerald-600' : parsedData.reportData?.rating === 'Đạt' ? 'text-blue-600' : 'text-red-600'}`}>
                            {parsedData.reportData?.rating || "---"}
                        </p>
                    </div>
                </Card>

                <Card className="col-span-4 p-6 bg-white border-none shadow-xl rounded-[32px] overflow-hidden flex flex-col gap-4 group">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-[14px] bg-purple-100 flex-shrink-0 flex items-center justify-center text-purple-600">
                            <GraduationCap className="w-6 h-6" />
                        </div>
                        <div className="flex-grow min-w-0">
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">GÓC NHÌN CHUYÊN GIA HIỆN TẠI</p>
                            <p className="text-[14px] font-bold text-slate-700 italic leading-relaxed">
                                "{parsedData.reportData?.comment || "Hệ thống đang rà soát chi tiết cấu trúc văn bản của bạn..."}"
                            </p>
                        </div>
                    </div>
                </Card>
            </div>

            <Card className="w-full p-6 bg-white border-none shadow-xl rounded-[32px] overflow-hidden">
                <AnalyticsChart parsedData={parsedData} />
            </Card>
        </div>
    );
};
