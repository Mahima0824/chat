import React, { useEffect, useState } from 'react';
import { Fancybox } from '@fancyapps/ui';
import '@fancyapps/ui/dist/fancybox/fancybox.css';
import Button from '../../components/ui/Button';
import Spinner from '../../components/ui/Spinner';

import img1 from '../../assets/gallery/img1.jpg';
import img2 from '../../assets/gallery/img2.jpg';
import img3 from '../../assets/gallery/img3.jpg';
import img4 from '../../assets/gallery/img4.jpg';
import img5 from '../../assets/gallery/img5.jpg';
import img6 from '../../assets/gallery/img6.jpg';
import img7 from '../../assets/gallery/img7.jpg';
import img8 from '../../assets/gallery/img8.jpg';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const galleryItems = [
    { id: 1, category: 'nature', image: img1, title: 'Nature Scene' },
    { id: 2, category: 'architecture', image: img5, title: 'Architecture' },
    { id: 3, category: 'travel', image: img7, title: 'Travel' },
    { id: 4, category: 'food', image: img8, title: 'Food' },
    { id: 5, category: 'animals', image: img6, title: 'Animals' },
    { id: 6, category: 'fashion', image: img3, title: 'Fashion' },
    { id: 7, category: 'nature', image: img1, title: 'Nature Scene' },
    { id: 8, category: 'architecture', image: img2, title: 'Architecture' },
    { id: 9, category: 'travel', image: img4, title: 'Travel' },
    { id: 10, category: 'nature', image: img1, title: 'Nature Scene' },
    { id: 11, category: 'architecture', image: img5, title: 'Architecture' },
    { id: 12, category: 'travel', image: img7, title: 'Travel' },
    { id: 13, category: 'food', image: img8, title: 'Food' },
    { id: 14, category: 'animals', image: img6, title: 'Animals' },
    { id: 15, category: 'fashion', image: img3, title: 'Fashion' },
    { id: 16, category: 'nature', image: img1, title: 'Nature Scene' },
    { id: 17, category: 'architecture', image: img2, title: 'Architecture' },
    { id: 18, category: 'travel', image: img4, title: 'Travel' },
  ]

  const categories = ['all', ...new Set(galleryItems.map((item) => item.category))]

  const filteredItems =
    activeFilter === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter)

  useEffect(() => {
    Fancybox.destroy()

    Fancybox.bind('[data-fancybox="gallery"]', {
      Toolbar: {
        display: {
          left: ['infobar'],
          middle: [
            'zoomIn',
            'zoomOut',
            'toggle1to1',
            'rotateCCW',
            'rotateCW',
            'flipX',
            'flipY',
          ],
          right: ['slideshow', 'fullscreen', 'download', 'thumbs', 'close'],
        },
      },
      Thumbs: {
        autoStart: true,
        axis: 'x',
      },
      infinite: true,
      wheel: 'slide',
      touch: {
        vertical: true,
        momentum: true,
      },
      showClass: 'fancybox-fadeIn',
      hideClass: 'fancybox-fadeOut',
      contentClick: 'iterateZoom',
      contentWheel: 'zoom',
      caption: function (fancybox, carousel, slide) {
        return `${slide.caption || slide.alt || 'Gallery Image'}<br/><small class="text-muted">${slide.index + 1
          } of ${carousel.slides.length}</small>`
      },
    })

    return () => {
      Fancybox.destroy()
    }
  }, [filteredItems])

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gallery</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Browse through our collection categories</p>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <Button key={category} variant={activeFilter === category ? 'gradient' : 'soft'} color="primary" className="capitalize font-semibold" onClick={() => setActiveFilter(category)}>
            {category}
          </Button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
        {filteredItems.map((item, index) => (
          <div key={item.id} className="break-inside-avoid mb-4 group relative overflow-hidden rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
            <div className="relative overflow-hidden">
              <img src={item.image} alt={item.title || `Image ${index + 1}`} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110" />
              {/* Category Badge */}
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-gray-900/90 text-gray-800 dark:text-white backdrop-blur-sm shadow-lg">
                  {item.category}
                </span>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center gap-3">
                <a href={item.image}
                  data-fancybox="gallery"
                  data-caption={`<strong>${item.title || `Image ${index + 1}`}</strong><br/>${item.description || 'Gallery image'
                    }`}
                  data-thumb={item.image}
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-500 hover:text-white transition-all duration-300 flex items-center gap-2 shadow-xl transform hover:scale-105"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  View Image
                </a>

                {/* Title */}
                <div className="text-white text-center px-4">
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="text-center mt-8 mb-5">
        <Button variant="gradient" color="primary" size="lg" className="min-w-[150px]"
          onClick={() => setActiveFilter('all')}
          disabled={activeFilter === 'all'}
          leftIcon={activeFilter === 'all' ? <Spinner size="sm" /> : null}
        >
          {activeFilter === 'all' ? 'All Loaded' : 'Show All'}
        </Button>
      </div>
    </div>
  )
}

export default Gallery;
