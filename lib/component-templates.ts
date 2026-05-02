export interface ComponentTemplate {
  id: string
  name: string
  category: string
  description: string
  code: string
}

export const COMPONENT_TEMPLATES: ComponentTemplate[] = [
  {
    id: 'button-primary',
    name: 'Primary Button',
    category: 'Buttons',
    description: 'A standard primary action button with hover effects',
    code: `export default function PrimaryButton() {
  return (
    <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md">
      Click Me
    </button>
  )
}`,
  },
  {
    id: 'button-secondary',
    name: 'Secondary Button',
    category: 'Buttons',
    description: 'A secondary action button with outline style',
    code: `export default function SecondaryButton() {
  return (
    <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-colors">
      Learn More
    </button>
  )
}`,
  },
  {
    id: 'card-basic',
    name: 'Basic Card',
    category: 'Cards',
    description: 'A simple card component with title and description',
    code: `export default function BasicCard() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-sm">
      <h3 className="text-lg font-semibold mb-2">Card Title</h3>
      <p className="text-gray-600 text-sm">
        This is a basic card component with a title and description.
      </p>
      <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
        Learn More
      </button>
    </div>
  )
}`,
  },
  {
    id: 'card-product',
    name: 'Product Card',
    category: 'Cards',
    description: 'A card for displaying products with image and price',
    code: `export default function ProductCard() {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden max-w-sm">
      <div className="bg-gray-300 h-48 flex items-center justify-center">
        <span className="text-gray-500">Product Image</span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">Product Name</h3>
        <p className="text-gray-600 text-sm mb-4">Product description goes here</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-blue-600">$99.99</span>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'nav-simple',
    name: 'Simple Navigation',
    category: 'Navigation',
    description: 'A simple horizontal navigation bar',
    code: `export default function SimpleNav() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-xl font-bold text-blue-600">Logo</div>
        <ul className="flex gap-6">
          <li><a href="#" className="text-gray-700 hover:text-blue-600">Home</a></li>
          <li><a href="#" className="text-gray-700 hover:text-blue-600">About</a></li>
          <li><a href="#" className="text-gray-700 hover:text-blue-600">Services</a></li>
          <li><a href="#" className="text-gray-700 hover:text-blue-600">Contact</a></li>
        </ul>
      </div>
    </nav>
  )
}`,
  },
  {
    id: 'form-login',
    name: 'Login Form',
    category: 'Forms',
    description: 'A complete login form with email and password',
    code: `export default function LoginForm() {
  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">Login</h2>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="your@email.com" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="••••••••" />
        </div>
        <button type="submit" className="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700">
          Sign In
        </button>
      </form>
    </div>
  )
}`,
  },
  {
    id: 'hero-section',
    name: 'Hero Section',
    category: 'Sections',
    description: 'A full-width hero section with background and CTA',
    code: `export default function HeroSection() {
  return (
    <div className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to Our Platform</h1>
        <p className="text-xl mb-8 text-blue-100">Build amazing web experiences with our tools</p>
        <div className="flex gap-4 justify-center">
          <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100">
            Get Started
          </button>
          <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10">
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'testimonial',
    name: 'Testimonial Card',
    category: 'Sections',
    description: 'A testimonial card with user quote and avatar',
    code: `export default function TestimonialCard() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-md">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-gray-300 rounded-full mr-4"></div>
        <div>
          <h4 className="font-semibold">John Doe</h4>
          <p className="text-sm text-gray-600">Product Manager</p>
        </div>
      </div>
      <p className="text-gray-700 italic mb-2">"This product changed how we work. Highly recommended!"</p>
      <div className="flex text-yellow-400">★★★★★</div>
    </div>
  )
}`,
  },
  {
    id: 'feature-grid',
    name: 'Feature Grid',
    category: 'Sections',
    description: 'A grid of feature cards with icons',
    code: `export default function FeatureGrid() {
  const features = [
    { title: 'Fast', desc: 'Lightning quick performance' },
    { title: 'Secure', desc: 'Enterprise-grade security' },
    { title: 'Scalable', desc: 'Grows with your business' },
  ]
  return (
    <div className="grid md:grid-cols-3 gap-6 p-8">
      {features.map((f, i) => (
        <div key={i} className="p-6 bg-white rounded-lg shadow-md text-center">
          <div className="text-4xl mb-2">⭐</div>
          <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
          <p className="text-gray-600 text-sm">{f.desc}</p>
        </div>
      ))}
    </div>
  )
}`,
  },
]
