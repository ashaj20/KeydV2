import { Star } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      text: "Keyd Solutions helped us streamline our operations and improve customer satisfaction. Their expertise in management consulting was invaluable.",
      author: "Business Operations Manager",
      company: "Local Enterprise"
    },
    {
      text: "We were struggling with taking online payments, and Keyd Solutions stepped in. Their online payment solution transformed our business.",
      author: "E-commerce Director",
      company: "Retail Business"
    },
    {
      text: "Keyd Solutions developed and rolled out our B2C delivery application. They anticipated all our needs and ensured the team were fully trained to take the project over.",
      author: "Technology Lead",
      company: "Delivery Service"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600">
            Don't just take our word for it - hear from businesses we've helped transform
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-8">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-gray-700 mb-6 italic leading-relaxed">
                "{testimonial.text}"
              </blockquote>
              <div>
                <div className="font-semibold text-gray-900">{testimonial.author}</div>
                <div className="text-gray-600">{testimonial.company}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
