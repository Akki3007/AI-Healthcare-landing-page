import { useEffect, useState } from "react";
import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Statistics from "../components/Statistics/Statistics";
import Services from "../components/Services/Services";
import Doctors from "../components/Doctors/Doctors";
import Testimonials from "../components/Testimonials/Testimonials";
import FAQ from "../components/FAQ/FAQ";
import ContactForm from "../components/Contact/ContactForm";
import Newsletter from "../components/Newsletter/Newsletter";
import Footer from "../components/Footer/Footer";
import Loader from "../components/Reusable/Loader";
import ErrorMessage from "../components/Reusable/ErrorMessage";
import { getLandingContent } from "../Services/apiService";

function LandingPage() {
    const [landingData, setLandingData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchLandingData = async () => {
            try {
                setLoading(true);
                const data = await getLandingContent();
                setLandingData(data);
            } catch (err) {
                console.error(err);
                setError("Failed to load landing page content");
            } finally {
                setLoading(false);
            }
        };
        fetchLandingData();
    }, []);

    const retryFetch = async () => {
        setLoading(true);
        setError("");
        try {
            const data = await getLandingContent();
            setLandingData(data);
        } catch {
            setError("Failed to load landing page content");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loader message="Loading AI Healthcare..." />;
    if (error) return <ErrorMessage message={error} onRetry={retryFetch} />;

    const getByType = (type) => landingData?.find((item) => item.type === type);
    const getAllByType = (type) => landingData?.filter((item) => item.type === type);

    const headerData = getByType("header");
    const heroData = getByType("hero");
    const aboutData = getByType("about");
    const statsData = getAllByType("stat");
    const servicesData = getAllByType("service");
    const doctorsData = getAllByType("doctor");
    const testimonialsData = getAllByType("testimonial");
    const faqsData = getAllByType("faq");
    const footerData = getByType("footer");

    return (
        <>
            <Header headerData={headerData} />
            <Hero heroData={heroData} />
            <About data={aboutData} />
            <Statistics stats={statsData} />
            <Services services={servicesData} />
            <Doctors doctors={doctorsData} />
            <Testimonials testimonials={testimonialsData} />
            <FAQ faqs={faqsData} />
            <ContactForm />
            <Newsletter />
            <Footer data={footerData} />
        </>
    );
}

export default LandingPage;