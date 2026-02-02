import ServiceCard from "./ServiceCard";
import { 
  FileText, 
  Car, 
  Building2, 
  Heart, 
  GraduationCap, 
  Briefcase,
  Home,
  Plane
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Document Services",
    description: "Apply for passports, IDs, birth certificates, and other official documents.",
    icon: FileText,
    category: "Identity",
  },
  {
    title: "Vehicle Services",
    description: "Register vehicles, renew licenses, pay traffic fines, and more.",
    icon: Car,
    category: "Transport",
  },
  {
    title: "Business Services",
    description: "Start a business, get permits, and access commercial registrations.",
    icon: Building2,
    category: "Commerce",
  },
  {
    title: "Healthcare Services",
    description: "Book appointments, access medical records, and health insurance.",
    icon: Heart,
    category: "Health",
  },
  {
    title: "Education Services",
    description: "School registration, certificates, and educational programs.",
    icon: GraduationCap,
    category: "Education",
  },
  {
    title: "Employment Services",
    description: "Work permits, labor contracts, and job opportunities.",
    icon: Briefcase,
    category: "Work",
  },
  {
    title: "Housing Services",
    description: "Property registration, utilities, and housing applications.",
    icon: Home,
    category: "Property",
  },
  {
    title: "Travel Services",
    description: "Visa applications, travel permits, and entry requirements.",
    icon: Plane,
    category: "Travel",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Popular Services
          </h2>
          <p className="text-muted-foreground text-lg">
            Access the most commonly used government services quickly and easily. 
            Need help finding a service? Ask our AI Assistant.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ServiceCard {...service} />
            </div>
          ))}
        </div>

        <div className="text-center animate-fade-in-up" style={{ animationDelay: "400ms" }}>
          <Button variant="outline" size="lg" className="transition-transform duration-200 hover:scale-105">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
