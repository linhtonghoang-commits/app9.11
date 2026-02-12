
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ParsedData } from '../types';

interface AnalyticsChartProps {
    parsedData: ParsedData;
}

export const AnalyticsChart: React.FC<AnalyticsChartProps> = ({ parsedData }) => {
    const data = useMemo(() => {
        const paragraphCounts: Record<string, number> = {};

        parsedData.tableRows.forEach(row => {
            const location = row[2] || "Khác"; // Column index 2 is "Vị trí"
            // Basic normalization: "Đoạn 1" -> "Đoạn 1", "Đoạn 1 (dòng 2)" -> "Đoạn 1"
            const match = location.match(/Đoạn\s*\d+/i);
            const key = match ? match[0] : "Khác";

            paragraphCounts[key] = (paragraphCounts[key] || 0) + 1;
        });

        // Sort by paragraph number if possible
        return Object.entries(paragraphCounts)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => {
                const numA = parseInt(a.name.match(/\d+/)?.[0] || "9999");
                const numB = parseInt(b.name.match(/\d+/)?.[0] || "9999");
                return numA - numB;
            });
    }, [parsedData.tableRows]);

    if (data.length === 0) return null;

    return (
        <div className="w-full h-64 mt-4">
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 text-center">PHÂN BỐ LỖI THEO ĐOẠN VĂN</p>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                    <XAxis
                        dataKey="name"
                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                        axisLine={false}
                        tickLine={false}
                        allowDecimals={false}
                    />
                    <Tooltip
                        cursor={{ fill: '#f1f5f9' }}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#f472b6' : '#a855f7'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};
