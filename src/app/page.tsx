"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="grid"
        cardStyle="glass-depth"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Projects",
          id: "#products",
        },
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Process",
          id: "#metrics",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="AME Home Mods"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Luxury Accessibility Solutions for Safer Independent Living"
      description="Premium home modifications, aged care solutions, and NDIS accessibility upgrades designed with safety, elegance, and comfort in mind."
      tag="Expert NDIS Providers"
      buttons={[
        {
          text: "Request Assessment",
          href: "#contact",
        },
        {
          text: "Explore Projects",
          href: "#products",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/luxury-modern-home-interior-with-accessi-1778502474503-e07d5e9e.png",
          imageAlt: "Luxury accessible home ramp",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/elderly-person-confidently-using-modern--1778502482934-b500da97.png",
          imageAlt: "Independent living bathroom",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/cinematic-shot-of-a-caregiver-and-elderl-1778502493496-82668124.png",
          imageAlt: "Compassionate care and support",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "NDIS",
        "My Aged Care",
        "CHSP",
        "SASH",
        "Australian Standards",
      ]}
      title="Trusted by Industry Leaders"
      description="We partner with and adhere to the highest industry standards for your peace of mind."
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Designed Around Independence",
        },
        {
          type: "image",
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/high-end-renovation-detail-craftsman-ins-1778502530157-7f49cf1f.png",
          alt: "Craftsmanship",
        },
      ]}
      buttons={[
        {
          text: "Learn More",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Premium Craftsmanship",
          description: "Elegant finishes that complement modern homes — not clinical-looking installations.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/luxury-accessible-bathroom-detail-walk-i-1778502538148-02f7b667.png",
          buttonIcon: "Award",
        },
        {
          title: "Compliance & Safety",
          description: "Every installation completed strictly to Australian Standards for maximum durability.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/elegantly-finished-accessible-entrance-h-1778502547472-bac9fa25.png",
          buttonIcon: "Shield",
        },
        {
          title: "Compassionate Care",
          description: "Professional installers who listen to your needs and treat your home with respect.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/accessible-kitchen-counter-with-luxury-m-1778502556236-5a661f8e.png",
          buttonIcon: "Heart",
        },
        {
          title: "Ongoing Support",
          description: "Reliable maintenance and care to ensure your independence lasts for years.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/premium-safety-flooring-for-accessibilit-1778502565636-a1a0522b.png",
          buttonIcon: "RefreshCw",
        },
      ]}
      title="Why Families Trust AME"
      description="We combine premium craftsmanship with genuine care to transform homes into safe sanctuaries."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Designer Grab Rails",
          price: "From $499",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/high-end-grab-rail-design-polished-gold--1778502574538-d2fced37.png",
        },
        {
          id: "p2",
          name: "Luxury Shower System",
          price: "From $1,299",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/minimalist-luxury-shower-seating-sleek-d-1778502582365-00ef729e.png",
        },
        {
          id: "p3",
          name: "Architectural Stair Lift",
          price: "From $4,500",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/architectural-stair-lift-modern-design-f-1778502591761-2eb53947.png",
        },
        {
          id: "p4",
          name: "Premium Bidet Fixture",
          price: "From $650",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/premium-bidet-shower-system-minimalist-h-1778502599889-9858afe3.png",
        },
        {
          id: "p5",
          name: "Ambient Safety Lighting",
          price: "From $350",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/accessible-home-lighting-solution-luxury-1778502608419-5e02481c.png",
        },
      ]}
      title="Luxury Accessibility Showcase"
      description="High-end solutions integrated seamlessly into your living space."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "500+",
          title: "Homes Modified",
          items: [
            "Successfully completed",
          ],
        },
        {
          id: "m2",
          value: "98%",
          title: "Client Satisfaction",
          items: [
            "Rated by families",
          ],
        },
        {
          id: "m3",
          value: "24h",
          title: "Fast Response",
          items: [
            "Emergency support",
          ],
        },
        {
          id: "m4",
          value: "10+",
          title: "Years Experience",
          items: [
            "Expertise you rely on",
          ],
        },
      ]}
      title="AME Home Mods by the Numbers"
      description="A legacy of trust, excellence, and safety for families across NSW."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Eleanor Rigby",
          date: "Jan 2024",
          title: "Safety Transformation",
          quote: "The rail is 100% safe and looks excellent too. Such a professional team.",
          tag: "Recommended",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/close-up-professional-portrait-of-a-seni-1778502671864-a3360776.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/a-comfortable-luxury-renovated-accessibl-1778502630620-a170797f.png",
        },
        {
          id: "t2",
          name: "James Smith",
          date: "Dec 2023",
          title: "Careful & Knowledgeable",
          quote: "Friendly, knowledgeable and professional. They really listened to our needs.",
          tag: "Expertise",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/close-up-professional-portrait-of-a-midd-1778502680239-e8df5963.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/a-spacious-airy-accessible-dining-area-l-1778502638388-313b88bf.png",
        },
        {
          id: "t3",
          name: "Margaret Brown",
          date: "Nov 2023",
          title: "Peace of Mind",
          quote: "We feel so much safer now. The modifications blend in so well with the home.",
          tag: "Reliable",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/close-up-professional-portrait-of-an-eld-1778502689135-50803e9b.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/a-sunlit-luxury-kitchen-accessible-desig-1778502645890-f20658bc.png",
        },
        {
          id: "t4",
          name: "David Wilson",
          date: "Oct 2023",
          title: "Excellent Craftsmanship",
          quote: "High quality installation and great attention to detail. Highly recommend.",
          tag: "Quality",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/close-up-professional-portrait-of-a-woma-1778502700465-0c99bd51.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/a-luxury-modern-living-room-with-wide-op-1778502655279-680a52d3.png",
        },
        {
          id: "t5",
          name: "Sarah Miller",
          date: "Sep 2023",
          title: "Life Changing",
          quote: "Independence restored beautifully. Thank you for the care and professionalism.",
          tag: "Professional",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/close-up-professional-portrait-of-an-eld-1778502709162-88e6d11f.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/beautiful-outdoor-deck-with-ramp-accessi-1778502664039-71f56c43.png",
        },
      ]}
      title="What Our Clients Say"
      description="We are proud to help families maintain independence with dignity."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How do I request a free assessment?",
          content: "Simply contact us through the form below or give us a call to book your in-home consultation.",
        },
        {
          id: "f2",
          title: "Are your installations NDIS compliant?",
          content: "Yes, we fully adhere to NDIS and Australian Standards to ensure your safety and compliance.",
        },
        {
          id: "f3",
          title: "How long do the modifications take?",
          content: "Timelines vary by project size, but we prioritize efficient, quality service with minimal disruption.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DZpvbayBkjFW0RaUUboZEDGcLp/a-modern-serene-home-modification-office-1778502716766-c3981186.png"
      title="Frequently Asked Questions"
      description="Understanding your journey to a safer, more accessible home."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in touch"
      title="Request Your Assessment"
      description="Start your journey toward safer, more independent living today."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#hero",
            },
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "Projects",
              href: "#products",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "NDIS Home Mods",
              href: "#contact",
            },
            {
              label: "Aged Care Upgrades",
              href: "#contact",
            },
            {
              label: "Stair Lifts",
              href: "#products",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 AME Home Mods."
      bottomRightText="Built with care."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
