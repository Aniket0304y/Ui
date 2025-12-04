import Head from 'next/head'
import Nav from '../components/Nav'
import HeroPremium from '../components/HeroPremium'
import FeaturesPremium from '../components/FeaturesPremium'
import Pricing from '../components/Pricing'
import TestimonialsPremium from '../components/TestimonialsPremium'
import ContactPremium from '../components/ContactPremium'
import FooterPremium from '../components/FooterPremium'



export default function Home(){
  return (
    <>
      <Head>
        <title>AutobotWA — Focused Workflows</title>
        <meta name="description" content="AutobotWA — Linear-style premium landing built with Next.js, Tailwind, Framer Motion" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main>
        <Nav />
        <HeroPremium />
        <FeaturesPremium />
        <Pricing />
        <TestimonialsPremium />
        <ContactPremium />
        <FooterPremium />
      </main>
    </>
  )
}
