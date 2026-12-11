/*!
 * whatsthetime <https://github.com/EnesAgo/whatsthetime>
 *
 * Copyright (c) 2026 Enes Ago.
 * Released under the MIT License.
 */

'use strict';

var whatsTheTime = require('./');
var pkg = require('./package.json');

module.exports = function cli(argv) {
    // Normalize the question: lower case, no "?"
    var question = argv.join(' ')
        .toLowerCase()
        .replace(/\?/g, '')
        .trim();

    var flags = question.split(/\s+/);

    if (flags.includes('--help') || flags.includes('-h')) {
        console.log('Usage:');
        console.log('  whats the time     prints the local time, like 11:31');
        console.log('  whatsthetime       same thing');
        console.log('  --version, -v      show the version');
        process.exit(0);
    }

    if (flags.includes('--version') || flags.includes('-v')) {
        console.log(pkg.version);
        process.exit(0);
    }

    if (['', 'the time', 'time'].includes(question)) {
        console.log(whatsTheTime());
        process.exit(0);
    }

    console.error('I only know the time :) try: whats the time');
    process.exit(1);
};