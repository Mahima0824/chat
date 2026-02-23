import React from 'react';
import Carousel from '../../../components/ui/Carousel';
import Card from '../../../components/ui/Card';
import img1 from "../../../assets/card-img/img-1.png";
import img2 from "../../../assets/card-img/img-2.png";
import img3 from "../../../assets/card-img/img-3.png";
import img4 from "../../../assets/card-img/img-4.png";
import img5 from "../../../assets/card-img/img-5.png";
import img6 from "../../../assets/card-img/img-6.png";

// Demo images (replace with your local assets later if desired)
const images = [ img1, img2, img3, img4, img5, img6 ]

const items = images.map((src, i) => ({ id: i + 1, image: src, title: `Slide ${i + 1}`, subtitle: 'Beautiful view', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' }))

const Section = ({ title, children }) => (
  <div className='space-y-3'>
    <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>{title}</h3>
    <Card className='p-5'>
      {children}
    </Card>
  </div>
)

const CarouselUi = () => {
  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Carousel Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Slideshow components for cycling through content</p>
        </div>
      </div>

      {/* <div className='grid lg:grid-cols-2 gap-4 sm:gap-6'> */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6'>
        <Section title='Basic Carousel'>
          <Carousel items={items} variant='basic' />
        </Section>

        <Section title='Autoplay Carousel'>
          <Carousel items={items} variant='autoplay' />
        </Section>
        <Section title='Center Mode Carousel'>
          <Carousel items={items} variant='center' />
        </Section>

        <Section title='Fade-like (show 3 side-by-side)'>
          <Carousel items={items} variant='fade'/>
        </Section>
      </div>
      {/* </div> */}

      <Section title='Cards Carousel (3 per view)'>
        <Carousel items={items} variant='cards' card />
      </Section>

      <Section title='Multi Slides (4->3->2->1)'>
        <Carousel items={items} variant='multi' />
      </Section>

      <Section title='Variable Width (cards with custom widths)'>
        <Carousel items={items.map((it, idx) => ({ ...it, width: 260 + (idx % 3) * 80 }))} variant='variable'
          settings={{
            // Wrap cards with a fixed width container when variableWidth is enabled
            // We do it via a custom slide style in the consumer if needed.
          }}
        />
      </Section>

      <Section title='Visual Styles (Cards)'>
        <div className='grid grid-cols-1 gap-6'>
          <Carousel items={items} variant='cards' card variantStyle='overlay' color='teal' />
          <Carousel items={items} variant='cards' card variantStyle='gradient' color='warning' />
          <Carousel items={items} variant='cards' card variantStyle='soft' color='info' />
          <Carousel items={items} variant='cards' card variantStyle='boxed' color='pink' />
        </div>
      </Section>
    </div>
  )
}

export default CarouselUi;
