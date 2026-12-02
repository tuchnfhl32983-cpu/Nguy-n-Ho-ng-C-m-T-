/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LandmarkExplorer } from './components/LandmarkExplorer';
import { CulinaryShowcase } from './components/CulinaryShowcase';
import { HanoiQuiz } from './components/HanoiQuiz';
import { DetailModal } from './components/DetailModal';
import { Footer } from './components/Footer';
import type { LandmarkCategory, LandmarkDetail, LandmarkId } from './data/hanoiData';

export default function App() {
  const [selectedLandmarkFilter, setSelectedLandmarkFilter] = useState<LandmarkId | 'all'>('all');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<LandmarkCategory | 'all'>('all');
  const [activeModalLandmark, setActiveModalLandmark] = useState<LandmarkDetail | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'3d' | 'history' | 'food'>('3d');

  const handleOpenDetail = (landmark: LandmarkDetail, initialTab: '3d' | 'history' | 'food' = '3d') => {
    setModalInitialTab(initialTab);
    setActiveModalLandmark(landmark);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#1F1A17]">
      <Header
        onSelectLandmarkFilter={(id) => {
          setSelectedLandmarkFilter(id);
          setSelectedCategoryFilter('all');
        }}
      />

      <main className="flex-1">
        <HeroSection />

        <LandmarkExplorer
          selectedLandmark={selectedLandmarkFilter}
          onSelectLandmark={setSelectedLandmarkFilter}
          selectedCategory={selectedCategoryFilter}
          onSelectCategory={setSelectedCategoryFilter}
          onOpenDetail={handleOpenDetail}
        />

        <CulinaryShowcase
          onOpenDishDetail={(landmark) => handleOpenDetail(landmark, 'food')}
        />

        <HanoiQuiz />
      </main>

      <Footer />

      <DetailModal
        landmark={activeModalLandmark}
        initialTab={modalInitialTab}
        onClose={() => setActiveModalLandmark(null)}
      />
    </div>
  );
}
