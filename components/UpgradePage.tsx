
import React from 'react';
import { PRICING_PLANS } from '../constants';
import type { PricingPlan } from '../types';

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

const PricingCard: React.FC<{ plan: PricingPlan }> = ({ plan }) => (
    <div className={`relative p-8 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 h-full flex flex-col ${plan.isPopular ? 'border-cyan-400 shadow-2xl shadow-cyan-500/20' : ''}`}>
        {plan.isPopular && (
            <div className="absolute top-0 right-8 -translate-y-1/2 bg-cyan-500 text-gray-900 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                Most Popular
            </div>
        )}
        <div className="flex-grow">
            <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
            <p className="mt-4 text-4xl font-bold text-white">
                ${plan.price}<span className="text-lg font-medium text-gray-400">/mo</span>
            </p>
            <p className="mt-2 text-sm text-gray-400">Billed monthly.</p>

            <ul className="mt-8 space-y-4">
                {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                        <CheckIcon />
                        <span className="ml-3 text-gray-300">{feature}</span>
                    </li>
                ))}
            </ul>
        </div>

        <button
            onClick={() => alert(`Selected ${plan.name} plan!`)}
            className={`w-full mt-10 font-bold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 ${plan.isPopular ? 'bg-cyan-500 text-gray-900 hover:bg-cyan-400' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
            Choose Plan
        </button>
    </div>
);


const UpgradePage: React.FC = () => {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-white text-center mb-2">Choose Your Plan</h2>
                <p className="text-gray-400 text-center max-w-2xl mx-auto">Unlock your team's potential with a plan that fits your workflow. No hidden fees, cancel anytime.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                {PRICING_PLANS.map(plan => (
                    <PricingCard key={plan.id} plan={plan} />
                ))}
            </div>
        </div>
    );
};

export default UpgradePage;
