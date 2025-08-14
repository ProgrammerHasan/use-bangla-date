# use-bangla-date

Get the current Bangla (Bengali) date easily in Qwik, React, or Vue.

## Install
```bash
npm install use-bangla-date
```

### Usage in Qwik
```
import { component$ } from "@builder.io/qwik";
import getBanglaDate from "use-bangla-date";

export default component$(() => {
  return <p>আজকের বাংলা তারিখ: {getBanglaDate()}</p>;
});

```