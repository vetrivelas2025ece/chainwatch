
import { useState } from "react";
import {
    Bot,
    Send,
    Loader2,
    Sparkles,
    ShieldCheck
} from "lucide-react";

const AIInvestigation = () => {
    const [prompt, setPrompt] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleInvestigate = async (e) => {
        e.preventDefault();

        const trimmedPrompt = prompt.trim();

        if (!trimmedPrompt || loading) return;

        setLoading(true);
        setError("");
        setAnswer("");

        try {
            const response = await fetch(
    "http://localhost:5000/api/ai/investigate",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
            prompt: trimmedPrompt,
        }),
    }
);

            // Safely parse backend response
            const data = await response.json().catch(() => null);

            if (!response.ok || !data?.success) {
                throw new Error(
                    data?.message ||
                    `Investigation failed (${response.status})`
                );
            }

            // Validate Gemini response
            if (
                typeof data.answer !== "string" ||
                !data.answer.trim()
            ) {
                throw new Error(
                    "Gemini returned an empty investigation report."
                );
            }

            setAnswer(data.answer);

        } catch (err) {
            console.error("AI Investigation Error:", err);

            setError(
                err.message ||
                "Unable to connect to ChainWatch AI."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 md:p-8 space-y-6">

            {/* Page Header */}
            <div>
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-100 rounded-xl">
                        <Bot size={26} className="text-blue-600" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            AI Investigation
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Investigate blockchain activity using Gemini AI.
                        </p>
                    </div>
                </div>
            </div>

            {/* AI Status */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                <ShieldCheck className="text-green-600" size={22} />

                <div>
                    <p className="font-semibold text-green-800">
                        ChainWatch AI is ready
                    </p>

                    <p className="text-sm text-green-700">
                        Powered by Gemini and Ethereum Sepolia.
                    </p>
                </div>
            </div>

            {/* Investigation Input */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

                <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="text-blue-600" size={21} />

                    <h2 className="text-lg font-semibold text-gray-800">
                        Start an Investigation
                    </h2>
                </div>

                <form onSubmit={handleInvestigate}>
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Example: Check the Sepolia ETH balance of 0x..."
                        rows={4}
                        disabled={loading}
                        className="w-full border border-gray-300 rounded-lg p-4 text-gray-800 outline-none focus:ring-2 focus:ring-blue-500 resize-y disabled:bg-gray-100 disabled:cursor-not-allowed"
                    />

                    <div className="flex justify-between items-center mt-4 gap-3">
                        <p className="text-xs text-gray-500">
                            Ask ChainWatch AI about wallet activity.
                        </p>

                        <button
                            type="submit"
                            disabled={loading || !prompt.trim()}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-5 py-2.5 rounded-lg font-medium transition"
                        >
                            {loading ? (
                                <>
                                    <Loader2
                                        size={18}
                                        className="animate-spin"
                                    />
                                    Investigating...
                                </>
                            ) : (
                                <>
                                    <Send size={17} />
                                    Investigate
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700">
                    <strong>Investigation Error:</strong> {error}
                </div>
            )}

            {/* AI Response */}
            {answer && (
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

                    <div className="flex items-center gap-2 mb-4">
                        <Bot className="text-blue-600" size={23} />

                        <h2 className="text-lg font-semibold text-gray-800">
                            ChainWatch AI Report
                        </h2>
                    </div>

                    <div className="bg-blue-50 rounded-lg p-5 text-gray-800 whitespace-pre-wrap leading-7">
                        {answer}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIInvestigation;
