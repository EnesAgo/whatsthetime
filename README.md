# whatsthetime

Get the local clock time as `HH:MM`, like `11:31`.

## Use it in the terminal

```bash
npm install -g whatsthetime

whats the time
# 11:31
```

`whatsthetime` works as a command too. Run `whats --help` for options.

## Use it in code

```bash
npm install whatsthetime
```

```js
const whatsTheTime = require('whatsthetime');

whatsTheTime();                                   // '11:31'  (right now, local time)
whatsTheTime(new Date(2026, 11, 11, 9, 5));       // '09:05'
whatsTheTime(new Date(2026, 11, 11, 0, 0));       // '00:00'
whatsTheTime('11:31');                            // throws TypeError: expected a valid Date
```

- 24-hour clock, always two digits for hours and minutes.
- Uses the local time zone of the machine it runs on.
- Pass a `Date` to format any time, or nothing for the current time.

## License

MIT © Enes Ago