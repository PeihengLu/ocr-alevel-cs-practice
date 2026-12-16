/**
 * Appendix 5d drills, then the four writing tasks from the 1.3.4 slides.
 * Checks look for the tags, selectors and outputs a paper would mark.
 */
import {
  alerts,
  assignsInnerHtml,
  comparesToEmpty,
  elementBodies,
  elementTexts,
  hasAttrs,
  hasCall,
  hasFunction,
  requireDecl,
  requirePair,
  requireText,
  tagHas,
  writesDocument,
  type WebCheck,
  type WebLanguage
} from './match.ts'

export interface WebExercise {
  id: string
  title: string
  prompt: string
  language: WebLanguage
  starterCode: string
  checks: WebCheck[]
}

const NAVY = /^(navy|#000080)$/i
const GREEN = /^(green|#00ff00|#008000)$/i
const MENU_BG = /^#a2441b$/i

function check(name: string, fail: WebCheck['fail']): WebCheck {
  return { name, fail }
}

function formBodies(code: string): string[] {
  return elementBodies(code, 'form').map((item) => item.body)
}

function listItems(code: string, tag: 'ul' | 'ol'): string[] {
  return elementBodies(code, tag).flatMap((list) => elementTexts(list.body, 'li'))
}

function infoBoxBody(code: string): string | null {
  for (const item of elementBodies(code, 'div')) {
    if (hasAttrs(item.attrs, { class: 'infoBox' })) return item.body
  }
  return null
}

export const HTML_EXERCISES: WebExercise[] = [
  {
    id: 'web-html-shell',
    title: '1. Page shell',
    language: 'html',
    prompt: `A page has a root, a head, a title and a body.

Write the four elements. The title text, shown on the browser tab, is School Site.

\`html\`, \`head\`, \`title\` and \`body\` each need an opening tag and a closing tag. Tag names may be any case.`,
    starterCode: `<html>
  <head>
    <title></title>
  </head>
  <body>
  </body>
</html>
`,
    checks: [
      check('html opens and closes', (code) => requirePair(code, 'html')),
      check('head opens and closes', (code) => requirePair(code, 'head')),
      check('body opens and closes', (code) => requirePair(code, 'body')),
      check('title text is School Site', (code) => requireText(code, 'title', 'School Site'))
    ]
  },
  {
    id: 'web-html-headings',
    title: '2. Headings and a paragraph',
    language: 'html',
    prompt: `Headings run from \`h1\` (largest) to \`h3\`. A paragraph is \`p\`.

Write:
- an \`h1\` whose text is Welcome
- an \`h2\` whose text is Topics
- an \`h3\` whose text is Today
- a \`p\` whose text is This is a paragraph`,
    starterCode: `<h1></h1>
<h2></h2>
<h3></h3>
<p></p>
`,
    checks: [
      check('h1 text is Welcome', (code) => requireText(code, 'h1', 'Welcome')),
      check('h2 text is Topics', (code) => requireText(code, 'h2', 'Topics')),
      check('h3 text is Today', (code) => requireText(code, 'h3', 'Today')),
      check('paragraph text', (code) => requireText(code, 'p', 'This is a paragraph'))
    ]
  },
  {
    id: 'web-html-link',
    title: '3. A link',
    language: 'html',
    prompt: `A link is an \`a\` element. The address goes in \`href\`. The words between the tags are what the reader sees.

Write a link to \`rules.html\` whose visible text is Club rules.`,
    starterCode: `<a></a>
`,
    checks: [
      check('link opens and closes', (code) => requirePair(code, 'a')),
      check('href is rules.html', (code) =>
        tagHas(code, 'a', { href: 'rules.html' }) ? null : 'The link needs href="rules.html".'
      ),
      check('visible text is Club rules', (code) => requireText(code, 'a', 'Club rules'))
    ]
  },
  {
    id: 'web-html-image',
    title: '4. An image',
    language: 'html',
    prompt: `An image is an \`img\` element. It has no closing tag.

Set \`src\` to logo.png, \`alt\` to School logo, \`height\` to 80 and \`width\` to 80.`,
    starterCode: `<img>
`,
    checks: [
      check('image has src, alt, height and width', (code) =>
        tagHas(code, 'img', {
          src: 'logo.png',
          alt: 'School logo',
          height: '80',
          width: '80'
        })
          ? null
          : 'Set src="logo.png", alt="School logo", height="80" and width="80" on the img.'
      )
    ]
  },
  {
    id: 'web-html-lists',
    title: '5. Lists',
    language: 'html',
    prompt: `\`ul\` is an unordered list. \`ol\` is an ordered list. Each item is an \`li\`. A list needs its closing tag.

Write both:
- an unordered list of CPU and RAM
- an ordered list of Crawl, Index and Query`,
    starterCode: `<ul>
</ul>
<ol>
</ol>
`,
    checks: [
      check('unordered list opens and closes', (code) => requirePair(code, 'ul')),
      check('unordered items are CPU and RAM', (code) => {
        const items = listItems(code, 'ul')
        if (!items.includes('CPU') || !items.includes('RAM')) {
          return 'The unordered list needs an li for CPU and an li for RAM.'
        }
        return null
      }),
      check('ordered list opens and closes', (code) => requirePair(code, 'ol')),
      check('ordered items are Crawl, Index and Query', (code) => {
        const items = listItems(code, 'ol')
        if (!items.includes('Crawl') || !items.includes('Index') || !items.includes('Query')) {
          return 'The ordered list needs an li for Crawl, Index and Query.'
        }
        return null
      })
    ]
  },
  {
    id: 'web-html-form',
    title: '6. A form',
    language: 'html',
    prompt: `A \`form\` wraps the controls that will be submitted. \`input\` is a text box, a password box, or a submit button. The \`type\` says which.

Inside one form, write:
- a text box with type text, name age and id age
- a password box with type password and name secret
- a submit button with type submit and value Join`,
    starterCode: `<form>
</form>
`,
    checks: [
      check('form opens and closes', (code) => requirePair(code, 'form')),
      check('text box has type, name and id', (code) =>
        formBodies(code).some((body) =>
          tagHas(body, 'input', { type: 'text', name: 'age', id: 'age' })
        )
          ? null
          : 'Inside the form, add a text box with type="text", name="age" and id="age".'
      ),
      check('password box', (code) =>
        formBodies(code).some((body) =>
          tagHas(body, 'input', { type: 'password', name: 'secret' })
        )
          ? null
          : 'Inside the form, add an input with type="password" and name="secret".'
      ),
      check('submit button says Join', (code) =>
        formBodies(code).some((body) =>
          tagHas(body, 'input', { type: 'submit', value: 'Join' })
        )
          ? null
          : 'Inside the form, add an input with type="submit" and value="Join".'
      )
    ]
  },
  {
    id: 'web-html-class-id',
    title: '7. class and id',
    language: 'html',
    prompt: `\`class\` can sit on many elements. \`id\` names one element, which is why JavaScript can find it again.

Write a \`div\` with class infoBox and id menu. Inside it, put a paragraph with id message. The paragraph may be empty.`,
    starterCode: `<div>
</div>
`,
    checks: [
      check('div has class infoBox and id menu', (code) =>
        elementBodies(code, 'div').some((item) =>
          hasAttrs(item.attrs, { class: 'infoBox', id: 'menu' })
        )
          ? null
          : 'The div needs class="infoBox" and id="menu".'
      ),
      check('paragraph id is message', (code) => {
        const box = elementBodies(code, 'div').find((item) =>
          hasAttrs(item.attrs, { class: 'infoBox', id: 'menu' })
        )
        if (!box) return 'Put the paragraph inside the div.'
        return tagHas(box.body, 'p', { id: 'message' })
          ? null
          : 'Inside the div, add a paragraph with id="message".'
      })
    ]
  },
  {
    id: 'web-html-sheet-script',
    title: '8. Stylesheet and script',
    language: 'html',
    prompt: `\`link\` points at an external CSS file. \`script\` holds the JavaScript.

Write a link with rel stylesheet and href style.css, and a script element with both its opening tag and its closing tag. The script may be empty.`,
    starterCode: `<!-- link and script -->
`,
    checks: [
      check('stylesheet link', (code) =>
        tagHas(code, 'link', { rel: 'stylesheet', href: 'style.css' })
          ? null
          : 'Add <link rel="stylesheet" href="style.css">.'
      ),
      check('script opens and closes', (code) => requirePair(code, 'script'))
    ]
  }
]

export const CSS_EXERCISES: WebExercise[] = [
  {
    id: 'web-css-element',
    title: '1. An element rule',
    language: 'css',
    prompt: `An element selector matches every element of that kind. \`h1\` matches every heading at that level.

Write an \`h1\` rule that sets:
- color to navy (or #000080)
- font-family to Arial
- font-size to 24px

Spell color the CSS way. A missing semicolon is ignored.`,
    starterCode: `h1 {
}
`,
    checks: [
      check('h1 color is navy', (code) => requireDecl(code, 'h1', 'color', NAVY, 'navy or #000080')),
      check('h1 font-family names Arial', (code) =>
        requireDecl(code, 'h1', 'font-family', /arial/i, 'Arial')
      ),
      check('h1 font-size is 24px', (code) =>
        requireDecl(code, 'h1', 'font-size', /^24px$/i, '24px')
      )
    ]
  },
  {
    id: 'web-css-class',
    title: '2. A class rule',
    language: 'css',
    prompt: `A class selector starts with a dot. \`.infoBox\` matches every element with class infoBox.

Write a \`.infoBox\` rule whose background-color is green. #00FF00 or #008000 is also fine.`,
    starterCode: `.infoBox {
}
`,
    checks: [
      check('class rule sets the background', (code) =>
        requireDecl(code, '.infoBox', 'background-color', GREEN, 'green, #00FF00 or #008000')
      )
    ]
  },
  {
    id: 'web-css-id',
    title: '3. An id rule and a border',
    language: 'css',
    prompt: `An id selector starts with \`#\`. \`#menu\` matches the one element with id menu.

Write a \`#menu\` rule that sets:
- background-color to #A2441B
- border-color to navy
- border-style to solid
- border-width to 1px`,
    starterCode: `#menu {
}
`,
    checks: [
      check('id rule sets the background', (code) =>
        requireDecl(code, '#menu', 'background-color', MENU_BG, '#A2441B')
      ),
      check('border-color is navy', (code) =>
        requireDecl(code, '#menu', 'border-color', NAVY, 'navy or #000080')
      ),
      check('border-style is solid', (code) =>
        requireDecl(code, '#menu', 'border-style', /^solid$/i, 'solid')
      ),
      check('border-width is 1px', (code) =>
        requireDecl(code, '#menu', 'border-width', /^1px$/i, '1px')
      )
    ]
  },
  {
    id: 'web-css-size',
    title: '4. height and width',
    language: 'css',
    prompt: `\`height\` and \`width\` are on the appendix list, as properties as well as image attributes.

Write an \`img\` rule that sets height to 80px and width to 120px.`,
    starterCode: `img {
}
`,
    checks: [
      check('img height is 80px', (code) => requireDecl(code, 'img', 'height', /^80px$/i, '80px')),
      check('img width is 120px', (code) => requireDecl(code, 'img', 'width', /^120px$/i, '120px'))
    ]
  }
]

export const JAVASCRIPT_EXERCISES: WebExercise[] = [
  {
    id: 'web-js-inner',
    title: '1. innerHTML',
    language: 'javascript',
    prompt: `\`getElementById\` finds the one element with that id. Assigning to \`innerHTML\` replaces what is inside it.

Write the two lines that find the element whose id is example, and set its contents to Hello World.`,
    starterCode: `// find example, then set innerHTML to Hello World
`,
    checks: [
      check('getElementById looks up example', (code) =>
        hasCall(code, 'document.getElementById', 'example')
          ? null
          : 'Call document.getElementById("example").'
      ),
      check('innerHTML is Hello World', (code) =>
        assignsInnerHtml(code, 'Hello World')
          ? null
          : 'Assign "Hello World" to innerHTML.'
      )
    ]
  },
  {
    id: 'web-js-write',
    title: '2. document.write',
    language: 'javascript',
    prompt: `\`document.write\` writes straight into the document. It is the second of the three appendix outputs.

Write a call that writes Hello World.`,
    starterCode: `// document.write
`,
    checks: [
      check('document.write writes Hello World', (code) =>
        writesDocument(code, 'Hello World')
          ? null
          : 'Call document.write("Hello World").'
      )
    ]
  },
  {
    id: 'web-js-alert',
    title: '3. alert',
    language: 'javascript',
    prompt: `\`alert\` opens a message box. It is the third appendix output.

Write a call that alerts You must be 16 or over.`,
    starterCode: `// alert
`,
    checks: [
      check('alert shows the age message', (code) =>
        alerts(code, 'You must be 16 or over')
          ? null
          : 'Call alert("You must be 16 or over").'
      )
    ]
  },
  {
    id: 'web-js-function',
    title: '4. A function with a choice',
    language: 'javascript',
    prompt: `A function and an if are the JavaScript forms of the pseudocode you already use.

Write a function checkAge that:
- finds the element whose id is age
- when its value is an empty string, alerts Enter an age`,
    starterCode: `function checkAge() {
}
`,
    checks: [
      check('function is named checkAge', (code) =>
        hasFunction(code, 'checkAge') ? null : 'Define function checkAge.'
      ),
      check('getElementById looks up age', (code) =>
        hasCall(code, 'document.getElementById', 'age')
          ? null
          : 'Call document.getElementById("age").'
      ),
      check('empty value is tested', (code) =>
        comparesToEmpty(code) ? null : 'Compare the box value with an empty string.'
      ),
      check('empty value alerts Enter an age', (code) =>
        alerts(code, 'Enter an age') ? null : 'Call alert("Enter an age").'
      )
    ]
  }
]

export const SLIDE_EXERCISES: WebExercise[] = [
  {
    id: 'web-slide-club',
    title: '1. Complete the fragment',
    language: 'html',
    prompt: `From the slides. This is the robotics-club page.

Already on the page:
- an HTML tag, such as the \`h1\` or the \`form\`
- a CSS rule, such as \`h1\`, \`.infoBox\` or \`#message\`
- a JavaScript output, \`innerHTML\` or \`alert\`
- \`checkAge\` already looks up \`age\` and \`message\` with \`getElementById\`. Copy that pattern for the new paragraph.

Add these pieces:
1. A list under the form, with the items Bring a laptop and Sign in at the desk. Use \`ul\` and \`li\`.
2. A link \`<a href="rules.html">Club rules</a>\`.
3. An empty paragraph under the message: \`<p id="places"></p>\`.
4. In \`checkAge\`, once the age is accepted, look that paragraph up and use it:
   - \`document.getElementById("places")\`
   - set its \`innerHTML\` to \`12 places left\`
   - \`alert("Welcome to the club")\`

Tags may be any case. The list needs the closing tag. The link needs \`href\`. The id is \`places\`.`,
    starterCode: `<style>
h1 {
  color: navy;
  font-family: Arial;
  font-size: 24px;
}
.infoBox {
  background-color: #EEEEEE;
  border-color: navy;
  border-style: solid;
  border-width: 1px;
}
#message {
  color: red;
}
</style>
<link rel="stylesheet" href="club.css">
<h1>Join the robotics club</h1>
<div class="infoBox">
  <form>
    <p>Age</p>
    <input type="text" name="age" id="age">
    <input type="submit" value="Join">
  </form>
  <p id="message"></p>
</div>
<script>
function checkAge() {
  var ageBox = document.getElementById("age");
  var message = document.getElementById("message");
  if (ageBox.value == "") {
    message.innerHTML = "Enter an age";
    return false;
  }
  if (ageBox.value < 16) {
    alert("You must be 16 or over");
    return false;
  }
  message.innerHTML = "Age accepted on this device";
  return true;
}
</script>
`,
    checks: [
      check('list sits under the form', (code) => {
        const body = infoBoxBody(code)
        if (body == null) return 'Keep the div of class infoBox.'
        const formAt = body.search(/<\s*form\b/i)
        const listAt = body.search(/<\s*ul\b/i)
        if (listAt < 0) return 'Add a ul under the form.'
        if (formAt < 0 || listAt < formAt) return 'Put the ul after the form.'
        return requirePair(body, 'ul')
      }),
      check('items are Bring a laptop and Sign in at the desk', (code) => {
        const items = listItems(code, 'ul')
        if (!items.includes('Bring a laptop') || !items.includes('Sign in at the desk')) {
          return 'Add an li for Bring a laptop and an li for Sign in at the desk.'
        }
        return null
      }),
      check('href is rules.html', (code) =>
        tagHas(code, 'a', { href: 'rules.html' }) ? null : 'The link needs href="rules.html".'
      ),
      check('visible text is Club rules', (code) => requireText(code, 'a', 'Club rules')),
      check('places paragraph sits under the message', (code) => {
        const body = infoBoxBody(code)
        if (body == null) return 'Keep the div of class infoBox.'
        const messageAt = body.search(/\bid\s*=\s*["']?message\b/i)
        const placesAt = body.search(/<\s*p\b[^>]*\bid\s*=\s*["']?places\b/i)
        if (placesAt < 0) return 'Add a p whose id is places, inside the infoBox.'
        if (messageAt < 0 || placesAt < messageAt) return 'Put the places paragraph after the message.'
        return requirePair(body, 'p')
      }),
      check('getElementById looks up places', (code) =>
        hasCall(code, 'document.getElementById', 'places')
          ? null
          : 'Call document.getElementById("places").'
      ),
      check('places innerHTML is 12 places left', (code) =>
        assignsInnerHtml(code, '12 places left')
          ? null
          : 'Assign "12 places left" to innerHTML.'
      ),
      check('accepted age alerts Welcome to the club', (code) =>
        alerts(code, 'Welcome to the club') ? null : 'Call alert("Welcome to the club").'
      )
    ]
  },
  {
    id: 'web-slide-html',
    title: '2. List and a link',
    language: 'html',
    prompt: `From the slides, practice 1. 4 marks.

A revision page needs an unordered list of the two items CPU and RAM, and a link to notes.html whose visible text is More notes.

Write the HTML. The list needs its opening tag and its closing tag. The link needs href. Tags may be any case.`,
    starterCode: ``,
    checks: [
      check('unordered list opens and closes', (code) => requirePair(code, 'ul')),
      check('items are CPU and RAM', (code) => {
        const items = listItems(code, 'ul')
        if (!items.includes('CPU') || !items.includes('RAM')) {
          return 'Add an li for CPU and an li for RAM.'
        }
        return null
      }),
      check('href is notes.html', (code) =>
        tagHas(code, 'a', { href: 'notes.html' }) ? null : 'The link needs href="notes.html".'
      ),
      check('visible text is More notes', (code) => requireText(code, 'a', 'More notes'))
    ]
  },
  {
    id: 'web-slide-css',
    title: '3. Stylesheet rules',
    language: 'css',
    prompt: `From the slides, practice 2. 3 marks.

Write stylesheet rules so that:
- every h1 is navy
- every element of class infoBox has a green background

A hex colour is fine for navy (#000080) and for green (#00FF00 or #008000). The class selector needs the dot. Spell color the CSS way.`,
    starterCode: ``,
    checks: [
      check('every h1 is navy', (code) => requireDecl(code, 'h1', 'color', NAVY, 'navy or #000080')),
      check('infoBox background is green', (code) =>
        requireDecl(code, '.infoBox', 'background-color', GREEN, 'green, #00FF00 or #008000')
      )
    ]
  },
  {
    id: 'web-slide-js',
    title: '4. Find an element and replace its text',
    language: 'javascript',
    prompt: `From the slides, practice 3. 3 marks.

A page contains a paragraph whose id is total.

Write the two lines that find that element and replace its contents with Saved.

You do not need to name the other output here. The familiarisation exercises already covered alert and document.write.`,
    starterCode: ``,
    checks: [
      check('getElementById looks up total', (code) =>
        hasCall(code, 'document.getElementById', 'total')
          ? null
          : 'Call document.getElementById("total").'
      ),
      check('innerHTML is Saved', (code) =>
        assignsInnerHtml(code, 'Saved') ? null : 'Assign "Saved" to innerHTML.'
      )
    ]
  },
  {
    id: 'web-slide-page',
    title: '5. A short page',
    language: 'html',
    prompt: `From the slides, practice 4.

Write the fragment for score.html. Include the stylesheet link and the script.

- Link style.css. Heading text: Quiz.
- A div of class infoBox. Inside it, an unordered list of 10 questions and 20 minutes.
- A form with a text box, name and id both score, and a submit button Save.
- An empty paragraph whose id is result.
- A function showScore. If the box is empty, alert Enter a score. Otherwise set the paragraph to Score saved.`,
    starterCode: ``,
    checks: [
      check('stylesheet link points at style.css', (code) =>
        tagHas(code, 'link', { rel: 'stylesheet', href: 'style.css' })
          ? null
          : 'Add <link rel="stylesheet" href="style.css">.'
      ),
      check('heading is Quiz', (code) => requireText(code, 'h1', 'Quiz')),
      check('div has class infoBox', (code) =>
        infoBoxBody(code) != null ? null : 'Add a div with class="infoBox".'
      ),
      check('list is inside the div', (code) => {
        const body = infoBoxBody(code)
        if (body == null) return 'Put the list inside the infoBox div.'
        return requirePair(body, 'ul')
      }),
      check('list items are 10 questions and 20 minutes', (code) => {
        const body = infoBoxBody(code)
        if (body == null) return 'Put the list inside the infoBox div.'
        const items = elementTexts(body, 'li')
        if (!items.includes('10 questions') || !items.includes('20 minutes')) {
          return 'The list needs an li for 10 questions and an li for 20 minutes.'
        }
        return null
      }),
      check('text box is inside the form', (code) => {
        const body = infoBoxBody(code)
        if (body == null) return 'Put the form inside the infoBox div.'
        return formBodies(body).some((form) =>
          tagHas(form, 'input', { type: 'text', name: 'score', id: 'score' })
        )
          ? null
          : 'Inside the form, add a text box with type="text", name="score" and id="score".'
      }),
      check('submit button says Save', (code) => {
        const body = infoBoxBody(code)
        if (body == null) return 'Put the form inside the infoBox div.'
        return formBodies(body).some((form) =>
          tagHas(form, 'input', { type: 'submit', value: 'Save' })
        )
          ? null
          : 'Inside the form, add an input with type="submit" and value="Save".'
      }),
      check('paragraph id is result', (code) => {
        const body = infoBoxBody(code)
        if (body == null) return 'Put the paragraph inside the infoBox div.'
        return tagHas(body, 'p', { id: 'result' })
          ? null
          : 'Inside the div, add a paragraph with id="result".'
      }),
      check('function is named showScore', (code) =>
        hasFunction(code, 'showScore') ? null : 'Define function showScore inside the script.'
      ),
      check('both ids are looked up', (code) => {
        if (!hasCall(code, 'document.getElementById', 'score')) {
          return 'Call document.getElementById("score").'
        }
        if (!hasCall(code, 'document.getElementById', 'result')) {
          return 'Call document.getElementById("result").'
        }
        return null
      }),
      check('empty box is tested', (code) =>
        comparesToEmpty(code) ? null : 'Compare the box value with an empty string.'
      ),
      check('empty box alerts Enter a score', (code) =>
        alerts(code, 'Enter a score') ? null : 'Call alert("Enter a score") when the box is empty.'
      ),
      check('saved score is written with innerHTML', (code) =>
        assignsInnerHtml(code, 'Score saved')
          ? null
          : 'Assign "Score saved" to innerHTML.'
      )
    ]
  }
]
