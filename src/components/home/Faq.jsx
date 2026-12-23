import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import { MdExpandMore } from 'react-icons/md';

const FAQS = [
  {
    question: 'What are some good flight destinations from Nigeria?',
    answer:
      'London, Dubai, Accra, Paris and New York are popular choices. Use Explore to browse more places from your departure city.',
  },
  {
    question: 'How can I find last-minute flight deals?',
    answer:
      'Search with your nearest dates, then compare nearby airports and departure days. Being flexible gives you more options.',
  },
  {
    question: 'How can I find cheap flights for a weekend getaway?',
    answer:
      'Start with short routes from your city and compare Thursday, Friday and Saturday departures.',
  },
  {
    question: 'How can I find flight deals if my travel plans are flexible?',
    answer:
      'Leave your destination open on Explore, or try several date combinations on the same route to compare prices.',
  },
  {
    question: 'Are the prices on Bradsman Flights real?',
    answer:
      'Not yet. This is a demo, so all flights and prices are sample data and nothing can be purchased.',
  },
];

export default function Faq() {
  return (
    <section aria-labelledby='faq-title' className='container mb-12 mt-12'>
      <h2 id='faq-title' className='mb-3 text-lg font-medium text-ink'>
        Frequently asked questions
      </h2>
      {FAQS.map(({ question, answer }) => (
        <Accordion
          key={question}
          disableGutters
          elevation={0}
          square
          sx={{
            bgcolor: 'transparent',
            borderBottom: 1,
            borderColor: 'divider',
            '&::before': { display: 'none' },
          }}>
          <AccordionSummary expandIcon={<MdExpandMore className='text-xl' />}>
            <span className='text-sm font-medium text-ink'>{question}</span>
          </AccordionSummary>
          <AccordionDetails>
            <p className='text-sm leading-6 text-ink-muted'>{answer}</p>
          </AccordionDetails>
        </Accordion>
      ))}
    </section>
  );
}
