const generateResponse = async (prompt, systemInstruction = "You are a helpful, smart Discord assistant.") => {
    try {
        const ollamaHost = process.env.OLLAMA_HOST || "http://127.0.0.1:11434";
        const model = process.env.OLLAMA_MODEL || "llama3";
        
        const response = await fetch(`${ollamaHost}/api/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: model,
                messages: [
                    { role: "system", content: systemInstruction },
                    { role: "user", content: prompt }
                ],
                stream: false
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`Ollama Error Status ${response.status}: ${errorText}`);
            throw new Error(`Ollama HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        return data.message.content;
    } catch (error) {
        console.error("Ollama Error:", error);
        return "❌ I'm having trouble connecting to my local AI brain (Ollama) right now. Make sure Ollama is running and you have run `ollama pull llama3`!";
    }
};

const getSongRecommendation = async (mood, userName) => {
    const prompt = `User ${userName} is feeling: ${mood}. Recommend ONE song that fits this mood perfectly. Only reply with the song title and artist name, nothing else.`;
    const system = "You are an expert AI music DJ. You recommend songs based on moods.";
    return await generateResponse(prompt, system);
};

const analyzeVibe = async (messages) => {
    const prompt = `Analyze the vibe of these chat messages:\n${messages.join("\n")}\nWhat's the overall mood or topic? Recommend ONE song to match it. Format: "Song Title by Artist"`;
    const system = "You analyze chat history and act as a vibe-matching AI DJ. Keep it under 2 sentences before the song title.";
    return await generateResponse(prompt, system);
};

const optimizeSearch = async (query) => {
    if (query.startsWith('http')) return query; // Don't optimize URLs
    
    const prompt = `The user wants to play a song but might have typos: "${query}". 
    Correct any spelling errors and provide the MOST LIKELY official song title and artist. 
    Only reply with the corrected "Song Title by Artist" and nothing else. If it's already correct, just return it.`;
    
    const system = "You are a music search optimizer. You fix song typos and formatting for better search results.";
    const optimized = await generateResponse(prompt, system);
    
    // Fallback if AI gives a verbose response or fails
    if (!optimized || optimized.includes('❌') || optimized.length > 100) return query;
    return optimized;
};

module.exports = { generateResponse, getSongRecommendation, analyzeVibe, optimizeSearch };
