function isAnagram(str1, str2) {
    str1 = str1.replace(/\s+/g, '').toLowerCase();
    str2 = str2.replace(/\s+/g, '').toLowerCase();


    return str1.split('').sort().join('') === str2.split('').sort().join('');
}

const word1 = 'nepal';
const word2 = 'leapn';

console.log(`The words ${word1} and ${word2} are anagrams:`, isAnagram(word1, word2));
