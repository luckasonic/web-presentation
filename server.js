const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simulated database
let posts = [
  { id: 1, title: 'Перший пост', content: 'Це вміст першого посту', author: 'Автор 1', date: '2026-04-01' },
  { id: 2, title: 'Другий пост', content: 'Це вміст другого посту', author: 'Автор 2', date: '2026-04-02' },
  { id: 3, title: 'Третій пост', content: 'Це вміст третього посту', author: 'Автор 3', date: '2026-04-03' }
];

// Routes
app.get('/', (req, res) => {
  res.send(renderHomePage());
});

app.get('/ssr/posts', (req, res) => {
  res.send(renderSSRPostsPage(posts));
});

app.get('/csr/posts', (req, res) => {
  res.send(renderCSRPostsPage());
});

app.get('/api/posts', (req, res) => {
  res.json({
    success: true,
    data: posts,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/posts-html', (req, res) => {
  const postsHtml = posts.map(post => `
    <div class="post">
      <h3>${post.title}</h3>
      <p>${post.content}</p>
      <div class="meta">
        <span>${post.author}</span>
        <span>${post.date}</span>
      </div>
    </div>
  `).join('');

  res.json({
    success: true,
    html: postsHtml,
    timestamp: new Date().toISOString()
  });
});

app.post('/posts', (req, res) => {
  const { title, content, author } = req.body;
  if (!title || !content || !author) {
    return res.status(400).json({ success: false, message: 'Всі поля обов\'язкові' });
  }

  const newPost = {
    id: posts.length + 1,
    title,
    content,
    author,
    date: new Date().toISOString().split('T')[0]
  };

  posts.push(newPost);
  res.redirect('/ssr/posts');
});

app.post('/api/posts', (req, res) => {
  const { title, content, author } = req.body;
  if (!title || !content || !author) {
    return res.status(400).json({ success: false, message: 'Всі поля обов\'язкові' });
  }

  const newPost = {
    id: posts.length + 1,
    title,
    content,
    author,
    date: new Date().toISOString().split('T')[0]
  };

  posts.push(newPost);
  res.json({ success: true, post: newPost });
});

function renderHomePage() {
  return `
    <!DOCTYPE html>
    <html lang="uk">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>CSR vs SSR</title>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body {
          font-family: 'Inter', sans-serif;
          background: #000;
          color: #fff;
          min-height: 100vh;
          line-height: 1.6;
        }
        
        .container { max-width: 1200px; margin: 0 auto; padding: 60px 40px; }
        
        h1 { font-family: 'IBM Plex Mono', monospace; font-size: 2em; margin-bottom: 5px; font-weight: 600; }
        p { color: #aaa; font-size: 0.95em; }
        
        .header { border-bottom: 1px solid #222; margin-bottom: 50px; padding-bottom: 40px; }
        
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(450px, 1fr)); gap: 30px; margin-bottom: 50px; }
        
        .card { background: #111; border: 1px solid #222; padding: 30px; transition: all 0.2s; }
        .card:hover { border-color: #444; }
        .card h2 { font-family: 'IBM Plex Mono', monospace; font-size: 1.1em; margin-bottom: 15px; font-weight: 600; }
        .card p { color: #aaa; margin-bottom: 20px; font-size: 0.95em; }
        
        .features { background: #0a0a0a; padding: 15px; border: 1px solid #1a1a1a; }
        .features h3 { font-size: 0.8em; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600; }
        .features ul { list-style: none; }
        .features li { color: #aaa; padding: 5px 0 5px 15px; position: relative; font-size: 0.9em; }
        .features li::before { content: '-'; position: absolute; left: 0; color: #555; }
        
        .section { border-top: 1px solid #222; margin-top: 50px; padding-top: 30px; }
        .section h2 { font-family: 'IBM Plex Mono', monospace; font-size: 0.95em; margin-bottom: 20px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
        
        .buttons { display: flex; gap: 15px; flex-wrap: wrap; }
        a { display: inline-block; padding: 12px 24px; background: #222; color: #fff; text-decoration: none; border: 1px solid #333; transition: all 0.2s; font-family: 'IBM Plex Mono', monospace; font-size: 0.9em; font-weight: 500; }
        a:hover { background: #333; border-color: #555; }
        
        @media (max-width: 768px) {
          .container { padding: 40px 20px; }
          h1 { font-size: 1.4em; }
          .grid { grid-template-columns: 1fr; }
          .buttons { flex-direction: column; }
          a { width: 100%; text-align: center; }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>CSR vs SSR</h1>
          <p>Client-Side vs Server-Side Rendering</p>
        </div>
        
        <div class="grid">
          <div class="card">
            <h2>CSR</h2>
            <p>Client-Side Rendering. Браузер завантажує JavaScript, який рендерить контент динамічно. Ідеально для інтерактивних додатків та SPA.</p>
            <div class="features">
              <h3>Характеристики</h3>
              <ul>
                <li>Швидкі переходи між сторінками</li>
                <li>Менше нагрузки на сервер</li>
                <li>Гарна інтерактивність</li>
                <li>Легко масштабується</li>
              </ul>
            </div>
          </div>
          
          <div class="card">
            <h2>SSR</h2>
            <p>Server-Side Rendering. Сервер рендерить HTML перед відправкою браузеру. Ідеально для SEO та швидкого першого завантаження.</p>
            <div class="features">
              <h3>Характеристики</h3>
              <ul>
                <li>Краще SEO та індексація</li>
                <li>Швидше перше завантаження</li>
                <li>Працює без JavaScript</li>
                <li>Краще для соцмереж</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="section">
          <h2>Демонстрація</h2>
          <div class="buttons">
            <a href="/ssr/posts">SSR</a>
            <a href="/csr/posts">CSR</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

function renderSSRPostsPage(data) {
  // Виводимо пости у зворотному порядку (новіші першими)
  const reversedData = [...data].reverse();
  const postsHtml = reversedData.map(post => `
    <div class="post">
      <h3>${post.title}</h3>
      <p>${post.content}</p>
      <div class="meta">
        <span>${post.author}</span>
        <span>${post.date}</span>
      </div>
    </div>
  `).join('');

  return `
    <!DOCTYPE html>
    <html lang="uk">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>SSR Posts</title>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; background: #000; color: #fff; min-height: 100vh; }
        .container { max-width: 900px; margin: 0 auto; padding: 40px 20px; }
        h1 { font-family: 'IBM Plex Mono', monospace; font-size: 1.8em; margin-bottom: 10px; font-weight: 600; }
        .header-info { color: #aaa; margin-bottom: 30px; font-size: 0.9em; }
        
        .section { margin: 40px 0; border-top: 1px solid #222; padding-top: 30px; }
        .section h2 { font-family: 'IBM Plex Mono', monospace; font-size: 0.95em; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600; }
        
        .form { display: flex; flex-direction: column; gap: 15px; margin-bottom: 30px; }
        input, textarea { background: #111; color: #fff; border: 1px solid #222; padding: 10px; font-family: 'Inter', sans-serif; }
        input:focus, textarea:focus { outline: none; border-color: #444; }
        button { background: #222; color: #fff; border: 1px solid #333; padding: 10px 20px; cursor: pointer; font-family: 'IBM Plex Mono', monospace; font-size: 0.9em; font-weight: 500; transition: all 0.2s; }
        button:hover { background: #333; border-color: #555; }
        
        .posts { display: flex; flex-direction: column; gap: 20px; }
        .post { background: #111; border: 1px solid #222; padding: 20px; }
        .post h3 { font-family: 'IBM Plex Mono', monospace; font-size: 1.1em; margin-bottom: 10px; font-weight: 600; }
        .post p { color: #aaa; margin-bottom: 15px; }
        .meta { display: flex; gap: 20px; font-size: 0.9em; color: #666; }
        
        .buttons { display: flex; gap: 10px; flex-wrap: wrap; }
        a, .btn { display: inline-block; padding: 10px 20px; background: #222; color: #fff; text-decoration: none; border: 1px solid #333; transition: all 0.2s; font-family: 'IBM Plex Mono', monospace; font-size: 0.9em; font-weight: 500; cursor: pointer; }
        a:hover, .btn:hover { background: #333; border-color: #555; }
        
        @media (max-width: 768px) {
          .container { padding: 30px 15px; }
          h1 { font-size: 1.3em; }
          .buttons { flex-direction: column; }
          a, .btn { width: 100%; text-align: center; }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>SSR</h1>
        <div class="header-info">Усі пости рендеряються на сервері та включені в HTML відповідь</div>
        
        <div class="section">
          <h2>Додати пост</h2>
          <form method="POST" action="/posts" class="form">
            <input type="text" name="title" placeholder="Заголовок" required>
            <textarea name="content" placeholder="Вміст" required rows="4"></textarea>
            <input type="text" name="author" placeholder="Автор" required>
            <button type="submit">Додати</button>
          </form>
        </div>
        
        <div class="section">
          <h2>Пости</h2>
          <div class="posts">
            ${postsHtml}
          </div>
        </div>
        
        <div class="section">
          <div class="buttons">
            <a href="/">На головну</a>
            <a href="/csr/posts">CSR версія</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

function renderCSRPostsPage() {
  return `
    <!DOCTYPE html>
    <html lang="uk">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>CSR Posts</title>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; background: #000; color: #fff; min-height: 100vh; }
        .container { max-width: 900px; margin: 0 auto; padding: 40px 20px; }
        h1 { font-family: 'IBM Plex Mono', monospace; font-size: 1.8em; margin-bottom: 10px; font-weight: 600; }
        .header-info { color: #aaa; margin-bottom: 30px; font-size: 0.9em; }
        
        .section { margin: 40px 0; border-top: 1px solid #222; padding-top: 30px; }
        .section h2 { font-family: 'IBM Plex Mono', monospace; font-size: 0.95em; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600; }
        
        .form { display: flex; flex-direction: column; gap: 15px; margin-bottom: 30px; }
        input, textarea { background: #111; color: #fff; border: 1px solid #222; padding: 10px; font-family: 'Inter', sans-serif; }
        input:focus, textarea:focus { outline: none; border-color: #444; }
        button { background: #222; color: #fff; border: 1px solid #333; padding: 10px 20px; cursor: pointer; font-family: 'IBM Plex Mono', monospace; font-size: 0.9em; font-weight: 500; transition: all 0.2s; }
        button:hover { background: #333; border-color: #555; }
        
        .posts { display: flex; flex-direction: column; gap: 20px; min-height: 100px; }
        .post { background: #111; border: 1px solid #222; padding: 20px; }
        .post h3 { font-family: 'IBM Plex Mono', monospace; font-size: 1.1em; margin-bottom: 10px; font-weight: 600; }
        .post p { color: #aaa; margin-bottom: 15px; }
        .meta { display: flex; gap: 20px; font-size: 0.9em; color: #666; }
        
        .loading { color: #aaa; font-style: italic; }
        
        .buttons { display: flex; gap: 10px; flex-wrap: wrap; }
        a, .btn { display: inline-block; padding: 10px 20px; background: #222; color: #fff; text-decoration: none; border: 1px solid #333; transition: all 0.2s; font-family: 'IBM Plex Mono', monospace; font-size: 0.9em; font-weight: 500; cursor: pointer; }
        a:hover, .btn:hover { background: #333; border-color: #555; }
        
        @media (max-width: 768px) {
          .container { padding: 30px 15px; }
          h1 { font-size: 1.3em; }
          .buttons { flex-direction: column; }
          a, .btn { width: 100%; text-align: center; }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>CSR</h1>
        <div class="header-info">Пости завантажуються та рендеряться у браузері через JavaScript</div>
        
        <div class="section">
          <h2>Додати пост</h2>
          <div class="form">
            <input type="text" id="title" placeholder="Заголовок">
            <textarea id="content" placeholder="Вміст" rows="4"></textarea>
            <input type="text" id="author" placeholder="Автор">
            <button onclick="addPost()">Додати</button>
          </div>
        </div>
        
        <div class="section">
          <h2>Пости</h2>
          <div id="posts" class="posts">
            <div class="loading">Завантаження...</div>
          </div>
        </div>
        
        <div class="section">
          <div class="buttons">
            <a href="/">На головну</a>
            <a href="/ssr/posts">SSR версія</a>
          </div>
        </div>
      </div>
      
      <script>
        async function loadPosts() {
          try {
            const response = await fetch('/api/posts');
            const result = await response.json();
            const postsContainer = document.getElementById('posts');
            
            if (result.success && result.data.length > 0) {
              // Виводимо пости у зворотному порядку (новіші першими)
              const reversedData = [...result.data].reverse();
              postsContainer.innerHTML = reversedData.map(post => \`
                <div class="post">
                  <h3>\${post.title}</h3>
                  <p>\${post.content}</p>
                  <div class="meta">
                    <span>\${post.author}</span>
                    <span>\${post.date}</span>
                  </div>
                </div>
              \`).join('');
            } else {
              postsContainer.innerHTML = '<div class="loading">Нема постів</div>';
            }
          } catch (error) {
            document.getElementById('posts').innerHTML = '<div class="loading">Помилка завантаження</div>';
          }
        }
        
        async function addPost() {
          const title = document.getElementById('title').value;
          const content = document.getElementById('content').value;
          const author = document.getElementById('author').value;
          
          if (!title || !content || !author) {
            alert('Заповніть всі поля');
            return;
          }
          
          try {
            const response = await fetch('/api/posts', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ title, content, author })
            });
            
            const result = await response.json();
            if (result.success) {
              // Очистити форму
              document.getElementById('title').value = '';
              document.getElementById('content').value = '';
              document.getElementById('author').value = '';
              
              // Перезавантажити пости (новий пост з'явиться зверху)
              await loadPosts();
              
              // Показати сповіщення про успіх
              const notification = document.createElement('div');
              notification.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #333; color: #fff; padding: 15px 20px; border: 1px solid #555; font-family: IBM Plex Mono, monospace; font-size: 0.9em; z-index: 1000;';
              notification.textContent = 'Пост додано';
              document.body.appendChild(notification);
              
              setTimeout(() => {
                notification.style.opacity = '0';
                notification.style.transition = 'opacity 0.3s';
                setTimeout(() => notification.remove(), 300);
              }, 2000);
            }
          } catch (error) {
            alert('Помилка при додаванні поста');
          }
        }
        
        loadPosts();
      </script>
      </script>
    </body>
    </html>
  `;
}

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════╗
║  CSR vs SSR Demo                              ║
║  http://localhost:${PORT}                      ║
╚════════════════════════════════════════════════╝
`);
});

