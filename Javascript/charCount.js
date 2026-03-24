function charCount(s){
	let chars = s.replace(/[^a-zA-Z0-9]/g,'')
		.toUpperCase()
		.split('')
		.sort();
	let counts = {};
	chars.forEach((c) => counts[c] = (counts[c] || 0) + 1);
	return counts;
}

console.log(charCount('Hello there. My name is Aaron'));