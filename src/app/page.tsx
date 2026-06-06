"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Code, Cog, Lightbulb, LineChart, Paintbrush, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="large"
        background="grid"
        cardStyle="soft-shadow"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Tools",
          id: "products",
        },
        {
          name: "Metrics",
          id: "metrics",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/symmetry-background-design_1040-1119.jpg"
      logoAlt="AI Navigator Logo"
      brandName="AI Navigator"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "downward-rays-animated-grid",
      }}
      title="Discover the Future of AI with Ease"
      description="Explore a curated directory of the most innovative AI tools across every domain. Your ultimate resource for cutting-edge artificial intelligence."
      testimonials={[
        {
          name: "Alex Chen",
          handle: "@alex_ai_enthusiast",
          testimonial: "This platform is an indispensable guide to the vast world of AI tools. Absolutely brilliant!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/engineer-working-energy-innovations_23-2148820131.jpg",
          imageAlt: "Alex Chen",
        },
        {
          name: "Maya Singh",
          handle: "@maya_innovates",
          testimonial: "Finding the right AI tool used to be a challenge. AI Navigator makes it effortless and insightful.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-busy-confident-young-brunette-woman-designer-ripped-jeans-working-new-art-project-making-drawings-sketches-tablet-beautiful-female-artist-absorbed-with-her-creative-work_273609-341.jpg",
          imageAlt: "Maya Singh",
        },
        {
          name: "Ben Carter",
          handle: "@ben_techwiz",
          testimonial: "The best AI tool directory out there, constantly updated with the latest and most useful innovations.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-mature-male-browsing-tablet_23-2148673426.jpg",
          imageAlt: "Ben Carter",
        },
        {
          name: "Sarah Lee",
          handle: "@sarah_datasci",
          testimonial: "A must-have resource for anyone in data science or developing AI solutions. Highly recommended!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/coworkers-solving-tasks-laptop-tablet-running-ai-software_482257-90874.jpg",
          imageAlt: "Sarah Lee",
        },
        {
          name: "David Kim",
          handle: "@david_digital",
          testimonial: "I rely on AI Navigator to stay ahead. It's truly comprehensive and easy to navigate.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/robot-working-as-librarian-instead-humans_23-2150912051.jpg",
          imageAlt: "David Kim",
        },
      ]}
      tag="AI Tools & Solutions"
      buttons={[
        {
          text: "Explore Tools",
          href: "#products",
        },
        {
          text: "Submit Your Tool",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-business-man-posing-with-crossed-arms_23-2149206526.jpg",
          alt: "User avatar 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiley-tattoo-artist-indoors-side-view_23-2149445974.jpg",
          alt: "User avatar 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-confident-entrepreneur-standing-office-looking-camera_637285-2744.jpg",
          alt: "User avatar 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-viewer-changing-channels-television-set-with-remote-control_482257-92306.jpg",
          alt: "User avatar 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/businessman-solving-startup-problems-with-laptop-archived-documents-looking-annual-statistics-report-find-issue-young-analyst-reviewing-papers-executive-strategy-plan_482257-65811.jpg",
          alt: "Businessman solving startup problems with laptop",
        },
      ]}
      avatarText="Trusted by 10,000+ Innovators"
      imageSrc="http://img.b2bpic.net/free-photo/artificial-intelligence-enabling-computers-replicate-human-brain-functioning-machine-learning-algorithms-used-computational-operations-based-data-pattern-recognition-3d-render-animation_482257-66074.jpg?_wi=1"
      imageAlt="Futuristic AI tools dashboard"
      mediaAnimation="slide-up"
      tagIcon={Lightbulb}
      marqueeItems={[
        {
          type: "text-icon",
          text: "Generative AI",
          icon: Sparkles,
        },
        {
          type: "text-icon",
          text: "Data Analytics",
          icon: LineChart,
        },
        {
          type: "text-icon",
          text: "Coding Assistants",
          icon: Code,
        },
        {
          type: "text-icon",
          text: "Automation",
          icon: Cog,
        },
        {
          type: "text-icon",
          text: "Creative Design",
          icon: Paintbrush,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Mission"
      title="Simplifying AI Discovery for Everyone"
      description="AI Navigator is dedicated to creating the most comprehensive and user-friendly directory of Artificial Intelligence tools. We empower developers, businesses, and enthusiasts to find, compare, and leverage the power of AI."
      subdescription="Our platform goes beyond just listings; we provide insights, reviews, and categories to help you navigate the rapidly evolving AI landscape and harness its potential."
      icon={Code}
      imageSrc="http://img.b2bpic.net/free-photo/business-network-background-connecting-dots-technology-design_53876-160270.jpg"
      imageAlt="Abstract AI intelligence network"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Generative AI Suite",
          description: "Unleash creativity with tools for generating text, images, and music. From drafting compelling copy to creating stunning visuals, our generative AI partners redefine digital creation.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/blog-like-macbook-community-your-marketing_1421-366.jpg",
            imageAlt: "AI content generation app",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/modern-smartphone-with-live-abstract-wallpaper-coming-out-screen_23-2151033643.jpg",
            imageAlt: "AI image generation app",
          },
          imageSrc: "http://img.b2bpic.net/free-vector/symmetry-background-design_1040-1119.jpg",
          imageAlt: "AI content generator app screenshot",
        },
        {
          title: "AI for Developers",
          description: "Accelerate development cycles with AI code assistants, debugging tools, and platform integrations. Streamline your workflow and innovate faster with intelligent coding solutions.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/person-using-smartphone-his-automated-home_23-2149036911.jpg",
            imageAlt: "AI code assistant app",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/incoming-call-screen-from-sale-close-up_169016-43183.jpg",
            imageAlt: "AI data analysis app",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/artificial-intelligence-enabling-computers-replicate-human-brain-functioning-machine-learning-algorithms-used-computational-operations-based-data-pattern-recognition-3d-render-animation_482257-66074.jpg?_wi=2",
          imageAlt: "AI content generator app screenshot",
        },
        {
          title: "Intelligent Automation",
          description: "Automate complex tasks, enhance data analysis, and optimize operations across your business. Our featured AI tools bring efficiency and precision to every aspect of your enterprise.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/realistic-phone-studio-social-media-concept_23-2151459583.jpg",
            imageAlt: "AI voice assistant app",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/african-american-investment-expert-works-home-analyzing-financial-statistics_482257-120570.jpg",
            imageAlt: "AI video editing app",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-business-man-posing-with-crossed-arms_23-2149206526.jpg",
          imageAlt: "AI content generator app screenshot",
        },
      ]}
      showStepNumbers={true}
      title="Core Categories of AI Innovation"
      description="Discover a diverse range of AI tools categorized to help you quickly find solutions for your specific needs."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "ai-writer-pro",
          name: "AI Writer Pro",
          price: "Free Trial",
          imageSrc: "http://img.b2bpic.net/free-vector/artificial-intelligence-elements-collection_23-2147876467.jpg",
          imageAlt: "Icon for AI Writer Pro",
        },
        {
          id: "image-studio-ai",
          name: "Image Studio AI",
          price: "$19/month",
          imageSrc: "http://img.b2bpic.net/free-vector/design-artwork-logo-template_23-2149507441.jpg",
          imageAlt: "Icon for Image Studio AI",
        },
        {
          id: "video-edit-genie",
          name: "Video Edit Genie",
          price: "$29/month",
          imageSrc: "http://img.b2bpic.net/free-vector/creative-video-production-25-line-filled-icon-pack-such-as-movie-star-celebrity-sd-card-vintage-output-device_1142-26485.jpg",
          imageAlt: "Icon for Video Edit Genie",
        },
        {
          id: "code-sensei",
          name: "Code Sensei",
          price: "Free Tier",
          imageSrc: "http://img.b2bpic.net/free-photo/schoolgirl-studies-online-home-school-education-online_169016-61794.jpg",
          imageAlt: "Icon for Code Sensei",
        },
        {
          id: "data-insight-hub",
          name: "Data Insight Hub",
          price: "$49/month",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=0vs8hf",
          imageAlt: "Icon for Data Insight Hub",
        },
        {
          id: "ad-master-ai",
          name: "Ad Master AI",
          price: "$39/month",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=c4y34d",
          imageAlt: "Icon for Ad Master AI",
        },
      ]}
      title="Explore Our Diverse AI Tools"
      description="Browse our hand-picked selection of AI tools, covering everything from content creation to advanced analytics."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Impact & Growth"
      tag="Driving AI Forward"
      metrics={[
        {
          id: "1",
          value: "250+",
          description: "Active AI Tools Listed",
        },
        {
          id: "2",
          value: "50K+",
          description: "Monthly Engaged Users",
        },
        {
          id: "3",
          value: "1.5M+",
          description: "Tools Explored Annually",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Jordan P.",
          handle: "@jordanp_tech",
          testimonial: "AI Navigator has revolutionized how I discover new tools. It's incredibly well-organized and truly a time-saver!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/executive-manager-discussing-sales-growth-plan-videocall_482257-84172.jpg",
          imageAlt: "Jordan P.",
        },
        {
          id: "2",
          name: "Chloe M.",
          handle: "@chloe_innovation",
          testimonial: "The breadth of AI tools listed is astounding. I've found so many valuable resources I wouldn't have otherwise.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/male-painter-studio-using-watercolor-his-art_23-2150213615.jpg",
          imageAlt: "Chloe M.",
        },
        {
          id: "3",
          name: "Marcus L.",
          handle: "@marcus_data",
          testimonial: "As a data scientist, I appreciate the detailed categorization and honest reviews. Top-tier resource!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-working-late-office_23-2148991380.jpg",
          imageAlt: "Marcus L.",
        },
        {
          id: "4",
          name: "Samantha R.",
          handle: "@samantha_ai",
          testimonial: "My go-to for all things AI. The UI is fantastic, and the tools are always relevant and up-to-date.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/office-workers-using-finance-graphs_23-2150408713.jpg",
          imageAlt: "Samantha R.",
        },
        {
          id: "5",
          name: "Daniel K.",
          handle: "@daniel_dev",
          testimonial: "This platform is essential for developers. It helps me integrate the best AI APIs into my projects seamlessly.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-wearing-headphones-looking-laptop_23-2148397111.jpg",
          imageAlt: "Daniel K.",
        },
      ]}
      showRating={true}
      title="What Our Community Says"
      description="Hear from users who are transforming their work and lives with the AI tools discovered through our platform."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "How often is the AI tool directory updated?",
          content: "Our directory is continuously updated by a dedicated team of AI enthusiasts and experts. New tools are added weekly, and existing listings are reviewed regularly to ensure accuracy and relevance.",
        },
        {
          id: "faq-2",
          title: "Can I submit my own AI tool to be listed?",
          content: "Absolutely! We welcome submissions from AI tool developers. Please use the 'Submit Your Tool' link in the navigation or contact section to provide details about your innovative AI solution.",
        },
        {
          id: "faq-3",
          title: "Is AI Navigator free to use?",
          content: "Yes, browsing and discovering AI tools on AI Navigator is completely free for all users. We aim to make AI accessible to everyone.",
        },
        {
          id: "faq-4",
          title: "How do you categorize AI tools?",
          content: "Our tools are categorized by function (e.g., Generative AI, Data Analysis, Development), industry application, and technology type. This ensures you can easily filter and find exactly what you need.",
        },
        {
          id: "faq-5",
          title: "Do you offer reviews or ratings for the tools?",
          content: "Yes, many of our tool listings include user reviews and community ratings to help you make informed decisions. We encourage users to share their experiences to benefit others.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to the most common questions about AI Navigator and the world of artificial intelligence tools."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "animated-grid",
      }}
      tag="Get in Touch"
      title="Connect with AI Navigator"
      description="Have questions, feedback, or want to suggest a new AI tool? Reach out to our team – we'd love to hear from you!"
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-futuristic-romantic-couple_23-2151111308.jpg"
      imageAlt="Futuristic digital handshake"
      mediaAnimation="slide-up"
      inputPlaceholder="Your Email Address"
      buttonText="Send Message"
      termsText="By submitting this form, you agree to our Privacy Policy and Terms of Service."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoSrc="http://img.b2bpic.net/free-vector/symmetry-background-design_1040-1119.jpg"
      logoAlt="AI Navigator Logo"
      logoText="AI Navigator"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
