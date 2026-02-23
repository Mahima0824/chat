import React from 'react';
import Button from '../../../components/ui/Button';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiCheck, FiX, FiArrowRight, FiStar } from 'react-icons/fi';
import Card from '../../../components/ui/Card';

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo']

const Section = ({ title, children }) => (
  <div className="">
    <Card className="space-y-3">
    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{title}</h3>
      <div className="flex flex-wrap gap-3">
        {children}
      </div>
    </Card>
  </div>
)

const ButtonUi = () => {
  return (
    <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Buttons</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Button components with various styles, sizes, and states</p>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6'>
        {/* Default Buttons */}
        <Section title="Default Buttons (Solid)">
          {COLORS.map(c => (
            <Button key={`solid-${c}`} color={c}> {c} </Button>
          ))}
        </Section>

        {/* Rounded Pill */}
        <Section title="Buttons Rounded Pill">
          {COLORS.map(c => (
            <Button key={`pill-${c}`} color={c} round="pill"> {c} </Button>
          ))}
        </Section>

        {/* Outline */}
        <Section title="Buttons Outline">
          {COLORS.map(c => (
            <Button key={`outline-${c}`} color={c} variant="outline"> {c} </Button>
          ))}
        </Section>

        {/* Outline Rounded Pill */}
        <Section title="Buttons Outline Rounded Pill">
          {COLORS.map(c => (
            <Button key={`outline-pill-${c}`} color={c} variant="outline" round="pill"> {c} </Button>
          ))}
        </Section>

        {/* Soft */}
        <Section title="Buttons Soft">
          {COLORS.map(c => (
            <Button key={`soft-${c}`} color={c} variant="soft"> {c} </Button>
          ))}
        </Section>

        {/* Soft Rounded */}
        <Section title="Buttons Soft Rounded">
          {COLORS.map(c => (
            <Button key={`soft-pill-${c}`} color={c} variant="soft" round="pill"> {c} </Button>
          ))}
        </Section>

        {/* Sizes */}
        <Section title="Buttons Size">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="lg" round="pill">Large Pill</Button>
        </Section>

        {/* Disabled */}
        <Section title="Buttons Disabled (Solid)">
          {COLORS.map(c => (
            <Button key={`dis-${c}`} color={c} disabled>{c}</Button>
          ))}
        </Section>
        <Section title="Buttons Disabled (Outline)">
          {COLORS.map(c => (
            <Button key={`dis-out-${c}`} color={c} variant="outline" disabled>{c}</Button>
          ))}
        </Section>
        <Section title="Buttons Disabled (Soft)">
          {COLORS.map(c => (
            <Button key={`dis-soft-${c}`} color={c} variant="soft" disabled>{c}</Button>
          ))}
        </Section>

        {/* With Icon */}
        <Section title="Buttons With Icon (All Colors)">
          {COLORS.map(c => (
            <Button key={`icon-${c}`} color={c} leftIcon={<FiPlus />}>{c}</Button>
          ))}
        </Section>

        {/* Soft Buttons With Icon */}
        <Section title="Soft Buttons With Icon (All Colors)">
          {COLORS.map(c => (
            <Button key={`soft-icon-${c}`} variant="soft" color={c} leftIcon={<FiSearch />}>{c}</Button>
          ))}
        </Section>

        {/* Outline Buttons With Icon */}
        <Section title="Outline Buttons With Icon">
          <Button variant="outline" leftIcon={<FiPlus />}>Add</Button>
          <Button variant="outline" color="danger" leftIcon={<FiX />}>Cancel</Button>
          <Button variant="outline" color="indigo" rightIcon={<FiArrowRight />}>Continue</Button>
        </Section>

        {/* Gradient Buttons With Icon */}
        <Section title="Gradient Buttons With Icon">
          {COLORS.map(c => (
            <Button key={`grad-${c}`} variant="gradient" color={c} leftIcon={<FiStar />}>
              {c}
            </Button>
          ))}
        </Section>

        {/* Icon Buttons */}
        <Section title="Icon Buttons">
          <Button onlyIcon leftIcon={<FiPlus />} aria-label="add" />
          <Button onlyIcon color="success" leftIcon={<FiCheck />} aria-label="ok" />
          <Button onlyIcon color="danger" leftIcon={<FiTrash2 />} aria-label="delete" />
          <Button onlyIcon variant="outline" color="indigo" leftIcon={<FiSearch />} aria-label="search" />
          <Button onlyIcon variant="soft" color="warning" leftIcon={<FiEdit2 />} aria-label="edit" />
          <Button onlyIcon variant="gradient" color="purple" leftIcon={<FiStar />} aria-label="star" />
        </Section>

        {/* Loading */}
        <Section title="Buttons Loading">
          <Button loading leftIcon={<FiPlus />}>Saving</Button>
          <Button variant="outline" loading>Loading</Button>
          <Button variant="soft" color="success" loading>Processing</Button>
          <Button variant="gradient" color="danger" loading>Deleting</Button>
        </Section>
      </div>
    </div>
  )
}

export default ButtonUi;
