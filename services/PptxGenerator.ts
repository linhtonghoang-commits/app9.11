
import PptxGenJS from 'pptxgenjs';
import { FileData, ParsedData } from '../types';
import { EDUCATION_CONFIG } from '../config';

export const generatePresentation = async (fileData: FileData, parsedData: ParsedData): Promise<void> => {
    const pptx = new PptxGenJS();

    // --- LAYOUT & THEME ---
    pptx.layout = 'LAYOUT_16x9';
    pptx.theme = { headFontFace: 'Cambria', bodyFontFace: 'Arial' };

    // --- SLIDE 1: TITLE SLIDE ---
    const slide1 = pptx.addSlide();
    slide1.background = { color: 'F1F5F9' }; // Light slat background

    // Decorative shapes
    slide1.addShape(pptx.shapes.RECTANGLE, { x: 0, y: 0, w: '100%', h: 0.8, fill: '2E74B5' });

    slide1.addText("BÁO CÁO HIỆU ĐÍNH HỌC THUẬT", {
        x: 0, y: 1.5, w: '100%', align: 'center',
        fontSize: 44, bold: true, color: '2E74B5', fontFace: 'Cambria'
    });

    slide1.addText(`Tài liệu: ${fileData.name}`, {
        x: 0, y: 3.0, w: '100%', align: 'center',
        fontSize: 24, italic: true, color: '555555'
    });

    slide1.addText(`Thực hiện bởi: ${EDUCATION_CONFIG.ROLES.DEFAULT}`, {
        x: 0, y: 4.0, w: '100%', align: 'center',
        fontSize: 20, color: '1F4D78'
    });

    slide1.addText(`Năm học: ${EDUCATION_CONFIG.CURRENT_YEAR}`, {
        x: 0, y: 5.5, w: '100%', align: 'center',
        fontSize: 18, color: '888888'
    });

    // --- SLIDE 2: OVERVIEW ---
    const slide2 = pptx.addSlide();
    slide2.addText("TỔNG QUAN & ĐÁNH GIÁ", {
        x: 0.5, y: 0.5, w: '80%', fontSize: 32, bold: true, color: '2E74B5', fontFace: 'Cambria'
    });
    slide2.addShape(pptx.shapes.LINE, { x: 0.5, y: 1.1, w: '90%', h: 0, line: { color: '2E74B5', width: 2 } });

    // Rating and Errors
    slide2.addText(`Xếp loại: ${parsedData.reportData?.rating || "N/A"}`, {
        x: 1.0, y: 2.0, w: 4.0, fontSize: 24, bold: true, color: 'C00000', bullet: true
    });

    slide2.addText(`Tổng số lỗi: ${parsedData.tableRows.length}`, {
        x: 1.0, y: 2.8, w: 4.0, fontSize: 24, bold: true, color: 'C00000', bullet: true
    });

    // Comment
    if (parsedData.reportData?.comment) {
        slide2.addText("Nhận xét chung:", { x: 1.0, y: 3.8, fontSize: 20, bold: true });
        slide2.addText(parsedData.reportData.comment, {
            x: 1.0, y: 4.3, w: '80%', fontSize: 18, italic: true, color: '555555'
        });
    }

    // --- SLIDE 3: DETAILED INSIGHTS ---
    if (parsedData.reportData?.detailed_insights) {
        const slide3 = pptx.addSlide();
        slide3.addText("DỮ LIỆU PHÂN TÍCH CHI TIẾT", {
            x: 0.5, y: 0.5, w: '80%', fontSize: 32, bold: true, color: '2E74B5', fontFace: 'Cambria'
        });
        slide3.addShape(pptx.shapes.LINE, { x: 0.5, y: 1.1, w: '90%', h: 0, line: { color: '2E74B5', width: 2 } });

        // Strengths
        slide3.addText("Điểm mạnh:", { x: 0.5, y: 1.5, fontSize: 20, bold: true, color: '548235' });
        slide3.addText(parsedData.reportData.detailed_insights.strengths, { x: 0.5, y: 2.0, w: '40%', h: 2.5, fontSize: 14, valign: 'top' });

        // Weaknesses
        slide3.addText("Hạn chế:", { x: 5.0, y: 1.5, fontSize: 20, bold: true, color: 'C00000' });
        slide3.addText(parsedData.reportData.detailed_insights.weaknesses, { x: 5.0, y: 2.0, w: '40%', h: 2.5, fontSize: 14, valign: 'top' });

        // Advice
        slide3.addText("Lời khuyên:", { x: 0.5, y: 5.0, fontSize: 20, bold: true, color: '2E74B5' });
        slide3.addText(parsedData.reportData.detailed_insights.pedagogical_advice, { x: 0.5, y: 5.5, w: '90%', h: 1.5, fontSize: 14, italic: true });
    }

    // --- SLIDE 4+: ERROR TABLES ---
    // Split specific errors into multiple slides if needed (e.g., 5 rows per slide)
    const rows = parsedData.tableRows;
    const rowsPerSlide = 6;

    for (let i = 0; i < rows.length; i += rowsPerSlide) {
        const slide = pptx.addSlide();
        slide.addText(`DANH SÁCH LỖI (Phần ${Math.floor(i / rowsPerSlide) + 1})`, {
            x: 0.5, y: 0.5, w: '80%', fontSize: 24, bold: true, color: '2E74B5'
        });

        // Explicitly cast to any[] to avoid strict type inference blocking 'fill' property later
        const slideRows: any[] = rows.slice(i, i + rowsPerSlide).map(row => [
            { text: row[0], options: { align: 'center' } }, // STT
            { text: row[1], options: { color: 'C00000', bold: true } }, // Tu sai
            { text: row[5], options: { color: '548235', bold: true } }, // Dang dung
            { text: row[7] || row[6], options: { italic: true } } // Giai thich
        ]);

        // Add Header Row
        slideRows.unshift([
            { text: "STT", options: { bold: true, fill: 'D9E2F3' } },
            { text: "Từ sai", options: { bold: true, fill: 'D9E2F3' } },
            { text: "Dạng đúng", options: { bold: true, fill: 'D9E2F3' } },
            { text: "Giải thích", options: { bold: true, fill: 'D9E2F3' } }
        ]);

        slide.addTable(slideRows, {
            x: 0.5, y: 1.2, w: '90%',
            colW: [0.5, 2.0, 2.0, 4.5],
            fontSize: 12,
            border: { pt: 1, color: "CCCCCC" }
        });
    }

    // --- LAST SLIDE ---
    const lastSlide = pptx.addSlide();
    lastSlide.background = { color: 'F1F5F9' };
    lastSlide.addText("XIN CẢM ƠN!", {
        x: 0, y: 3.0, w: '100%', align: 'center',
        fontSize: 40, bold: true, color: '2E74B5'
    });
    lastSlide.addText("Hệ thống VisionScript AI", {
        x: 0, y: 4.0, w: '100%', align: 'center',
        fontSize: 20, color: '888888'
    });

    // Save via browser download
    pptx.writeFile({ fileName: `VisionScript_Slide_${fileData.name.replace(/\.[^/.]+$/, "") || 'Predesigned'}.pptx` });
};
