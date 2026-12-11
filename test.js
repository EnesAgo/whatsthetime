/*!
 * whatsthetime <https://github.com/EnesAgo/whatsthetime>
 *
 * Copyright (c) 2026 Enes Ago.
 * Released under the MIT License.
 */

'use strict';

var assert = require('assert');
var whatsTheTime = require('./');

// new Date(year, monthIndex, day, hours, minutes) is in LOCAL time,
// so these tests pass in every time zone.
function at(hours, minutes) {
    return new Date(2026, 11, 11, hours, minutes);
}

describe('whatsTheTime', function() {
    it('should return the local time as HH:MM:', function() {
        assert.strictEqual(whatsTheTime(at(11, 31)), '11:31');
        assert.strictEqual(whatsTheTime(at(23, 59)), '23:59');
        assert.strictEqual(whatsTheTime(at(14, 45)), '14:45');
    });

    it('should pad single digits with a zero:', function() {
        assert.strictEqual(whatsTheTime(at(9, 5)), '09:05');
        assert.strictEqual(whatsTheTime(at(0, 0)), '00:00');
        assert.strictEqual(whatsTheTime(at(7, 30)), '07:30');
        assert.strictEqual(whatsTheTime(at(12, 0)), '12:00');
    });

    it('should ignore seconds and milliseconds:', function() {
        assert.strictEqual(whatsTheTime(new Date(2026, 11, 11, 11, 31, 59, 999)), '11:31');
    });

    it('should use the current time when called with no argument:', function() {
        var before = whatsTheTime(new Date());
        var result = whatsTheTime();
        var after = whatsTheTime(new Date());
        assert.match(result, /^([01]\d|2[0-3]):[0-5]\d$/);
        // the minute might tick over while the test runs
        assert(result === before || result === after);
    });

    it('should throw an error on bad args:', function() {
        assert.throws(function() {
            whatsTheTime(new Date('not a date'));
        }, /expected a valid Date$/);

        assert.throws(function() {
            whatsTheTime('11:31');
        }, /expected a valid Date$/);

        assert.throws(function() {
            whatsTheTime(1765450260000);
        }, /expected a valid Date$/);

        assert.throws(function() {
            whatsTheTime(null);
        }, /expected a valid Date$/);

        assert.throws(function() {
            whatsTheTime({});
        }, /expected a valid Date$/);
    });
});

describe('cli', function() {
    var execFileSync = require('child_process').execFileSync;
    var path = require('path');
    var TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

    function run(bin, args) {
        var file = path.join(__dirname, 'bin', bin + '.js');
        return execFileSync(process.execPath, [file].concat(args), { encoding: 'utf8' }).trim();
    }

    function fails(bin, args) {
        var file = path.join(__dirname, 'bin', bin + '.js');
        assert.throws(function() {
            execFileSync(process.execPath, [file].concat(args), { stdio: 'pipe' });
        });
    }

    describe('whats (English)', function() {
        it('should print the time for "whats the time":', function() {
            assert.match(run('whats', ['the', 'time']), TIME);
        });

        it('should print the time with no arguments:', function() {
            assert.match(run('whats', []), TIME);
        });

        it('should ignore upper case and a question mark:', function() {
            assert.match(run('whats', ['The', 'Time?']), TIME);
        });

        it('should print the version:', function() {
            assert.strictEqual(run('whats', ['--version']), require('./package.json').version);
        });

        it('should exit with an error for other questions:', function() {
            fails('whats', ['the', 'weather']);
        });
    });
});