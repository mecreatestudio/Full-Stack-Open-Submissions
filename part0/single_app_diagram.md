```mermaid
sequenceDiagram
  participant server
  participant browser

  browser->>server : GET https://studies.cs.helsinki.fi/exampleapp/spa
  activate server
  server-->>browser : 200 + The HTML Page
  deactivate server

  browser->>server : GET https://studies.cs.helsinki.fi/exampleapp/main.css
  activate server
  server-->>browser : 200 + The CSS File
  deactivate server

  browser->>server : GET https://studies.cs.helsinki.fi/exampleapp/spa.js
  activate server
  server-->>browser : 200 + The Javascript File
  deactivate server

  browser->>server : GET https://studies.cs.helsinki.fi/exampleapp/data.json
  activate server
  server-->>browser : 200 + [{ "content": "HTML is easy", "date": "2023-1-1" }, ... ]
  deactivate server

  ```
