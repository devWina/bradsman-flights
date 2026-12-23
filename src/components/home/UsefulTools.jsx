import { useState } from 'react';
import { Link } from 'react-router';
import Button from '@mui/material/Button';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { MdCalendarMonth, MdNotificationsNone, MdShowChart } from 'react-icons/md';

const TOOLS = [
  {
    title: 'Find the cheapest days to fly',
    summary: 'Compare dates to spot the lowest fares for your trip.',
    panelTitle: 'Choose your trip dates with confidence',
    panelText:
      'If your plans are flexible, start with a route and compare nearby dates. Shifting a trip by a day or two can lower the price.',
    Icon: MdCalendarMonth,
    to: '/explore',
    action: 'Explore destinations',
  },
  {
    title: 'Know when to book',
    summary: 'See whether current prices look low, typical or high.',
    panelTitle: 'Understand the price before you book',
    panelText:
      'Price insights put a fare in context, so you can decide whether to book now or keep watching the route.',
    Icon: MdShowChart,
    to: '/explore',
    action: 'Start exploring',
  },
  {
    title: 'Track flight prices',
    summary: 'Save flights you like and come back to them later.',
    panelTitle: 'Keep your favourite flights in one place',
    panelText:
      'Not ready to book? Star a flight to add it to your tracked list and return to it whenever you are ready.',
    Icon: MdNotificationsNone,
    to: '/tracked',
    action: 'View tracked flights',
  },
];

export default function UsefulTools() {
  const [selected, setSelected] = useState(0);
  const theme = useTheme();
  const isWide = useMediaQuery(theme.breakpoints.up('md'));
  const tool = TOOLS[selected];

  return (
    <section aria-labelledby='tools-title' className='container mt-12'>
      <h2 id='tools-title' className='text-lg font-medium text-ink'>
        Useful tools to help you find the best tickets
      </h2>

      <div className='mt-4 grid gap-4 md:grid-cols-2'>
        <Tabs
          orientation={isWide ? 'vertical' : 'horizontal'}
          variant={isWide ? 'standard' : 'scrollable'}
          value={selected}
          onChange={(_event, next) => setSelected(next)}
          aria-label='Flight tools'
          slotProps={{ indicator: { sx: { display: 'none' } } }}
          sx={{ '& .MuiTabs-list': { gap: 1.5 } }}>
          {TOOLS.map(({ title, summary, Icon }, index) => (
            <Tab
              key={title}
              id={`tool-tab-${index}`}
              aria-controls='tool-panel'
              sx={{
                maxWidth: 'none',
                alignItems: 'flex-start',
                textAlign: 'left',
                textTransform: 'none',
                border: 1,
                borderRadius: 2,
                borderColor: index === selected ? 'primary.main' : 'var(--color-line-strong)',
                minWidth: { xs: 240, md: 'auto' },
              }}
              label={
                <span className='flex gap-3'>
                  <Icon className='mt-0.5 shrink-0 text-xl text-accent' />
                  <span>
                    <span className='block text-sm font-medium text-ink'>{title}</span>
                    <span className='mt-1 block text-xs font-normal text-ink-muted'>{summary}</span>
                  </span>
                </span>
              }
            />
          ))}
        </Tabs>

        <div
          id='tool-panel'
          role='tabpanel'
          aria-labelledby={`tool-tab-${selected}`}
          className='flex flex-col justify-center rounded-lg border border-line-strong p-6'>
          <span className='mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent-bg text-3xl text-accent'>
            <tool.Icon />
          </span>
          <h3 className='text-2xl text-ink'>{tool.panelTitle}</h3>
          <p className='mt-2 text-sm leading-6 text-ink-muted'>{tool.panelText}</p>
          <div className='mt-4'>
            <Button component={Link} to={tool.to} variant='outlined' size='small'>
              {tool.action}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
