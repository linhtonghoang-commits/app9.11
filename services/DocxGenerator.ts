
import {
    Document,
    Packer,
    Paragraph,
    TextRun,
    Table,
    TableRow,
    TableCell,
    WidthType,
    VerticalAlign,
    AlignmentType,
    BorderStyle,
    Header,
    Footer,
    PageNumber,
    HeadingLevel,
    TableOfContents,
    PageBreak,
    ShadingType
} from 'docx';
import { FileData, ParsedData } from '../types';
import { EDUCATION_CONFIG } from '../config';

export const generateReport = async (fileData: FileData, parsedData: ParsedData): Promise<Blob> => {
    const { tableRows, reportData } = parsedData;

    // --- STYLES ---
    const styles = {
        paragraphStyles: [
            {
                id: "Normal",
                name: "Normal",
                run: {
                    font: "Times New Roman",
                    size: 24, // 12pt
                },
                paragraph: {
                    spacing: { line: 276, before: 0, after: 0 }, // 1.15 line spacing
                },
            },
            {
                id: "Title",
                name: "Title",
                basedOn: "Normal",
                next: "Normal",
                run: {
                    font: "Cambria",
                    size: 56, // 28pt
                    bold: true,
                    color: "2E74B5",
                },
                paragraph: {
                    alignment: AlignmentType.CENTER,
                    spacing: { before: 240, after: 120 },
                },
            },
            {
                id: "Heading1",
                name: "Heading 1",
                basedOn: "Normal",
                next: "Normal",
                run: {
                    font: "Cambria",
                    size: 32, // 16pt
                    bold: true,
                    color: "2E74B5",
                },
                paragraph: {
                    spacing: { before: 240, after: 120 },
                    outlineLevel: 0,
                },
            },
            {
                id: "Heading2",
                name: "Heading 2",
                basedOn: "Normal",
                next: "Normal",
                run: {
                    font: "Cambria",
                    size: 26, // 13pt
                    bold: true,
                    color: "1F4D78",
                },
                paragraph: {
                    spacing: { before: 240, after: 120 },
                    outlineLevel: 1,
                },
            },
            {
                id: "TableHeader",
                name: "Table Header",
                basedOn: "Normal",
                run: {
                    font: "Times New Roman",
                    size: 22, // 11pt
                    bold: true,
                    color: "000000",
                },
                paragraph: {
                    alignment: AlignmentType.CENTER,
                    spacing: { before: 60, after: 60 },
                },
            },
            {
                id: "TableCell",
                name: "Table Cell",
                basedOn: "Normal",
                run: {
                    font: "Times New Roman",
                    size: 22, // 11pt
                },
                paragraph: {
                    spacing: { before: 60, after: 60 },
                },
            },
        ],
    };

    // --- HEADER & FOOTER ---
    const header = new Header({
        children: [
            new Paragraph({
                children: [
                    new TextRun({ text: "VisionScript AI - Hệ thống Hiệu đính Giáo dục", size: 16, color: "888888", italics: true }),
                ],
                alignment: AlignmentType.RIGHT,
            }),
        ],
    });

    const footer = new Footer({
        children: [
            new Paragraph({
                children: [
                    new TextRun({ text: "Trang ", size: 20 }),
                    new TextRun({
                        children: [PageNumber.CURRENT],
                        size: 20,
                    }),
                    new TextRun({ text: " / ", size: 20 }),
                    new TextRun({
                        children: [PageNumber.TOTAL_PAGES],
                        size: 20,
                    }),
                ],
                alignment: AlignmentType.CENTER,
            }),
        ],
    });

    // --- COVER PAGE ---
    const coverPage = [
        new Paragraph({
            children: [
                new TextRun({ text: "BÁO CÁO HIỆU ĐÍNH", size: 64, bold: true, color: "2E74B5" }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { before: 3000, after: 400 },
        }),
        new Paragraph({
            children: [
                new TextRun({ text: "CHUYÊN SÂU & CHI TIẾT", size: 36, bold: true, color: "1F4D78" }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 2000 },
        }),

        // Document Info
        new Paragraph({
            children: [
                new TextRun({ text: "Tài liệu phân tích:", size: 24, bold: true }),
                new TextRun({ text: `\t${fileData.name}`, size: 24 }),
            ],
            tabStops: [{ type: "left", position: 3000 }],
            spacing: { after: 200 },
            indent: { left: 1440 }, // 1 inch indent
        }),
        new Paragraph({
            children: [
                new TextRun({ text: "Thực hiện bởi:", size: 24, bold: true }),
                new TextRun({ text: `\t${EDUCATION_CONFIG.ROLES.DEFAULT}`, size: 24 }),
            ],
            tabStops: [{ type: "left", position: 3000 }],
            spacing: { after: 200 },
            indent: { left: 1440 },
        }),
        new Paragraph({
            children: [
                new TextRun({ text: "Năm học:", size: 24, bold: true }),
                new TextRun({ text: `\t${EDUCATION_CONFIG.CURRENT_YEAR}`, size: 24 }),
            ],
            tabStops: [{ type: "left", position: 3000 }],
            spacing: { after: 200 },
            indent: { left: 1440 },
        }),
        new Paragraph({
            children: [
                new TextRun({ text: "Ngày xuất báo cáo:", size: 24, bold: true }),
                new TextRun({ text: `\t${new Date().toLocaleDateString('vi-VN')}`, size: 24 }),
            ],
            tabStops: [{ type: "left", position: 3000 }],
            spacing: { after: 2000 },
            indent: { left: 1440 },
        }),

        new Paragraph({
            children: [
                new TextRun({ text: "TRƯỜNG TH&THCS BÃI THƠM", size: 28, bold: true, color: "1F4D78" }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { before: 1000 },
        }),
        new Paragraph({
            children: [new PageBreak()],
        }),
    ];

    // --- TOC ---
    const tocPage = [
        new Paragraph({
            text: "Mục Lục",
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
        }),
        new TableOfContents("Click để đi đến trang", {
            hyperlink: true,
            headingStyleRange: "1-2",
        }),
        new Paragraph({
            children: [new PageBreak()],
        }),
    ];

    // --- SUMMARY SECTION ---
    const summarySection = [
        new Paragraph({
            text: "1. Tổng Quan & Đánh Giá",
            heading: HeadingLevel.HEADING_1,
        }),
        new Paragraph({
            children: [new TextRun({ text: `Xếp loại: ${reportData?.rating || "N/A"}`, bold: true })],
            spacing: { after: 200 },
            bullet: { level: 0 },
        }),
        new Paragraph({
            children: [new TextRun({ text: `Tổng số lỗi phát hiện: ${tableRows.length}`, bold: true })],
            spacing: { after: 200 },
            bullet: { level: 0 },
        }),
        new Paragraph({
            children: [new TextRun({ text: `Nhận xét chung: ${reportData?.comment || "N/A"}`, italics: true })],
            spacing: { after: 400 },
        }),

        // Strengths
        new Paragraph({
            text: "1.1. Ưu điểm",
            heading: HeadingLevel.HEADING_2,
        }),
        // Split multiline text into paragraphs logic would be here, but for now simple text
        new Paragraph({
            text: reportData?.detailed_insights?.strengths || "Không có dữ liệu.",
            spacing: { after: 200 },
        }),

        // Weaknesses
        new Paragraph({
            text: "1.2. Hạn chế",
            heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
            text: reportData?.detailed_insights?.weaknesses || "Không có dữ liệu.",
            spacing: { after: 200 },
        }),

        // Advice
        new Paragraph({
            text: "1.3. Lời khuyên chuyên môn",
            heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
            text: reportData?.detailed_insights?.pedagogical_advice || "Không có dữ liệu.",
            spacing: { after: 400 },
        }),
    ];

    // --- ERROR TABLE ---
    const tableHeaderRow = new TableRow({
        tableHeader: true,
        children: [
            "STT", "Từ sai", "Vị trí", "Đoạn văn", "Dạng đúng", "Giải thích"
        ].map(text => new TableCell({
            children: [new Paragraph({ text, style: "TableHeader" })],
            shading: { fill: "D9E2F3", type: ShadingType.CLEAR },
            verticalAlign: VerticalAlign.CENTER,
        })),
    });

    const processedTableRows = tableRows.map((row) => {
        return new TableRow({
            children: [
                new TableCell({ children: [new Paragraph({ text: row[0] || "", style: "TableCell", alignment: AlignmentType.CENTER })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: row[1] || "", color: "C00000", bold: true })], style: "TableCell", alignment: AlignmentType.CENTER })] }),
                new TableCell({ children: [new Paragraph({ text: row[2] || "", style: "TableCell", alignment: AlignmentType.CENTER })] }),
                new TableCell({ children: [new Paragraph({ text: row[3] || "", style: "TableCell" })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: row[5] || "", color: "548235", bold: true })], style: "TableCell", alignment: AlignmentType.CENTER })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: row[7] || row[6] || "", italics: true })], style: "TableCell" })] }),
            ],
        });
    });

    const errorTable = new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [tableHeaderRow, ...processedTableRows],
        borders: {
            top: { style: BorderStyle.SINGLE, size: 1, color: "auto" },
            bottom: { style: BorderStyle.SINGLE, size: 1, color: "auto" },
            left: { style: BorderStyle.SINGLE, size: 1, color: "auto" },
            right: { style: BorderStyle.SINGLE, size: 1, color: "auto" },
            insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: "auto" },
            insideVertical: { style: BorderStyle.SINGLE, size: 1, color: "auto" },
        },
    });

    const detailedSection = [
        new Paragraph({ children: [new PageBreak()] }), // Break before table
        new Paragraph({
            text: "2. Bảng Hiệu Đính Chi Tiết",
            heading: HeadingLevel.HEADING_1,
            spacing: { after: 200 },
        }),
        errorTable,
    ];

    // --- DOCUMENT ASSEMBLY ---
    const doc = new Document({
        styles: styles,
        sections: [{
            properties: {
                page: {
                    margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
                }
            },
            headers: { default: header },
            footers: { default: footer },
            children: [
                ...coverPage,
                ...tocPage,
                ...summarySection,
                ...detailedSection
            ],
        }],
    });

    return Packer.toBlob(doc);
};
