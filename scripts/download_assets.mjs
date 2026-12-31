import https from 'https';
import fs from 'fs';
import path from 'path';

const assets = [
  // Hero
  {
    url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
    dest: "public/assets/hero.jpg"
  },
  // Events
  {
    url: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/events/event1.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/events/event2.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/events/event3.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/events/event4.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/events/event5.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/events/event6.jpg"
  },
  // Gallery
  {
    url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/gallery/photo1.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/gallery/photo2.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/gallery/photo3.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/gallery/photo4.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/gallery/photo5.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/gallery/photo6.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/gallery/photo7.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80",
    dest: "public/assets/gallery/photo8.jpg"
  },
  // Bulletins
  {
    url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
    dest: "public/assets/bulletins/bulletin1.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80",
    dest: "public/assets/bulletins/bulletin2.jpg"
  },
  {
    url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    dest: "public/assets/bulletins/bulletin3.jpg"
  }
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    function fetchWithRedirect(currUrl) {
      https.get(currUrl, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          fetchWithRedirect(res.headers.location);
          return;
        }
        if (res.statusCode !== 200) {
          reject(new Error(`Failed with status ${res.statusCode} for ${currUrl}`));
          return;
        }
        const fileStream = fs.createWriteStream(dest);
        res.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          console.log(`Downloaded: ${dest}`);
          resolve(dest);
        });
      }).on('error', (err) => {
        reject(err);
      });
    }

    fetchWithRedirect(url);
  });
}

async function run() {
  console.log("Starting assets download...");
  for (const item of assets) {
    try {
      await download(item.url, item.dest);
    } catch (e) {
      console.error(`Error downloading ${item.dest}:`, e.message);
    }
  }
  console.log("All local assets downloaded successfully.");
}

run();
