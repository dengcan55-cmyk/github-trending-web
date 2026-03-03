'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import RepoCard from '@/components/RepoCard'
import FilterBar from '@/components/FilterBar'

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

export default function Home() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [filteredRepos, setFilteredRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState('all')
  const [timeRange, setTimeRange] = useState('daily')

  useEffect(() => {
    fetchRepos()
  }, [timeRange])

  useEffect(() => {
    let result = repos

    if (selectedLanguage !== 'all') {
      result = result.filter(repo => repo.language === selectedLanguage)
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      result = result.filter(
        repo =>
          repo.repoName.toLowerCase().includes(term) ||
          repo.description.toLowerCase().includes(term) ||
          repo.author.toLowerCase().includes(term)
      )
    }

    setFilteredRepos(result)
  }, [repos, selectedLanguage, searchTerm])

  const fetchRepos = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/repos?timeRange=${timeRange}`)
      const data = await res.json()
      setRepos(data)
    } catch (error) {
      console.error('Failed to fetch repos:', error)
    } finally {
      setLoading(false)
    }
  }

  const languages = ['all', ...new Set(repos.map(r => r.language).filter(Boolean))]

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedLanguage={selectedLanguage}
          onLanguageChange={setSelectedLanguage}
          timeRange={timeRange}
          onTimeRangeChange={setTimeRange}
          languages={languages}
        />

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : filteredRepos.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            没有找到匹配的项目
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
            {filteredRepos.map((repo, index) => (
              <RepoCard key={`${repo.author}/${repo.repoName}`} repo={repo} rank={index + 1} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
