const frontendKnowledge = {
  chapters: [
    'HTML & Document Structure',
    'CSS, Layout & Responsive UI',
    'How the Browser Renders Pixels',
    'JavaScript, Events & DOM State',
    'Network, Caching & Web Vitals'
  ],
  topics: [
    // 01. HTML & Document Structure (0 -> 20)
    {
      topic_id: 'fe-html-dom-tree',
      chapter: 'HTML & Document Structure',
      title: 'HTML & the Document Tree (DOM)',
      level: 'Beginner',
      summary: 'See how nested HTML tags form a parent-child tree in memory that JavaScript can find, read, and change.',
      points: [
        'HTML tags nest inside each other: parents wrap children, and elements at the same level are siblings.',
        'The browser parses HTML into the DOM (Document Object Model), representing every tag and text piece as a node.',
        'JavaScript queries and updates nodes using methods like document.querySelector().'
      ],
      example: 'document.querySelector("h1").textContent',
      next_step_action: 'Open DevTools Elements, select a tag, and run $0.children in the Console to see its child nodes.',
      reference: {label: 'MDN · Introduction to the DOM', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction'}
    },
    {
      topic_id: 'fe-html-semantics-a11y',
      chapter: 'HTML & Document Structure',
      title: 'Semantic HTML & Accessibility',
      level: 'Beginner',
      summary: 'Use meaningful tags like header, nav, main, and button so keyboards, screen readers, and search engines understand your page.',
      points: [
        'Generic <div> tags carry no meaning; semantic tags tell browsers and assistive tools what each area does.',
        'A native <button> gives you Tab focus, Enter/Space activation, and screen-reader roles automatically.',
        'Logical heading levels (h1 → h2 → h3) let keyboard and screen-reader users jump through sections.'
      ],
      example: '<button> vs <div onclick>',
      next_step_action: 'Navigate a page using only Tab, Shift+Tab, and Enter to spot missing buttons or focus outlines.',
      reference: {label: 'MDN · HTML Accessibility', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML'}
    },
    {
      topic_id: 'fe-html-forms-validation',
      chapter: 'HTML & Document Structure',
      title: 'Forms, Inputs & Built-in Validation',
      level: 'Beginner',
      summary: 'Collect user input reliably with linked labels, the right input types, and native constraint validation.',
      points: [
        'Pairing <label for="..."> with an input focuses the field on click and labels it for screen readers.',
        'Input types like email, number, and url trigger the right mobile keyboard and format checks.',
        'Constraint attributes (required, minlength, pattern) catch invalid values before form submission.'
      ],
      example: '<input type="email" required>',
      next_step_action: 'Build a small form using type="email" and required, and test what the browser blocks on submit.',
      reference: {label: 'MDN · Client-side form validation', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation'}
    },

    // 02. CSS, Layout & Responsive UI (20 -> 40)
    {
      topic_id: 'fe-css-cascade-specificity',
      chapter: 'CSS, Layout & Responsive UI',
      title: 'The Cascade & Specificity',
      level: 'Beginner',
      summary: 'Learn how the browser resolves competing CSS rules using origin, specificity, source order, and inheritance.',
      points: [
        'CSS scores matching selectors by specificity (ID > class/attribute/pseudo-class > type) and breaks ties by source order.',
        'Keeping selectors flat (mostly single classes) avoids specificity wars and !important hacks.',
        'Inherited properties such as color and font-family flow down from parent to child elements.'
      ],
      example: 'p < .card p < #hero p',
      next_step_action: 'Inspect a styled element in DevTools Styles to see which rules won and which were crossed out.',
      reference: {label: 'MDN · Cascade and inheritance', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts'}
    },
    {
      topic_id: 'fe-css-box-flexbox-grid',
      chapter: 'CSS, Layout & Responsive UI',
      title: 'Box Model, Flexbox & Grid',
      level: 'Beginner',
      summary: 'Master how every element takes up space and how Flexbox (1D) and CSS Grid (2D) align layouts.',
      points: [
        'Every element is a box with content, padding, border, and margin; box-sizing: border-box keeps width predictable.',
        'Flexbox aligns items along a single axis (row or column) with flexible spacing and wrapping.',
        'CSS Grid defines rows and columns together for structured two-dimensional page and card layouts.'
      ],
      example: 'display: grid; gap: 16px;',
      next_step_action: 'Lay out a navigation bar with Flexbox and a card gallery with CSS Grid.',
      reference: {label: 'MDN · CSS Layout', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout'}
    },
    {
      topic_id: 'fe-css-responsive-design',
      chapter: 'CSS, Layout & Responsive UI',
      title: 'Responsive Design & Fluid Units',
      level: 'Intermediate',
      summary: 'Design layouts once so they adapt cleanly from narrow phones to wide desktop screens.',
      points: [
        'Start with mobile-friendly base styles, then layer @media queries as viewport width increases.',
        'Relative units (%, rem, vw) and clamp() scale typography and spacing smoothly across screen sizes.',
        'Using max-width: 100% on media and containers prevents horizontal overflow on small screens.'
      ],
      example: 'clamp(1rem, 2.5vw, 1.5rem)',
      next_step_action: 'Resize your browser from 375 px to 1280 px and fix any elements that overflow or wrap awkwardly.',
      reference: {label: 'MDN · Responsive design', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design'}
    },

    // 03. How the Browser Renders Pixels (40 -> 60)
    {
      topic_id: 'fe-render-critical-path',
      chapter: 'How the Browser Renders Pixels',
      title: 'The Browser Rendering Pipeline',
      level: 'Beginner',
      summary: 'Watch how the browser combines DOM and CSSOM into a Render Tree, computes Layout, Paints pixels, and Composites layers.',
      points: [
        'The browser combines the DOM and CSSOM into a Render Tree, excluding hidden nodes like display: none.',
        'Layout computes exact box sizes and x/y coordinates; Paint fills colors, text, and borders into layers.',
        'Composite stacks those layers on the GPU to display the finished frame on screen.'
      ],
      example: 'Render Tree → Layout → Paint → Layers',
      next_step_action: 'Open DevTools Performance on a page load and compare how long Layout and Paint take.',
      reference: {label: 'web.dev · Critical rendering path', url: 'https://web.dev/articles/critical-rendering-path/render-tree-construction'}
    },
    {
      topic_id: 'fe-render-reflow-repaint',
      chapter: 'How the Browser Renders Pixels',
      title: 'Reflow, Repaint & Smooth Motion',
      level: 'Intermediate',
      summary: 'See why changing geometry triggers expensive Layout while transform and opacity animate smoothly on the compositor.',
      points: [
        'Changing width, height, or top/left triggers Layout (reflow), recalculating positions across nearby elements.',
        'Changing color or background-color skips Layout and only triggers Paint (repaint).',
        'Animating transform and opacity runs on the compositor thread without Layout or Paint.'
      ],
      example: 'transform: translateX(40px)',
      next_step_action: 'Animate a card with transform instead of left/top and compare smoothness.',
      reference: {label: 'web.dev · High-performance animations', url: 'https://web.dev/articles/animations-guide'}
    },
    {
      topic_id: 'fe-render-frame-budget',
      chapter: 'How the Browser Renders Pixels',
      title: 'The 16.6 ms Frame Budget',
      level: 'Intermediate',
      summary: 'At 60 frames per second, scripts, style, layout, and paint must all finish inside 16.6 ms to avoid dropped frames.',
      points: [
        'A 60 Hz display refreshes every 16.6 ms, expecting a completed frame each tick.',
        'JavaScript, style calculation, layout, and paint all share that single main-thread window.',
        'Exceeding 16.6 ms drops frames and causes visible jank during scrolling or animations.'
      ],
      example: '1000 ms ÷ 60 fps = 16.6 ms',
      next_step_action: 'Record a scroll in DevTools Performance and look for red frame warnings over 16.6 ms.',
      reference: {label: 'web.dev · Rendering performance', url: 'https://web.dev/articles/rendering-performance'}
    },

    // 04. JavaScript, Events & DOM State (60 -> 80)
    {
      topic_id: 'fe-loop-event-loop',
      chapter: 'JavaScript, Events & DOM State',
      title: 'The Event Loop & Queues',
      level: 'Beginner',
      summary: 'Understand how single-threaded JavaScript runs the Call Stack, Microtasks, and Task Queue without freezing the UI.',
      points: [
        'JavaScript runs one function at a time on the Call Stack; long synchronous loops block clicks and paints.',
        'Promise callbacks enter the Microtask queue, which drains completely right after the current task.',
        'Timers (setTimeout) and UI events wait in the Task queue, letting the browser paint between turns.'
      ],
      example: 'sync → Promise → paint → timer',
      next_step_action: 'Split work over 50 ms into small chunks or move pure CPU math to a Web Worker.',
      reference: {label: 'MDN · The event loop', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model'}
    },
    {
      topic_id: 'fe-dom-event-delegation',
      chapter: 'JavaScript, Events & DOM State',
      title: 'Event Bubbling & Delegation',
      level: 'Beginner',
      summary: 'Attach one click listener to a parent container and handle any child button, including dynamically added items.',
      points: [
        'Events bubble upward from the clicked target through its ancestor elements.',
        'A single listener on the parent can inspect event.target.closest("button") to identify the control.',
        'Dynamically added rows work automatically without attaching or removing per-item listeners.'
      ],
      example: 'list.onclick → target.closest()',
      next_step_action: 'Replace per-row listeners in a list with one delegated listener on the container.',
      reference: {label: 'MDN · Event bubbling & delegation', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling'}
    },
    {
      topic_id: 'fe-dom-state-batching',
      chapter: 'JavaScript, Events & DOM State',
      title: 'Client State & Batching DOM Updates',
      level: 'Intermediate',
      summary: 'Keep truth in JavaScript state instead of scraping HTML, and batch DOM reads and writes to prevent layout thrashing.',
      points: [
        'Store application state in a plain JavaScript object, then update only the DOM nodes that changed.',
        'Reading layout properties (offsetHeight) right after style writes inside a loop forces repeated reflows.',
        'Batch all reads first, then apply writes together or build nodes in a DocumentFragment.'
      ],
      example: 'state.count += 1 → update DOM',
      next_step_action: 'Build multiple list items inside a DocumentFragment and append them once.',
      reference: {label: 'web.dev · Avoid large, complex layouts', url: 'https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing'}
    },

    // 05. Network, Caching & Web Vitals (80 -> 100)
    {
      topic_id: 'fe-net-fetch-abort',
      chapter: 'Network, Caching & Web Vitals',
      title: 'Fetching Data & Race Conditions',
      level: 'Beginner',
      summary: 'Fetch API data safely, handle loading and error states, and prevent older slow replies from overwriting newer results.',
      points: [
        'Always check response.ok because fetch() only rejects on network failures, not 404 or 500 status codes.',
        'Expose clear loading, empty, and error UI states so users are never left guessing.',
        'Cancel superseded requests with AbortController or ignore stale responses using a latest-request guard.'
      ],
      example: 'fetch(url, { signal: ac.signal })',
      next_step_action: 'Wire an AbortController to a search box so fast typing cancels the previous request.',
      reference: {label: 'MDN · Using the Fetch API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch'}
    },
    {
      topic_id: 'fe-net-cache-races',
      chapter: 'Network, Caching & Web Vitals',
      title: 'Browser Caching (Fast Repeat Loads)',
      level: 'Intermediate',
      summary: 'Avoid re-downloading unchanged files by letting the browser reuse local copies and validate updates cheaply.',
      points: [
        'On the first visit, the browser downloads the asset (200 OK) and stores it in its HTTP cache.',
        'With Cache-Control: max-age, repeat visits load the saved file locally in 0 ms without a server round trip.',
        'Once stale, ETag lets the browser ask the server for a tiny 304 Not Modified if the file has not changed.'
      ],
      example: 'Cache-Control: max-age=3600',
      next_step_action: 'Open the DevTools Network tab and reload a page to spot 200, memory/disk cache, and 304 responses.',
      reference: {label: 'MDN · HTTP caching', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching'}
    },
    {
      topic_id: 'fe-perf-loading-vitals',
      chapter: 'Network, Caching & Web Vitals',
      title: 'Script Loading & Core Web Vitals',
      level: 'Advanced',
      summary: 'Load pages fast and keep them stable with defer and lazy loading, measured by LCP, INP, and CLS.',
      points: [
        'LCP (Largest Contentful Paint) measures loading speed: when the largest hero image or heading renders (aim ≤ 2.5s).',
        'INP (Interaction to Next Paint) measures responsiveness: delay from a click or tap to the next paint (aim ≤ 200ms).',
        'CLS (Cumulative Layout Shift) measures stability: unexpected layout jumps from unsized media or late banners (aim ≤ 0.1).'
      ],
      example: 'LCP ≤ 2.5s · INP ≤ 200ms · CLS ≤ 0.1',
      next_step_action: 'Add width/height to images (fixes CLS), mark scripts defer (helps LCP), and avoid long JS tasks (helps INP).',
      reference: {label: 'web.dev · Core Web Vitals', url: 'https://web.dev/articles/vitals'}
    }
  ]
};
