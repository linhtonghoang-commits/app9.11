
import React from 'react';
import {
    FileType,
    GraduationCap,
    Sparkles,
    FileText
} from 'lucide-react';
import { Preset } from './types';

export const PRESETS: Preset[] = [
    { id: 'ocr', label: 'Trích xuất', icon: <FileType className="w-5 h-5" />, prompt: "Extract text correctly." },
    { id: 'spellcheck', label: 'Soát lỗi', icon: <GraduationCap className="w-5 h-5" />, prompt: "Phân tích chính tả và ngữ pháp chuyên sâu với tư cách Nhà giáo nhân dân - Giáo sư 45 năm kinh nghiệm." },
    { id: 'rewrite', label: 'Viết hay', icon: <Sparkles className="w-5 h-5" />, prompt: "Rewrite professionally for academic submission." },
    { id: 'summary', label: 'Tóm tắt', icon: <FileText className="w-5 h-5" />, prompt: "Summarize academic content." },
];
