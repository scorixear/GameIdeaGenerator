// src/api/imageGenerator.ts

export async function generateImage(prompt: string, apiKey: string, model: string, size: string): Promise<string> {
    const prePrompt = "An in-game scene of the following game: ";
    prompt = prePrompt + prompt;

    const response = await fetch('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            model,
            prompt,
            n: 1,
            size,
            response_format: 'url'
        })
    });

    if (!response.ok) {
        let errorMsg = 'Image generation failed.';
        try {
            const errJson = await response.json();
            errorMsg = errJson?.error?.message || 'Image generation failed.';
        } catch {
            errorMsg = 'Image generation failed.';
        }

        throw new Error(errorMsg);
    }

    const data = await response.json();
    // DALL-E returns an array of images
    return data.data[0].url;
}
