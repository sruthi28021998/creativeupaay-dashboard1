import React from 'react'
import Header from './Header'
import SearchFilters from './SearchFilters'
import TeamSection from './TeamSection'
import KanbanBoard from './KanbanBoard'

const MainContent = () => {
  return (
    <main className="main-content">
      <Header />
      <SearchFilters />
      <TeamSection />
      <KanbanBoard />
    </main>
  )
}

export default MainContent
