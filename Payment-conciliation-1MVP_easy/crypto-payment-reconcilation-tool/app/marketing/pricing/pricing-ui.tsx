'use client'

import React, { useState } from 'react';

const plans = [
  {
    name: 'Starter',
    description: 'Everything you need to start managing crypto payments efficiently.',
    monthly: 999,
    yearly: 799,
    features: [
      'Up to 500 transactions / month',
      'Multi-wallet monitoring',
      'Automated payment reconciliation',
      'Transaction history & reports',
      'Basic analytics dashboard',
      'Email support',
    ],
    button: 'Get Started',
  },
  {
    name: 'Professional',
    description: 'Advanced tools for growing businesses handling crypto payments.',
    monthly: 2499,
    yearly: 1999,
    popular: true,
    features: [
      'Up to 5,000 transactions / month',
      'Everything in Starter',
      'Advanced reconciliation engine',
      'Real-time transaction tracking',
      'Automated payment status updates',
      'Exportable financial reports',
      'Priority support',
    ],
    button: 'Start Free Trial',
  },
  {
    name: 'Business',
    description: 'Powerful reconciliation infrastructure for high-volume operations.',
    monthly: 5999,
    yearly: 4799,
    features: [
      'Up to 25,000 transactions / month',
      'Everything in Professional',
      'Advanced analytics & insights',
      'API access & webhooks',
      'Custom reconciliation rules',
      'Multiple team members',
      'Dedicated support',
    ],
    button: 'Choose Business',
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="min-h-screen bg-[#f8fafc] text-slate-900 px-5 py-20 sm:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold tracking-wide text-blue-600 mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            SIMPLE & TRANSPARENT PRICING
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-slate-900">
            Unlock powerfull feature.
            <span className="block text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500">
              Scale & reconcile faster.
            </span>
          </h1>

          <p className="mt-5 text-slate-500 text-base sm:text-lg leading-relaxed">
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
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                  !yearly
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setYearly(true)}
                aria-pressed={yearly}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                  yearly
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Yearly
              </button>
            </div>
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2">
              <span className="text-sm text-slate-500">
                Pay yearly
              </span>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-600">
                SAVE 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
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
              <div className="mt-7 mb-7">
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
              <button
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  plan.popular
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-100'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
              >
                {plan.button}
                <span className="ml-2">→</span>
              </button>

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

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Need a custom solution?
          </h2>

          <p className="text-slate-500 mt-3 max-w-xl mx-auto leading-relaxed">
            Handling larger transaction volumes or need custom reconciliation
            workflows? Let's build a solution around your business.
          </p>

          <a
            href="mailto:sales@yourdomain.com"
            className="inline-flex items-center gap-2 mt-7 px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all"
          >
            Contact Sales
            <span>→</span>
          </a>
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
