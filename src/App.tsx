import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout'
import PeriodicTable from '@/pages/PeriodicTable'
import SynthesisLab from '@/pages/SynthesisLab'
import CompoundLibrary from '@/pages/CompoundLibrary'
import ElementDetail from '@/pages/ElementDetail'
import { ElementsProvider } from '@/contexts/ElementsContext'

export default function App() {
  return (
    <ElementsProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<PeriodicTable />} />
          <Route path="/lab" element={<SynthesisLab />} />
          <Route path="/library" element={<CompoundLibrary />} />
          <Route path="/element/:symbol" element={<ElementDetail />} />
        </Routes>
      </Layout>
    </ElementsProvider>
  )
}
