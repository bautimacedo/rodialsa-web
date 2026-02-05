import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { IdentitySection } from "@/components/sections/IdentitySection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AlliancesSection } from "@/components/sections/AlliancesSection";
import { FleetCatalog } from "@/components/sections/FleetCatalog";
import { CareersSection } from "@/components/sections/CareersSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Rodial S.A. | Servicios Hot Oil y Desparafinación - Neuquén, Vaca Muerta</title>
        <meta
          name="description"
          content="Servicios de desparafinación Hot Oil y fabricación de equipos petroleros en Neuquén y Vaca Muerta. +40 años en Centenario. Cotización y flota."
        />
        <meta
          name="keywords"
          content="Hot Oil Neuquén, desparafinación de pozos, servicios petroleros Vaca Muerta, equipos Hot Oil Centenario, Cuenca Neuquina, fabricación equipos petroleros Argentina, YPF, Pluspetrol, PAE"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://rodialsa.com" />

        {/* Open Graph */}
        <meta property="og:title" content="Rodial S.A. | Hot Oil y Desparafinación - Neuquén, Vaca Muerta" />
        <meta
          property="og:description"
          content="Servicios de desparafinación Hot Oil y fabricación de equipos petroleros. +40 años en Centenario, Neuquén. Flota y cotización."
        />
        <meta property="og:image" content="https://rodialsa.com/og-image.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://rodialsa.com" />
        <meta property="og:locale" content="es_AR" />
        <meta property="og:site_name" content="Rodial S.A." />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Rodial S.A.",
            description:
              "Empresa líder en servicios petroleros de desparafinación Hot Oil y fabricación de equipos especiales en la Cuenca Neuquina, Argentina.",
            url: "https://rodialsa.com",
            telephone: "+54-299-487-9373",
            email: "administracion@rodialsa.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "José Franzo 715, Lote V1",
              addressLocality: "Parque Industrial Centenario",
              addressRegion: "Neuquén",
              postalCode: "8309",
              addressCountry: "AR",
            },
            foundingDate: "1984",
            numberOfEmployees: {
              "@type": "QuantitativeValue",
              minValue: 50,
              maxValue: 100,
            },
            areaServed: {
              "@type": "GeoCircle",
              geoMidpoint: {
                "@type": "GeoCoordinates",
                latitude: -38.83,
                longitude: -68.13,
              },
              geoRadius: "500 km",
            },
            serviceType: [
              "Desparafinación Hot Oil",
              "Fabricación de Equipos Petroleros",
              "Mantenimiento Industrial",
            ],
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <IdentitySection />
          <ServicesSection />
          <AlliancesSection />
          <FleetCatalog />
          <CareersSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;