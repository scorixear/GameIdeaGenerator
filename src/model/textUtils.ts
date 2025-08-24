function replaceTextBetweenTags(text: string, replacement: string, startTag: string, endTag: string) {
    const startIndex = text.indexOf(startTag);
    const endIndex = startIndex + text.substring(startIndex + 1).indexOf(endTag);
    return text.substring(0, startIndex) + replacement + text.substring(endIndex + 2);
}

function getTextBetweenTags(text: string, startTag: string, endTag: string) {
    return text.split(startTag)[1].split(endTag)[0];
}

function pickRandomFromList(list: string[]) {
    const randomIndex = Math.floor(Math.random() * list.length);
    return list[randomIndex];
}

function randomChance(probability: number) {
    return Math.random() < probability;
}

function resolveOptions(text: string) {
    if(text.includes('['))
    {
        let options = getTextBetweenTags(text, '[', ']');
        let option = pickRandomFromList(options.split(','));
        text = replaceTextBetweenTags(text, option, '[', ']');
        return resolveOptions(text);
    }
    return text;
}

function indefiniteArticle(word: string) {
    word = word.trim();

    if(word.startsWith('one') || word.startsWith('uni'))
    {
        return 'a';
    }

    let vowels = 'aeiou';
    if(vowels.includes(word[0].toLowerCase()))
    {
        return 'an';
    }

    return 'a';
}

function pluralize(word: string)
{
    switch(word) {
        case 'goose':
            return 'geese';
        case 'human':
            return 'humans';
        case 'thief':
            return 'thieves';
        case 'fish':
            return 'fish';
        default:
            if(word.substring(-2) == 'ey') {
                return word + 's';
            }
            if(word.substring(-1) == 'y') {
                return word.substring(0, word.length - 1) + 'ies';
            }
            if(word.substring(-1) == 'h') {
                return word + 'es';
            }
            if(word.substring(-3) == 'man') {
                return word.substring(0, word.length - 3) + 'men';
            }
            if(word.substring(-5) == 'child') {
                return word + 'ren';
            }

            return word + 's';
    }
}

export default {
    replaceTextBetweenTags,
    getTextBetweenTags,
    pickRandomFromList,
    randomChance,
    resolveOptions,
    indefiniteArticle,
    pluralize
};