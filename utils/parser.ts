
import { ParsedData } from '../types';

export const parseGeminiOutput = (rawOutput: string): ParsedData => {
    const markedMatch = rawOutput.match(/\[MARKED_START\]([\s\S]*?)\[MARKED_END\]/);
    const tableMatch = rawOutput.match(/\[TABLE_START\]([\s\S]*?)(?:\[TABLE_END\]|$)/);
    const reportMatch = rawOutput.match(/\[REPORT_START\]([\s\S]*?)(?:\[REPORT_END\]|$)/);

    const markedText = markedMatch ? markedMatch[1].trim() : "";
    const tableContent = tableMatch ? tableMatch[1].trim() : "";
    let reportData = null;

    if (reportMatch) {
        try {
            const jsonStr = reportMatch[1].trim();
            if (jsonStr.endsWith('}')) {
                reportData = JSON.parse(jsonStr);
            }
        } catch (e) { }
    }

    const tableLines = tableContent.split('\n').map(line => line.trim());
    const tableRows = tableLines
        .filter(line => line.startsWith('|') && line.includes('|'))
        .map(line => {
            const cells = line.split('|').map(cell => cell.trim());
            return cells.slice(1, -1);
        });

    const dataRows = tableRows.filter(row => {
        const isHeader = row.some(cell => cell.toLowerCase().includes('stt') || cell.toLowerCase().includes('từ sai'));
        const isSeparator = row.some(cell => cell.includes('---'));
        return !isHeader && !isSeparator && row.length >= 6;
    });

    return { markedText, tableRows: dataRows, reportData };
};
