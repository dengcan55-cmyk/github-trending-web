const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');

const GITHUB_TRENDING_URL = 'https://github.com/trending';

const LANGUAGE_COLORS = {
  'JavaScript': '#f1e05a',
  'TypeScript': '#3178c6',
  'Python': '#3572A5',
  'Java': '#b07219',
  'Go': '#00ADD8',
  'Rust': '#dea584',
  'C++': '#f34b7d',
  'C': '#555555',
  'C#': '#178600',
  'Ruby': '#701516',
  'PHP': '#4F5D95',
  'Swift': '#F05138',
  'Kotlin': '#A97BFF',
  'Shell': '#89e051',
  'Scala': '#c22d40',
  'HTML': '#e34c26',
  'CSS': '#563d7c',
  'Vue': '#41b883',
  'Dart': '#00B4AB',
  'R': '#198CE7',
  'Jupyter Notebook': '#DA5B0B',
  'Unknown': '#cccccc'
};

async function fetchTrending(timeRange = 'daily') {
  const url = `${GITHUB_TRENDING_URL}?since=${timeRange}`;
  
  try {
    console.log(`Fetching: ${url}`);
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      },
      timeout: 30000
    });

    const $ = cheerio.load(response.data);
    const repos = [];

    $('article.box-shadow').each((i, element) => {
      const $el = $(element);
      
      const authorAndRepo = $el.find('h2 a').attr('href')?.trim() || '';
      const [author, repoName] = authorAndRepo.split('/').filter(Boolean);
      
      const description = $el.find('p.col-9').text().trim();
      
      const language = $el.find('[itemprop="programmingLanguage"]').text().trim() || 'Unknown';
      const languageColor = LANGUAGE_COLORS[language] || '#cccccc';
      
      const starsText = $el.find('a[href*="stargazers"]').text().trim();
      const stars = parseNumber(starsText);
      
      const forksText = $el.find('a[href*="forks"]').text().trim();
      const forks = parseNumber(forksText);
      
      const starsTodayMatch = $el.text().match(/(\d+(?:\.\d+)?)\s*stars?\s*today?/i);
      const starsToday = starsTodayMatch ? parseFloat(starsTodayMatch[1]) : 0;

      const url = `https://github.com${authorAndRepo}`;

      if (author && repoName) {
        repos.push({
          author,
          repoName,
          description,
          language,
          languageColor,
          stars,
          forks,
          starsToday,
          url
        });
      }
    });

    return repos;
  } catch (error) {
    console.error('Error fetching trending:', error.message);
    return [];
  }
}

function parseNumber(text) {
  if (!text) return 0;
  const cleaned = text.replace(/,/g, '').replace(/\s/g, '');
  const match = cleaned.match(/(\d+(?:\.\d+)?)/);
  if (!match) return 0;
  
  const num = parseFloat(match[1]);
  if (cleaned.includes('k')) {
    return Math.round(num * 1000);
  }
  if (cleaned.includes('m')) {
    return Math.round(num * 1000000);
  }
  return Math.round(num);
}

async function main() {
  const timeRanges = ['daily', 'weekly', 'monthly'];
  
  for (const timeRange of timeRanges) {
    console.log(`\nFetching ${timeRange} trending...`);
    const repos = await fetchTrending(timeRange);
    
    const dataDir = path.join(__dirname, '..', 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
    const filePath = path.join(dataDir, `${timeRange}.json`);
    fs.writeFileSync(filePath, JSON.stringify(repos, null, 2), 'utf-8');
    
    console.log(`Saved ${repos.length} repos to ${filePath}`);
  }
  
  console.log('\nDone!');
}

main().catch(console.error);
