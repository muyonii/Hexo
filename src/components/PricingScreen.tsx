import React from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface PricingScreenProps {
  onStartMapping: () => void;
}

export function PricingScreen({ onStartMapping }: PricingScreenProps) {
  const tiers = [
    {
      name: "Free tier",
      price: "$0",
      description: "Perfect for testing the waters and getting initial insights.",
      features: [
        "5 credits/month free",
        "Basic gap analysis",
        "Standard project recommendations",
        "Community support"
      ]
    },
    {
      name: "Quarterly",
      price: "$11.99",
      period: "/ 3 mo",
      description: "Everything you need to successfully transition into your target role.",
      subtitle: "7-day free trial",
      saveText: "Save $2.98 vs monthly",
      isPopular: true,
      features: [
        "Unlimited gap analysis",
        "Deep skill profiling",
        "Advanced blueprint generation",
        "Export to PDF",
        "Priority support"
      ]
    },
    {
      name: "Monthly",
      price: "$4.99",
      period: "/ mo",
      description: "Everything you need to successfully transition into your target role.",
      features: [
        "Unlimited gap analysis",
        "Deep skill profiling",
        "Advanced blueprint generation",
        "Export to PDF",
        "Priority support"
      ]
    }
  ];

  return (
    <div className="flex-grow w-full max-w-6xl mx-auto px-6 pt-4 pb-24 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold dark:text-purple-50 text-slate-800 mb-4 tracking-tight">
          Simple, transparent pricing
        </h2>
        <p className="dark:text-blue-100/70 text-slate-600 text-lg max-w-2xl mx-auto">
          Try the core value for free, then pay when you're hooked. No hidden fees or surprises.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        {tiers.map((tier, index) => {
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card relative flex flex-col rounded-3xl p-8 transition-all ${tier.isPopular ? 'border-2 border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.2)] dark:bg-purple-900/20 bg-white/80' : 'border border-purple-100 dark:border-purple-500/20 bg-white/60 dark:bg-purple-900/10'}`}
            >
              {tier.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  Recommended
                </div>
              )}
              
              <h3 className="text-xl font-bold dark:text-purple-100 text-slate-800 mb-2 font-sans">
                {tier.name}
              </h3>
              
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-bold dark:text-white text-slate-900">{tier.price}</span>
                {tier.period && (
                  <span className="text-sm font-medium dark:text-blue-100/60 text-slate-500">
                    {tier.period}
                  </span>
                )}
              </div>
              
              {tier.saveText && (
                <div className="mb-2">
                  <span className="inline-block bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs px-2 py-1 rounded-md font-bold tracking-wide">
                    {tier.saveText}
                  </span>
                </div>
              )}
              
              {tier.subtitle && (
                <p className="text-sm font-semibold text-purple-600 dark:text-purple-400 mb-4">
                  {tier.subtitle}
                </p>
              )}
              
              <p className="dark:text-blue-100/60 text-slate-600 text-sm font-sans mb-6">
                {tier.description}
              </p>
              
              <div className="flex-grow">
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex gap-3 text-sm dark:text-blue-100/80 text-slate-700">
                      <CheckCircle2 size={18} className="text-purple-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <button
                onClick={onStartMapping}
                className={`w-full py-3 rounded-xl font-bold transition-all transition-colors tracking-tight ${tier.isPopular ? 'bg-purple-600 text-white hover:bg-purple-700 shadow-md hover:shadow-lg' : 'bg-white/50 dark:bg-black/30 border border-purple-200 dark:border-purple-500/30 text-slate-800 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/40'}`}
              >
                Get Started
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
