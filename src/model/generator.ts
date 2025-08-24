
import data from '../assets/data.json';
import utils from './textUtils';

let gameData: typeof data | null = null;
let recentlyUsed: string[] = [];
let characterIsGroup = false;
let characterPostDescription = '';

function loadGameData() {
    if (!gameData) {
        gameData = data;
    }
}
function generate() {
    if (!gameData) throw new Error('Game data not loaded');
    reset();
    let template = pickRandom('templates');
    let result = fillInTemplate(template);
    return formatOutput(result);
}

function reset() {
    recentlyUsed = [];
    characterIsGroup = false;
    characterPostDescription = '';
}

function pickRandom(categoryName: keyof typeof data): string {
    if (!gameData) throw new Error('Game data not loaded');
    const category = (gameData as any)[categoryName];
    let randomIndex = Math.floor(Math.random() * category.length);
    let result = '';
    const maxIterations = 5;
    for(let i = 0; i < maxIterations; i++) {
        result = utils.resolveOptions(category[randomIndex])
        if(recentlyUsed.includes(result))
        {
            randomIndex = (randomIndex + 1) % category.length;
        }
        else{
            recentlyUsed.push(result);
            break;
        }
    }
    return result;
}

function pickRandomOrNone(categoryName: keyof typeof data, probabilityExists: number) {
    if(utils.randomChance(probabilityExists)) {
        return pickRandom(categoryName);
    }
    return '';
}

function fillInTemplate(template: string): string {
    if(template.includes('@')) {
        const command = utils.getTextBetweenTags(template, '@', '@');
        let replacement = 'NO REPLACEMENT FOUND';
        let generator = command.split(':')[0];
        let parameters: string[] = [];
        if(command.includes(':'))
        {
            parameters = command.split(':')[1].split(',');
        }

        switch(generator) {
            case 'character':
                replacement = generateCharacter(parameters);
                break;
            case 'character_description':
                replacement = pickRandom('character_description');
                break;
            case 'goal':
                replacement = generateGoal();
                break;
            case 'genre':
                replacement = generateGenre(parameters);
                break;
            case 'wildcard':
                replacement = generateWildcard(parameters);
                break;
            case 'mood':
                replacement = generateMood();
                break;
            case 'setting':
                replacement = generateSetting();
                break;
            case 'setting_description':
                replacement = pickRandomOrNone('setting_description', 0.7);
                break;
            case 'theme':
                replacement = generateTheme();
                break;
        }

        template = utils.replaceTextBetweenTags(template, replacement, '@', '@');
        return fillInTemplate(template);
    }

    if(template.includes('<')) {
        const firstWord = template.substring(template.indexOf('>') + 2);
        const replacement = utils.indefiniteArticle(firstWord);
        template = utils.replaceTextBetweenTags(template, replacement, '<', '>');
        return fillInTemplate(template);
    }

    if(template.includes('('))
    {
        const optionList = utils.getTextBetweenTags(template, '(', ')').split(',');
        const index = characterIsGroup ? 1 : 0;
        const option = optionList[index].trim();

        template = utils.replaceTextBetweenTags(template, option, '(', ')');
        return fillInTemplate(template);
    }

    return template;
}

function generateCharacter(parameters: string[]) {
    const allowPostDesc = !parameters.includes('nopost');
    const isPlayer = !parameters.includes('npc');

    const chanceOfGroup = 0.2;
    const makeGroup = utils.randomChance(chanceOfGroup);
    const preDesc = pickRandomOrNone('character_description', 0.6);

    const postDescChance = allowPostDesc?(preDesc?0.25:0.8):0;
    characterPostDescription = pickRandomOrNone('character_description_post', postDescChance);

    if(isPlayer) {
        characterIsGroup = makeGroup;
    }
    
    if(makeGroup) {
        characterPostDescription = characterPostDescription;
        return '<a> ' + pickRandom('group_name') + ' of ' + preDesc + ' ' + utils.pluralize(pickRandom('character')) + ' ' + characterPostDescription + ' ';
    }

    const character = pickRandom('character');
    return '<a> ' + preDesc + ' ' + character + ' ' + characterPostDescription;
}

function generateGoal() {
    let prefix = pickRandom('goal_prefix');

    if(characterPostDescription.includes('who') || characterPostDescription.includes('that'))
    {
        prefix = prefix.replace('who', 'and');
    }

    return prefix + ' ' + pickRandom('goal');
}

function generateGenre(parameters: string[]) {
    const useModifiers = !parameters.includes('nomods');
    if(useModifiers) {
        const perspective = pickRandomOrNone('perspective', 0.2);
        const genreDetail = pickRandomOrNone('genre_modifier', 0.25);
        const genre = pickRandomOrNone('genre', (perspective)?0.25:0.85);
        return perspective + ' ' + genreDetail + ' ' + genre;
    }

    return pickRandom('genre');
}

function generateWildcard(parameters: string[]) {
    const alwaysInclude = parameters.includes('always');

    let wildcard = pickRandomOrNone('wildcard', alwaysInclude?1:0.4);
    if(wildcard != '') {
        wildcard = wildcard.trim() + ',';
    }
    return wildcard;
}

function generateTheme() {
    return pickRandom('theme');
}

function generateSetting() {
    return pickRandom('setting');
}

function generateMood() {
    return pickRandomOrNone('mood', 0.3);
}



function formatOutput(result: string) {
    result = result.trim();
    result = result.replace(/ +(?= )/g, '');
    result = result.replace(' -', '-');
    result = result.replace('- ', '-');
    result = result[0].toUpperCase() + result .substring(1, result.length);
    if(result.substring(-1) == ',')
    {
        result = result.substring(0, result.length - 1).trim();
    }
    result = result + '.';
    result = result.replace(' ,', ',');
    if(result.endsWith(',.'))
    {
        result = result.substring(0, result.length - 2).trim() + '.';
    }
    return result;
}

export default {
    loadGameData,
    generate
}