import { serve } from "bun";
import { file } from "bun";

const server = serve({
  port: 3000,
  async fetch(request) {
    const url = new URL(request.url);
    
    // Serve the main HTML file
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(await file("index.html").text(), {
        headers: {
          "Content-Type": "text/html",
        },
      });
    }
    
    // Serve CSS files
    if (url.pathname === "/styles.css") {
      return new Response(await file("styles.css").text(), {
        headers: {
          "Content-Type": "text/css",
        },
      });
    }
    
    // Serve JS files
    if (url.pathname === "/matrix.js") {
      return new Response(await file("matrix.js").text(), {
        headers: {
          "Content-Type": "application/javascript",
        },
      });
    }
    
    // 404 for other paths
    return new Response("Not Found", { status: 404 });
  },
});

console.log(`Matrix Multiplication Practice server running at http://localhost:${server.port}`);
console.log("Open your browser and navigate to http://localhost:3000 to start practicing!");
