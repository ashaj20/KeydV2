import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering Growth Through Smart Technology & Strategic Insight
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="lg:order-2">
            <img 
              src="/src/assets/keyd_solutions_logo.png" 
              alt="Keyd Solutions About Us" 
              className="rounded-lg shadow-lg mx-auto"
            />
          </div>
          <div className="lg:order-1">
            <p className="text-gray-700 mb-6 leading-relaxed">
              At Keydsolutions, we bring together the power of <strong>innovative IT solutions</strong> and <strong>strategic business consulting</strong> to help organizations grow, adapt, and thrive in a digital-first world. Whether you’re looking to build custom software, streamline operations, revamp your business strategy, or manage enterprise-level programs — we’re your trusted partner in transformation.
            </p>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Our Mission
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              To deliver intelligent, bespoke solutions that drive operational excellence, customer satisfaction, and sustainable business growth for clients across industries.
            </p>
            <p className className="text-gray-700 mb-6 leading-relaxed">
              Keydsolutions is a technology-driven consultancy with expertise across three core pillars:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li><strong>IT Services & Infrastructure</strong></li>
              <li><strong>Custom Software & Digital Products</strong></li>
              <li><strong>Business & Programme Management</strong></li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              We work with startups, SMEs, public sector bodies, and corporate enterprises — helping them bridge the gap between <strong>technology capabilities</strong> and <strong>business outcomes</strong>.
            </p>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Why Choose Us
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
              <p className="text-gray-700 font-semibold mb-2">✅ End-to-End Capability</p>
              <p className="text-gray-600 text-sm">From IT execution to business strategy, we cover every angle</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
              <p className="text-gray-700 font-semibold mb-2">✅ Tailored Delivery</p>
              <p className="text-gray-600 text-sm">No off-the-shelf fixes — we design around your real-world challenges</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
              <p className="text-gray-700 font-semibold mb-2">✅ Tech-Forward, Human-Led</p>
              <p className="text-gray-600 text-sm">Leveraging cutting-edge platforms like Odoo & Microsoft Dynamics, implemented with a human-first approach</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
              <p className="text-gray-700 font-semibold mb-2">✅ Proven Impact</p>
              <p className="text-gray-600 text-sm">We’ve helped clients launch products, recover failing projects, scale operations, and make smart investment decisions</p>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Our Values
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
              <p className="text-gray-700 font-semibold mb-2">Integrity</p>
              <p className="text-gray-600 text-sm">Honest assessments and ethical delivery</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
              <p className="text-gray-700 font-semibold mb-2">Partnership</p>
              <p className="text-gray-600 text-sm">We collaborate, not dictate</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
              <p className="text-gray-700 font-semibold mb-2">Excellence</p>
              <p className="text-gray-600 text-sm">High standards in both service and solution</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
              <p className="text-gray-700 font-semibold mb-2">Agility</p>
              <p className="text-gray-600 text-sm">We adapt with your business, not the other way around</p>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Meet The Team
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
              <img 
                src="https://via.placeholder.com/150" 
                alt="Abdiladiif Sayid" 
                className="rounded-full mx-auto mb-4"
              />
              <h4 className="font-semibold text-gray-900">Abdiladiif Sayid</h4>
              <p className="text-gray-600 text-sm">Co-Founder & CEO</p>
              <p className="text-gray-600 text-sm">Visionary leader with expertise in strategic management and business development.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
              <img 
                src="https://via.placeholder.com/150" 
                alt="Jama Jama" 
                className="rounded-full mx-auto mb-4"
              />
              <h4 className="font-semibold text-gray-900">Jama Jama</h4>
              <p className="text-gray-600 text-sm">Co-Founder & CTO</p>
              <p className="text-gray-600 text-sm">Operations expert focused on efficiency, project management, and client satisfaction.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
              <img 
                src="https://via.placeholder.com/150" 
                alt="Abdullahi Sinburo" 
                className="rounded-full mx-auto mb-4"
              />
              <h4 className="font-semibold text-gray-900">Abdullahi Sinburo</h4>
              <p className="text-gray-600 text-sm">Management Consultant</p>
              <p className="text-gray-600 text-sm">Specializes in organizational restructuring and performance improvement strategies.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
              <img 
                src="https://via.placeholder.com/150" 
                alt="Asha Jama" 
                className="rounded-full mx-auto mb-4"
              />
              <h4 className="font-semibold text-gray-900">Asha Jama</h4>
              <p className="text-gray-600 text-sm">IT Consultant</p>
              <p className="text-gray-600 text-sm">Expert in market analysis, competitive intelligence, and strategic planning.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

