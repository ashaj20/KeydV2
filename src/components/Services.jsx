import { Monitor, Users, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

const Services = () => {
  const services = [
    {
      icon: Monitor,
      title: "IT Solutions",
      description: "We provide comprehensive IT solutions to optimize your business operations and enhance your technological capabilities. Our expertise ensures seamless integration and efficient management of your IT infrastructure.",
      features: ["Network Management", "Cybersecurity", "Cloud Solutions", "Technical Support"]
    },
    {
      icon: Users,
      title: "Project Management",
      description: "Our project management services ensure successful delivery of your projects, on time and within budget. We employ proven methodologies to mitigate risks and maximize efficiency.",
      features: ["Strategic Planning", "Risk Management", "Team Coordination", "Quality Assurance"]
    },
    {
      icon: TrendingUp,
      title: "Business Strategy",
      description: "We offer strategic consulting services to help you develop and implement effective business strategies. Our insights drive growth, improve profitability, and ensure long-term success.",
      features: ["Market Analysis", "Growth Planning", "Process Optimization", "Performance Metrics"]
    }
  ]

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions designed to empower your business growth and technological advancement
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div key={index} className="bg-white rounded-lg border border-gray-200 p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-lg mb-6 mx-auto">
                  <IconComponent className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 text-center leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="text-center">
                  <Button 
                    variant="outline" 
                    className="border-green-600 text-green-600 hover:bg-green-50"
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
