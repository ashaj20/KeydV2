import { Button } from '@/components/ui/button.jsx'
import { ArrowRight, Truck, CreditCard, Smartphone } from 'lucide-react'

const CaseStudies = () => {
  const caseStudies = [
    {
      icon: Truck,
      title: "Building Digital Foundations: B2C Delivery Platform",
      description: "Designed and launched a comprehensive B2C delivery solution, achieving on-time and on-budget project completion that significantly enhanced operational efficiency for a leading local business.",
      results: ["100% On-time delivery", "Enhanced efficiency", "Scalable platform"]
    },
    {
      icon: CreditCard,
      title: "Streamlining Transactions: Online Payment Solution",
      description: "Developed and strategically rolled out an innovative online payment solution (PayPoint), empowering five key clients to securely and efficiently process digital transactions across Somalia.",
      results: ["5 key clients onboarded", "Secure transactions", "Digital transformation"]
    },
    {
      icon: Smartphone,
      title: "Mobile-First Business Solutions",
      description: "Created comprehensive mobile applications that transformed how businesses interact with their customers, providing seamless user experiences and robust backend systems.",
      results: ["Mobile optimization", "User engagement", "Business growth"]
    }
  ]

  return (
    <section id="case-studies" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results for real businesses. See how we've helped companies transform and grow.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {caseStudies.map((study, index) => {
            const IconComponent = study.icon
            return (
              <div key={index} className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-lg mb-6">
                  <IconComponent className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {study.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {study.description}
                </p>
                <div className="space-y-2">
                  {study.results.map((result, resultIndex) => (
                    <div key={resultIndex} className="flex items-center text-green-700">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                      {result}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Want to see more?
          </h3>
          <p className="text-gray-600 mb-6">
            Explore our comprehensive case studies to discover how Keyd Solutions can drive success for your business.
          </p>
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            View All Case Studies
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CaseStudies
