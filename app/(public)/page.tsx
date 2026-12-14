import Hero from '@/components/landing/Hero'
import WhyUs from '@/components/landing/WhyUs'
import AboutUs from '@/components/landing/AboutUs'
import Faq from '@/components/landing/Faq'
export default function Page() {
    return (
        <main className={`container mx-auto mt-10`}>
            <Hero />
            <WhyUs />
            <AboutUs />
            <Faq />
        </main>
    )
}
