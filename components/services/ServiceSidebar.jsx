// components/services/ServiceSidebar.jsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import { toSlug } from '@/lib/api';

export default function ServiceSidebar({ currentSlug, services: propServices }) {
  const pathname = usePathname();

  const { services: reduxServices = [], subServicesMap = {} } = useSelector(
    (state) => state.services || {}
  );

  const servicesList =
    propServices && propServices.length > 0 ? propServices : reduxServices;

  return (
    <nav className="bg-gray-50 rounded-xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200/80">
        <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
          Our Services
        </h4>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
          {servicesList.length}
        </span>
      </div>

      <ul className="space-y-1">
        {servicesList.map((service) => {
          const sSlug = service.slug || toSlug(service.name || service.title);
          const sName = service.name || service.title;
          const isActive = currentSlug === sSlug;

          const subItems =
            subServicesMap[sSlug] ||
            subServicesMap[sName] ||
            service.subItems ||
            [];

          return (
            <li key={sSlug}>
              <Link
                href={`/services/${sSlug}`}
                className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white font-semibold'
                    : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-700'
                }`}
              >
                {sName}
              </Link>

              {isActive && subItems.length > 0 && (
                <ul className="ml-3 mt-1.5 space-y-1 border-l-2 border-emerald-200 pl-3">
                  {subItems.map((sub) => {
                    const subName = sub.title || sub.name;
                    const subSlug = sub.slug || toSlug(subName);
                    const isSubActive =
                      pathname === `/services/${sSlug}/${subSlug}`;

                    return (
                      <li key={subSlug}>
                        <Link
                          href={`/services/${sSlug}/${subSlug}`}
                          className={`block px-2 py-1.5 rounded text-xs transition-colors ${
                            isSubActive
                              ? 'text-emerald-700 font-semibold bg-emerald-50'
                              : 'text-gray-500 hover:text-emerald-600'
                          }`}
                        >
                          {subName}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}