```mermaid
sequenceDiagram
  participant browser
  participant server
  browser->>server :  POST https://studies.cs.helsinki.fi/exampleapp/new_note
  activate server
  server -->> browser : 302 + /exampleapp/notes
  deactivate server

  browser->>server : GET https://studies.cs.helsinki.fi/exampleapp/data.json
  activate server
  server -->>browser : 200 + [{ "content": "example", "date": "2026-12-9" } ]
  deactivate server

  browser->>server : GET https://studies.cs.helsinki.fi/exampleapp/main.js
  activate server
  server-->>browser : 200 + The Javascript File
  deactivate server

  browser->>server : GET https://studies.cs.helsinki.fi/exampleapp/main.css
  activate server
  server -->>browser : 200 + The CSS File
  deactivate server

  browser->>server : GET https://studies.cs.helsinki.fi/exampleapp/notes
  activate server
  server-->>browser : 200 + The HTML Page
  deactivate server
  ```
