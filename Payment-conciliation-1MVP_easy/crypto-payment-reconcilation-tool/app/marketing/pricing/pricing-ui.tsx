'use client'

import Link from 'next/link';
import { ArrowBigRightIcon } from 'lucide-react';
import { useState } from 'react';

const plans = [
  {
  name: 'Free',
  description:
    'A great starting point for individuals, developers, and small businesses exploring automated Ethereum payment reconciliation. Monitor your wallet activity, track essential transactions, and experience the convenience of centralized payment tracking. Perfect for getting started with blockchain payment monitoring before scaling your operations.',
  monthly: 0,
  yearly: 0,
  features: [
    'Can make upto 2 workspaces with 5 wallets & 5 members each.',
    'Can monitor up to 50 transactions / month',
    'Single chain support (Ethereum).',
    'Access transaction history of up to 1 month.',
    'create simple payment invoices.',
    'Basic transaction details.',
    'Standard fiat value conversion.',
    'Limited analytics support.',
    'Basic notifications with no data export capabilities.'
  ],
  button: 'Already here !',
 },
  {
    name: 'Standard',
    description:
      'Perfect for startups, freelancers, and small businesses getting started with Ethereum payments. Automate your day-to-day payment reconciliation, monitor multiple wallets, and keep track of every transaction through a centralized dashboard. An ideal choice for businesses processing up to 500 transactions per month without the complexity of managing payments manually.',
    monthly: 999,
    yearly: 799,
    features: [ 
      'Gets an account verification blue tick icon.',
      'Can make upto 5 workspaces with 10 wallets & 15 members each.',
      'Can make up to 500 transactions / month',
      'Single chain support (Ethereum).',
      'create custom payment invoices.',
      'Access transaction history of upto last 5 months.',
      'Basic transaction classification details.',
      'Accurate fiat value conversion',
      'Basic analytics support.',
      'Notifications alterts with limited data export capabilities.'
    ],
    button: 'Get Started',
  },
  {
    name: 'Pro',
    description:
      'Built for growing businesses and e-commerce platforms with increasing Ethereum payment volumes. Go beyond basic reconciliation with real-time transaction tracking, advanced reconciliation capabilities, and automated payment status updates. Get better visibility into your payment operations, generate exportable financial reports, and handle up to 5,000 transactions per month with priority support.',
    monthly: 2499,
    yearly: 1999,
    popular: true,
    features: [
      'Can make upto 10 workspaces with 20 wallets & unlimited members each.',
      'Can make up to 5,000 transactions / month.',
      'Everything in Standard.',
      'Entire transaction history access.',
      'Full data export capabilites',
      'Fast wallet synchronization priority (Short polling interval).',
      'Advanced invoice reconciliation engine',
      'Real-time transaction tracking',
      'Automated payment status updates'
    ],
    button: 'Subscribe',
  },
  {
    name: 'Premium',
    description:
      'Designed for established businesses, high-volume merchants, and platforms that depend on reliable crypto payment infrastructure. Manage up to 25,000 transactions per month with advanced analytics, API integrations, webhooks, and customizable reconciliation rules. Collaborate with multiple team members, streamline complex payment workflows, and get dedicated support to keep your payment operations running efficiently as your business scales.',
    monthly: 5999,
    yearly: 4799,
    features: [
      'No limits on workspaces , wallets or members (Fair usage recommended).',
      'can make up to 25,000 transactions / month',
      'Everything in Pro',
      'Advanced analytics & insights',
      'Custom reconciliation rules',
      'Dedicated 24/7 customer support',
    ],
    button: 'Proceed',
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(false); // setting the yearly state...

  return (
    <section className="min-h-screen bg-[#f8fafc] font-rubik text-slate-900 px-5 py-20 sm:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold tracking-wide text-blue-600 mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            SIMPLE & TRANSPARENT PRICING
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900">
            Unlock powerfull feature.
            <span className="block text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500">
              Scale & reconcile faster.
            </span>
          </h1>
          <p className="mt-5 text-slate-500 text-md sm:text-lg leading-relaxed">
            Powerful crypto payment reconciliation built for modern businesses.
            Choose a plan that fits your transaction volume and grow without complexity.
          </p>
        </div>

        {/* Improved Billing Selector */}
        <div className="flex justify-center mb-14">
          <div className="bg-white border border-slate-200 shadow-sm rounded-full p-2 flex flex-col sm:flex-row items-center gap-3">
            <div className="flex items-center bg-slate-100 rounded-full p-1">
              <button
                onClick={() => setYearly(false)}
                aria-pressed={!yearly}
                className={`px-6 py-3 cursor-pointer rounded-full text-sm font-semibold transition-all duration-200 ${
                  !yearly
                    ? 'bg-black text-white shadow-sm'
                    : 'hover:bg-gray-200'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setYearly(true)}
                aria-pressed={yearly}
                className={`px-6 py-3 cursor-pointer rounded-full text-sm font-semibold transition-all duration-200 ${
                  yearly
                    ? 'bg-black text-white shadow-sm'
                    : 'hover:bg-gray-200'
                }`}
              >
                Yearly
              </button>
            </div>
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2">
              <span className="text-sm text-slate-500">
               By yearly plan
              </span>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 p-2 text-xs font-bold text-emerald-600">
                SAVE 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-7 bg-white transition-all duration-300 hover:-translate-y-2 ${
                plan.popular
                  ? 'border-2 border-blue-500 shadow-xl shadow-blue-100'
                  : 'border border-slate-200 shadow-sm hover:shadow-lg hover:border-slate-300'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-600 px-4 py-1.5 text-xs font-bold text-white shadow-md shadow-blue-200">
                  MOST POPULAR
                </div>
              )}

              {/* Plan Details */}
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {plan.name}
                </h2>

                <p className="text-sm text-slate-500 mt-2 min-h-15 leading-relaxed">
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mt-7">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold tracking-tight text-slate-900">
                    ₹{(yearly ? plan.yearly : plan.monthly).toLocaleString('en-IN')}
                  </span>

                  <span className="text-slate-400 text-sm mb-1">
                    / month
                  </span>
                </div>

                <p className="text-xs text-slate-400 mt-2">
                  {yearly
                    ? `₹${(plan.yearly * 12).toLocaleString('en-IN')} billed annually`
                    : 'Billed monthly'}
                </p>

                {yearly && (
                  <p className="text-xs font-semibold text-emerald-600 mt-1">
                    You save ₹{((plan.monthly - plan.yearly) * 12).toLocaleString('en-IN')} / year
                  </p>
                )}
              </div>

              {/* CTA */}
              {plan.name !== 'Free' && (
              <button
                className={`w-full flex items-center mt-5 justify-center gap-2 cursor-pointer hover:shadow-md py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  plan.popular
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-100'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                }`}
              >
                <span>{plan.button}</span>
                <ArrowBigRightIcon size={22} />
              </button>
              )}

              {/* Features */}
              <div className="border-t border-slate-100 mt-8 pt-7 flex-1">
                <p className="text-sm font-bold text-slate-800 mb-5">
                  What's included:
                </p>

                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <span className="flex items-center justify-center w-5 h-5 shrink-0 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold">
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Plan CTA */}     
        <div className="mt-20 text-center border border-slate-200 bg-white rounded-3xl p-9 sm:p-14 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-5 text-xl">
            ✦
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Need something beyond the plans?
          </h2>

          <p className="text-slate-500 mt-3 max-w-xl text-sm sm:text-md mx-auto leading-relaxed">
            Have specific requirements, need higher transaction limits, or have
            an idea that could make Paylume better ? I'm building Paylume to be
            flexible, scalable, and fully automated. Reach out directly, and
            let's explore how I can help.
          </p>

          <Link
            href="/marketing/contact"
            className="inline-flex items-center cursor-pointer gap-2 mt-7 px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all hover:shadow-md"
          >
            Talk to the Founder
            <span>→</span>
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-3 text-xs text-slate-400">
          <span>Secure payment infrastructure</span>
          <span className="hidden sm:block">•</span>
          <span>Transparent pricing</span>
          <span className="hidden sm:block">•</span>
          <span>Flexible subscription plans</span>
        </div>

      </div>
    </section>
  );
}
