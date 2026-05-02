'use client'

import { useState } from 'react'
import { SearchIcon, Grid3X3, List } from 'lucide-react'
import { COMPONENT_TEMPLATES } from '@/lib/component-templates'

interface Props {
  onSelect: (code: string) => void
}

export function ComponentLibrary({ onSelect }: Props) {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = Array.from(
    new Set(COMPONENT_TEMPLATES.map((c) => c.category))
  )

  const filtered = COMPONENT_TEMPLATES.filter((component) => {
    const matchesSearch =
      component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      component.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      !selectedCategory || component.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="border-b border-border p-4 space-y-4">
        <h2 className="text-lg font-semibold">Component Library</h2>

        {/* Search */}
        <div className="relative">
          <SearchIcon className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search components..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* View mode and categories */}
        <div className="flex gap-2 items-center flex-wrap">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded ${
              viewMode === 'grid'
                ? 'bg-blue-500/20 text-blue-500'
                : 'text-muted-foreground hover:bg-secondary/50'
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded ${
              viewMode === 'list'
                ? 'bg-blue-500/20 text-blue-500'
                : 'text-muted-foreground hover:bg-secondary/50'
            }`}
          >
            <List className="w-4 h-4" />
          </button>

          <div className="border-l border-border h-6 mx-2" />

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() =>
                setSelectedCategory(selectedCategory === cat ? null : cat)
              }
              className={`text-xs px-3 py-1 rounded transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-500 text-white'
                  : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Component list/grid */}
      <div className="flex-1 overflow-auto p-4">
        {filtered.length === 0 ? (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            No components found
          </div>
        ) : (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                : 'space-y-2'
            }
          >
            {filtered.map((component) => (
              <div
                key={component.id}
                onClick={() => onSelect(component.code)}
                className="p-4 rounded border border-border hover:border-blue-500 hover:bg-secondary/30 cursor-pointer transition-all"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-sm">{component.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {component.category}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  {component.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
