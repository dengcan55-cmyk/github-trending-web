import { NextResponse } from 'next/server'
import * as fs from 'fs'
import * as path from 'path'

interface Repo {
  author: string
  repoName: string
  description: string
  language: string
  languageColor: string
  stars: number
  forks: number
  starsToday: number
  url: string
}

function getDataFilePath(timeRange: string): string {
  const projectRoot = path.join(__dirname, '..', '..', '..', '..', 'data', `${timeRange}.json`)
  return projectRoot
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const timeRange = searchParams.get('timeRange') || 'daily'
  
  try {
    const possiblePaths = [
      path.join(process.cwd(), 'data', `${timeRange}.json`),
      path.join(__dirname, '..', '..', '..', '..', 'data', `${timeRange}.json`),
      path.join(process.cwd(), '..', 'data', `${timeRange}.json`),
    ]
    
    for (const dataFile of possiblePaths) {
      if (fs.existsSync(dataFile)) {
        const data = fs.readFileSync(dataFile, 'utf-8')
        return NextResponse.json(JSON.parse(data))
      }
    }
    
    const defaultPaths = [
      path.join(process.cwd(), 'data', 'daily.json'),
      path.join(__dirname, '..', '..', '..', '..', 'data', 'daily.json'),
    ]
    
    for (const defaultFile of defaultPaths) {
      if (fs.existsSync(defaultFile)) {
        const data = fs.readFileSync(defaultFile, 'utf-8')
        return NextResponse.json(JSON.parse(data))
      }
    }
    
    return NextResponse.json(getSampleData())
  } catch (error) {
    console.error('Error reading data:', error)
    return NextResponse.json(getSampleData())
  }
}

function getSampleData(): Repo[] {
  return [
    {
      author: 'kortix-ai',
      repoName: 'suna',
      description: 'Suna - Open Source Generalist AI Agent',
      language: 'TypeScript',
      languageColor: '#3178c6',
      stars: 6535,
      starsToday: 735,
      forks: 0,
      url: 'https://github.com/kortix-ai/suna'
    },
    {
      author: 'x1xhlol',
      repoName: 'v0-system-prompts',
      description: 'FULL v0, Cursor, Manus, Same.dev, Lovable, Devin, Replit Agent, Windsurf Agent & VSCode Agent System Prompts',
      language: 'Unknown',
      languageColor: '#cccccc',
      stars: 32785,
      starsToday: 10149,
      forks: 0,
      url: 'https://github.com/x1xhlol/v0-system-prompts'
    },
    {
      author: 'codecrafters-io',
      repoName: 'build-your-own-x',
      description: 'Master programming by recreating your favorite technologies from scratch',
      language: 'Markdown',
      languageColor: '#083fa1',
      stars: 374794,
      starsToday: 34898,
      forks: 0,
      url: 'https://github.com/codecrafters-io/build-your-own-x'
    },
    {
      author: 'dify',
      repoName: 'dify',
      description: 'Dify is an open-source LLM app development platform',
      language: 'TypeScript',
      languageColor: '#3178c6',
      stars: 94283,
      starsToday: 14086,
      forks: 0,
      url: 'https://github.com/langgenius/dify'
    },
    {
      author: 'open-webui',
      repoName: 'open-webui',
      description: 'User-friendly AI Interface (Supports Ollama, OpenAI API,...)',
      language: 'JavaScript',
      languageColor: '#f1e05a',
      stars: 91441,
      starsToday: 11563,
      forks: 0,
      url: 'https://github.com/open-webui/open-webui'
    }
  ]
}
