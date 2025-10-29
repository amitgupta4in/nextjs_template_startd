import React from 'react';

interface TenantData {
  _id: string;
  branding?: {
    businessName?: string;
    tagline?: string;
    logo?: string;
  };
  theme?: {
    primaryColor?: string;
    secondaryColor?: string;
    fontFamily?: string;
  };
  contact?: {
    phone?: string;
    email?: string;
    address?: string;
  };
  content?: {
    heroHeading?: string;
    heroSubheading?: string;
    heroDescription?: string;
    heroCtaPrimary?: string;
    heroCtaSecondary?: string;
    featuresHeading?: string;
    featuresSubheading?: string;
  };
  features?: Array<{
    id: string;
    title: string;
    description: string;
    icon?: string;
  }>;
  services?: Array<{
    id: string;
    name: string;
    description: string;
    pricing?: {
      price: string;
    };
  }>;
  pricingPlans?: Array<{
    id: string;
    name: string;
    description: string;
    price: string;
    period?: string;
    features: string[];
    popular?: boolean;
    buttonText?: string;
  }>;
  testimonials?: Array<{
    id: string;
    name: string;
    company?: string;
    text: string;
    avatar?: string;
    rating?: number;
  }>;
  social?: {
    twitter?: string;
    facebook?: string;
    linkedin?: string;
    github?: string;
  };
}

interface Props {
  tenant: TenantData;
}

export default function TemplatePage({ tenant }: Props) {
  const primaryColor = tenant.theme?.primaryColor || '#3B82F6';
  const secondaryColor = tenant.theme?.secondaryColor || '#1D4ED8';
  const businessName = tenant.branding?.businessName || 'Your Business';
  const tagline = tenant.branding?.tagline || 'Innovation at your fingertips';

  // Content
  const heroHeading = tenant.content?.heroHeading || `Welcome to ${businessName}`;
  const heroSubheading = tenant.content?.heroSubheading || tagline;
  const heroDescription = tenant.content?.heroDescription || 'Transform your business with our cutting-edge solutions.';
  const heroCtaPrimary = tenant.content?.heroCtaPrimary || 'Get Started';
  const heroCtaSecondary = tenant.content?.heroCtaSecondary || 'Learn More';

  const features = tenant.features || [
    { id: '1', title: 'Fast Performance', description: 'Lightning-fast load times' },
    { id: '2', title: 'Secure', description: 'Enterprise-grade security' },
    { id: '3', title: 'Scalable', description: 'Grows with your business' },
  ];

  const pricingPlans = tenant.pricingPlans || [
    {
      id: '1',
      name: 'Starter',
      description: 'Perfect for small teams',
      price: '$29',
      period: 'month',
      features: ['5 Users', '10GB Storage', 'Email Support'],
      buttonText: 'Get Started'
    },
    {
      id: '2',
      name: 'Professional',
      description: 'For growing businesses',
      price: '$99',
      period: 'month',
      features: ['25 Users', '100GB Storage', 'Priority Support', 'Advanced Features'],
      popular: true,
      buttonText: 'Get Started'
    },
    {
      id: '3',
      name: 'Enterprise',
      description: 'For large organizations',
      price: '$299',
      period: 'month',
      features: ['Unlimited Users', '1TB Storage', '24/7 Support', 'Custom Integrations'],
      buttonText: 'Contact Sales'
    }
  ];

  const testimonials = tenant.testimonials || [
    {
      id: '1',
      name: 'John Doe',
      company: 'Tech Corp',
      text: 'This product has transformed how we work!',
      rating: 5
    }
  ];

  return (
    <div style={{ fontFamily: tenant.theme?.fontFamily || 'Inter, sans-serif' }}>
      {/* Header */}
      <header style={{
        padding: '20px 40px',
        backgroundColor: '#fff',
        borderBottom: '1px solid #e5e7eb',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: '700', color: primaryColor }}>
            {businessName}
          </div>
          <nav style={{ display: 'flex', gap: '32px' }}>
            <a href="#features" style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}>Features</a>
            <a href="#pricing" style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}>Pricing</a>
            <a href="#contact" style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}>Contact</a>
          </nav>
          <div style={{ display: 'flex', gap: '16px' }}>
            <a href={`tel:${tenant.contact?.phone || ''}`} style={{
              padding: '10px 24px',
              backgroundColor: primaryColor,
              color: '#fff',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: '600'
            }}>
              {heroCtaPrimary}
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        padding: '100px 40px',
        background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
        color: '#fff',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '56px', fontWeight: '800', marginBottom: '24px', lineHeight: '1.1' }}>
            {heroHeading}
          </h1>
          <p style={{ fontSize: '24px', marginBottom: '16px', opacity: 0.9 }}>
            {heroSubheading}
          </p>
          <p style={{ fontSize: '18px', marginBottom: '48px', opacity: 0.8 }}>
            {heroDescription}
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <a href={`mailto:${tenant.contact?.email || ''}`} style={{
              padding: '16px 32px',
              backgroundColor: '#fff',
              color: primaryColor,
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: '18px'
            }}>
              {heroCtaPrimary}
            </a>
            <a href="#features" style={{
              padding: '16px 32px',
              backgroundColor: 'transparent',
              color: '#fff',
              border: '2px solid #fff',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: '18px'
            }}>
              {heroCtaSecondary}
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '100px 40px', backgroundColor: '#f9fafb' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '42px', fontWeight: '700', textAlign: 'center', marginBottom: '16px', color: '#111827' }}>
            {tenant.content?.featuresHeading || 'Powerful Features'}
          </h2>
          <p style={{ fontSize: '20px', textAlign: 'center', marginBottom: '64px', color: '#6b7280' }}>
            {tenant.content?.featuresSubheading || 'Everything you need to succeed'}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {features.map(feature => (
              <div key={feature.id} style={{
                padding: '32px',
                backgroundColor: '#fff',
                borderRadius: '12px',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                border: '1px solid #e5e7eb'
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '12px',
                  backgroundColor: `${primaryColor}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                  fontSize: '32px'
                }}>
                  {feature.icon || '✨'}
                </div>
                <h3 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '12px', color: '#111827' }}>
                  {feature.title}
                </h3>
                <p style={{ fontSize: '16px', color: '#6b7280', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{ padding: '100px 40px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '42px', fontWeight: '700', textAlign: 'center', marginBottom: '16px', color: '#111827' }}>
            {tenant.content?.pricingHeading || 'Simple, Transparent Pricing'}
          </h2>
          <p style={{ fontSize: '20px', textAlign: 'center', marginBottom: '64px', color: '#6b7280' }}>
            {tenant.content?.pricingSubheading || 'Choose the plan that\'s right for you'}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', maxWidth: '1100px', margin: '0 auto' }}>
            {pricingPlans.map(plan => (
              <div key={plan.id} style={{
                padding: '40px',
                backgroundColor: plan.popular ? primaryColor : '#fff',
                color: plan.popular ? '#fff' : '#111827',
                borderRadius: '16px',
                border: plan.popular ? 'none' : '2px solid #e5e7eb',
                boxShadow: plan.popular ? '0 20px 25px -5px rgba(0, 0, 0, 0.1)' : '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                position: 'relative',
                transform: plan.popular ? 'scale(1.05)' : 'scale(1)'
              }}>
                {plan.popular && (
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    padding: '4px 16px',
                    backgroundColor: secondaryColor,
                    color: '#fff',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    Most Popular
                  </div>
                )}
                <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>
                  {plan.name}
                </h3>
                <p style={{ fontSize: '16px', marginBottom: '24px', opacity: plan.popular ? 0.9 : 0.7 }}>
                  {plan.description}
                </p>
                <div style={{ marginBottom: '32px' }}>
                  <span style={{ fontSize: '48px', fontWeight: '800' }}>{plan.price}</span>
                  <span style={{ fontSize: '18px', opacity: 0.8 }}>/{plan.period || 'month'}</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '32px' }}>
                  {plan.features.map((feature, idx) => (
                    <li key={idx} style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href={`mailto:${tenant.contact?.email || ''}?subject=${plan.name} Plan`} style={{
                  display: 'block',
                  padding: '14px',
                  backgroundColor: plan.popular ? '#fff' : primaryColor,
                  color: plan.popular ? primaryColor : '#fff',
                  borderRadius: '8px',
                  textAlign: 'center',
                  textDecoration: 'none',
                  fontWeight: '700',
                  fontSize: '16px'
                }}>
                  {plan.buttonText || 'Get Started'}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section style={{ padding: '100px 40px', backgroundColor: '#f9fafb' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '42px', fontWeight: '700', textAlign: 'center', marginBottom: '16px', color: '#111827' }}>
              {tenant.content?.testimonialsHeading || 'What Our Customers Say'}
            </h2>
            <p style={{ fontSize: '20px', textAlign: 'center', marginBottom: '64px', color: '#6b7280' }}>
              {tenant.content?.testimonialsSubheading || 'Trusted by thousands worldwide'}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
              {testimonials.map(testimonial => (
                <div key={testimonial.id} style={{
                  padding: '32px',
                  backgroundColor: '#fff',
                  borderRadius: '12px',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                  <div style={{ marginBottom: '16px', color: '#fbbf24', fontSize: '20px' }}>
                    {'★'.repeat(testimonial.rating || 5)}
                  </div>
                  <p style={{ fontSize: '16px', color: '#4b5563', marginBottom: '24px', fontStyle: 'italic' }}>
                    "{testimonial.text}"
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {testimonial.avatar && (
                      <img src={testimonial.avatar} alt={testimonial.name} style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%'
                      }} />
                    )}
                    <div>
                      <div style={{ fontWeight: '600', color: '#111827' }}>{testimonial.name}</div>
                      {testimonial.company && (
                        <div style={{ fontSize: '14px', color: '#6b7280' }}>{testimonial.company}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section style={{
        padding: '100px 40px',
        background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
        color: '#fff',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '48px', fontWeight: '800', marginBottom: '24px' }}>
            {tenant.content?.ctaHeading || 'Ready to Get Started?'}
          </h2>
          <p style={{ fontSize: '20px', marginBottom: '48px', opacity: 0.9 }}>
            {tenant.content?.ctaSubheading || 'Join thousands of satisfied customers today'}
          </p>
          <a href={`mailto:${tenant.contact?.email || ''}`} style={{
            padding: '18px 48px',
            backgroundColor: '#fff',
            color: primaryColor,
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: '700',
            fontSize: '20px',
            display: 'inline-block'
          }}>
            {tenant.content?.ctaButtonText || 'Start Free Trial'}
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '60px 40px', backgroundColor: '#111827', color: '#fff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '48px', marginBottom: '48px' }}>
            <div>
              <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '16px' }}>{businessName}</h3>
              <p style={{ fontSize: '16px', opacity: 0.8, marginBottom: '24px' }}>
                {tenant.content?.footerText || 'Building amazing products for amazing people.'}
              </p>
              {tenant.social && (
                <div style={{ display: 'flex', gap: '16px' }}>
                  {tenant.social.twitter && (
                    <a href={tenant.social.twitter} style={{ color: '#fff', opacity: 0.8 }}>Twitter</a>
                  )}
                  {tenant.social.github && (
                    <a href={tenant.social.github} style={{ color: '#fff', opacity: 0.8 }}>GitHub</a>
                  )}
                  {tenant.social.linkedin && (
                    <a href={tenant.social.linkedin} style={{ color: '#fff', opacity: 0.8 }}>LinkedIn</a>
                  )}
                </div>
              )}
            </div>
            <div>
              <h4 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Contact</h4>
              <div style={{ fontSize: '16px', opacity: 0.8 }}>
                {tenant.contact?.email && <div style={{ marginBottom: '8px' }}>{tenant.contact.email}</div>}
                {tenant.contact?.phone && <div style={{ marginBottom: '8px' }}>{tenant.contact.phone}</div>}
                {tenant.contact?.address && <div>{tenant.contact.address}</div>}
              </div>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '32px', textAlign: 'center', fontSize: '14px', opacity: 0.8' }}>
            {tenant.content?.copyrightText || `© ${new Date().getFullYear()} ${businessName}. All rights reserved.`}
          </div>
        </div>
      </footer>
    </div>
  );
}
