
import { useState, useCallback } from 'react';
import { analyzeContent } from '../geminiService';
import { AppStatus, FileData, ParsedData, PresetId } from '../types';

export const useGemini = () => {
    const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
    const [error, setError] = useState<string | null>(null);
    const [rawOutput, setRawOutput] = useState('');

    const processFile = useCallback(async (
        fileData: FileData,
        prompt: string,
        activePreset: PresetId,
        userKey?: string
    ) => {
        setStatus(AppStatus.LOADING);
        setRawOutput('');
        setError(null);

        try {
            const result = await analyzeContent(
                fileData.base64,
                fileData.mimeType,
                prompt,
                (chunk) => setRawOutput(chunk),
                activePreset,
                userKey
            );
            setStatus(AppStatus.SUCCESS);
            return result;
        } catch (err: any) {
            const errorMessage = err.message || "Lỗi xử lý.";
            setError(errorMessage);
            setStatus(AppStatus.ERROR);
            throw err;
        }
    }, []);

    const resetState = useCallback(() => {
        setStatus(AppStatus.IDLE);
        setRawOutput('');
        setError(null);
    }, []);

    return {
        status,
        error,
        rawOutput,
        processFile,
        resetState,
        setRawOutput // Exposed for history loading
    };
};
