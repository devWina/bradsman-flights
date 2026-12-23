export default function Hero() {
  return (
    <section className='hero'>
      <img
        className='hero-image'
        src={`${process.env.PUBLIC_URL}/hero-illustration.svg`}
        alt=''
      />
      <h1 className='hero-title pb-6'>Flights</h1>
    </section>
  );
}
