/*!
 * whatsthetime <https://github.com/EnesAgo/whatsthetime>
 *
 * Copyright (c) 2026 Enes Ago.
 * Released under the MIT License.
 */

'use strict';

function pad(n) {
    return n < 10 ? '0' + n : String(n);
}

function whatsTheTime(date) {
    if (date === undefined) {
        date = new Date();
    }
    if (!(date instanceof Date) || isNaN(date.getTime())) {
        throw new TypeError('expected a valid Date');
    }
    return pad(date.getHours()) + ':' + pad(date.getMinutes());
}

module.exports = whatsTheTime;