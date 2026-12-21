'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Phone,
  Truck,
  Mail,
  Search,
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartCount, showCart } from '@/redux/actions/cartActions';
import { fetchProducts, filterByCategory, filterBySubCategory } from '@/redux/actions/productActions';
import { fetchAllServices } from '@/redux/actions/serviceActions';
import { apiFetch, toSlug } from '@/lib/api';
import SearchModal from '@/components/SearchModal';
import MapleLogo from '@/components/MapleLogo';

const AREAS_NAV_LABEL = 'AREAS WE SERVE';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();

  const cartCount = useSelector(selectCartCount);

  const {
    categories: productCategories = [],
    subCategoriesMap: productSubMap = {},
    isLoaded: productsLoaded,
    loading: productsLoading,
  } = useSelector((state) => state.products || {});

  const servicesState = useSelector((state) => state.services || {});
  const serviceCategories = servicesState.serviceCategories || servicesState.services || [];
  const subServicesMap = servicesState.subServicesMap || {};
  const servicesLoading = Boolean(servicesState.loading);
  const servicesLoaded = Boolean(servicesState.isLoaded) || serviceCategories.length > 0;

  const [areasList, setAreasList] = useState([]);
  const [areasLoading, setAreasLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const hasFetchedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      if (!productsLoaded && !productsLoading) {
        dispatch(fetchProducts());
      }
      if (!servicesLoaded && !servicesLoading) {
        dispatch(fetchAllServices());
      }
    }
  }, [dispatch, productsLoaded, productsLoading, servicesLoaded, servicesLoading]);

  useEffect(() => {
    let isMounted = true;
    setAreasLoading(true);
    apiFetch('/areas')
      .then((res) => {
        if (!isMounted) return;
        const list = res?.data?.areaList || res?.data?.areas || res?.areas || res?.areaList || [];
        setAreasList(list);
      })
      .catch(() => {
        if (isMounted) setAreasList([]);
      })
      .finally(() => {
        if (isMounted) setAreasLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
    setActiveCategory(null);
    setMobileSubmenu(null);
  }, [pathname]);

  const closeDropdown = () => {
    setActiveDropdown(null);
    setActiveCategory(null);
  };

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  const navLinkClass = (active) =>
    `block px-3 py-2 text-[13px] font-semibold tracking-wide transition-colors uppercase ${
      active ? 'text-emerald-800' : 'text-slate-700 hover:text-emerald-800'
    }`;

  const dynamicProductsMenu = useMemo(
    () => ({
      label: 'PRODUCTS',
      href: '/products',
      categories: productCategories.map((cat) => ({
        name: cat,
        slug: toSlug(cat),
        subItems: (productSubMap[cat] || []).map((sub) => ({
          name: sub,
          slug: toSlug(sub),
        })),
      })),
    }),
    [productCategories, productSubMap]
  );

  const dynamicServicesMenu = useMemo(
    () => ({
      label: 'SERVICES',
      href: '/services',
      categories: serviceCategories.map((srv) => {
        const srvName = srv.title || srv.name;
        const srvSlug = srv.slug || toSlug(srvName);
        const liveSubs = subServicesMap[srvSlug] || subServicesMap[srvName] || srv.subItems || [];

        return {
          name: srvName,
          slug: srvSlug,
          subItems: liveSubs
            .map((sub) => {
              const subName = typeof sub === 'string' ? sub : sub.title || sub.name || '';
              return {
                name: subName,
                slug: typeof sub === 'string' ? toSlug(sub) : sub.slug || toSlug(subName),
              };
            })
            .filter((sub) => sub.name && sub.slug),
        };
      }),
    }),
    [serviceCategories, subServicesMap]
  );

  const handleCategoryClick = (e, key, cat) => {
    e.preventDefault();
    closeDropdown();

    if (key === 'products') {
      dispatch(filterByCategory(cat.name));
      router.push(`/products?category=${toSlug(cat.name)}`);
    } else {
      router.push(`/services/${cat.slug}`);
    }
  };

  const handleSubCategoryClick = (e, key, cat, sub) => {
    e.preventDefault();
    closeDropdown();

    if (key === 'products') {
      dispatch(filterByCategory(cat.name));
      dispatch(filterBySubCategory(sub.name));
      router.push(`/products?category=${toSlug(cat.name)}&subCategory=${toSlug(sub.name)}`);
    } else {
      router.push(`/services/${cat.slug}/${sub.slug}`);
    }
  };

  const renderCategoryDropdown = (menu, key) => {
    const isService = key === 'services';

    return (
      <div
        className="relative"
        onMouseEnter={() => setActiveDropdown(key)}
        onMouseLeave={closeDropdown}
      >
        <Link href={menu.href} className={navLinkClass(isActive(menu.href))}>
          {menu.label}
        </Link>

        {activeDropdown === key && (
          <div className="absolute top-full left-0 pt-2 z-50">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 py-2.5 w-[280px]">
              <div className="px-4 py-1.5 mb-1 border-b border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                  {isService ? 'Service Categories' : 'Product Directory'}
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold">
                  {menu.categories.length}
                </span>
              </div>

              {menu.categories.length === 0 ? (
                <div className="px-4 py-3 text-[11px] italic text-slate-400">Loading live catalog…</div>
              ) : (
                menu.categories.map((cat) => {
                  const hasSub = cat.subItems && cat.subItems.length > 0;
                  const isCatActive = activeCategory === cat.slug;

                  return (
                    <div
                      key={cat.slug}
                      className="relative"
                      onMouseEnter={() => setActiveCategory(cat.slug)}
                      onMouseLeave={() => setActiveCategory(null)}
                    >
                      <button
                        type="button"
                        onClick={(e) => handleCategoryClick(e, key, cat)}
                        className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors text-left ${
                          isCatActive
                            ? 'bg-emerald-50 text-emerald-900 font-bold'
                            : 'text-slate-700 hover:bg-emerald-50/60 hover:text-emerald-900'
                        }`}
                      >
                        <span className="line-clamp-1">{cat.name}</span>
                        {hasSub && (
                          <ChevronRight
                            size={13}
                            className={`transition-transform flex-shrink-0 ${
                              isCatActive ? 'text-emerald-800 translate-x-0.5' : 'text-slate-400'
                            }`}
                          />
                        )}
                      </button>

                      {hasSub && isCatActive && (
                        <div className="absolute left-full top-0 pl-2">
                          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 py-2.5 w-[280px] max-h-[75vh] overflow-y-auto">
                            <div className="px-4 py-1.5 mb-1 border-b border-slate-100">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                {cat.name} {isService ? 'Packages' : 'Types'}
                              </span>
                            </div>
                            {cat.subItems.map((sub) => (
                              <button
                                type="button"
                                key={sub.slug}
                                onClick={(e) => handleSubCategoryClick(e, key, cat, sub)}
                                className="w-full text-left block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 transition-colors"
                              >
                                {sub.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}

              <div className="pt-2 mt-1 border-t border-slate-100 px-3">
                <Link
                  href={menu.href}
                  className="flex items-center justify-between px-3 py-1.5 rounded-lg text-[11px] font-bold text-emerald-800 hover:bg-emerald-50 transition"
                >
                  <span>{isService ? 'All Services & Packages' : 'View Full Catalog'}</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="w-full sticky top-0 z-[999]">
      <div className="bg-[#1b3d24] text-white text-xs py-1.5 px-8 sm:px-12 lg:px-20 xl:px-28">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="tel:+971586453671"
              className="flex items-center gap-1.5 hover:text-white/80 transition-colors"
            >
              <Phone size={11} />
              <span className="hidden sm:inline">+971 58 645 3671</span>
            </a>
            <span className="hidden md:flex items-center gap-1.5">
              <Truck size={11} />
              Free Specimen Acclimatization & Consultation in Dubai & Abu Dhabi
            </span>
          </div>
          <a
            href="mailto:info@themaplelandscaping.com"
            className="flex items-center gap-1.5 hover:text-white/80 transition-colors"
          >
            <Mail size={11} />
            <span className="hidden sm:inline">info@themaplelandscaping.com</span>
          </a>
        </div>
      </div>

      <nav
        className={`bg-white px-8 sm:px-12 lg:px-20 xl:px-28 transition-shadow duration-300 ${
          scrolled ? 'shadow-lg' : 'shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between h-16 md:h-[76px]">
          <MapleLogo variant="horizontal" />

          <div className="hidden lg:flex items-center gap-1">
            <Link href="/" className={navLinkClass(isActive('/'))}>
              HOME
            </Link>

            {renderCategoryDropdown(dynamicProductsMenu, 'products')}
            {renderCategoryDropdown(dynamicServicesMenu, 'services')}

            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('areas')}
              onMouseLeave={closeDropdown}
            >
              <Link href="/area-we-serve" className={navLinkClass(isActive('/area-we-serve'))}>
                {AREAS_NAV_LABEL}
              </Link>

              {activeDropdown === 'areas' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
                  <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 w-[480px] overflow-hidden">
                    <div className="px-5 py-3 border-b border-slate-100 bg-emerald-50/60 flex items-center justify-between">
                      <p className="text-[11px] font-bold text-emerald-900 uppercase tracking-wider">
                        Active Service Zones {mounted && areasList.length > 0 ? `(${areasList.length})` : ''}
                      </p>
                      <MapPin size={13} className="text-emerald-800" />
                    </div>

                    <div className="p-3">
                      {areasLoading && areasList.length === 0 ? (
                        <p className="p-4 text-center text-xs text-slate-400 italic">
                          Loading active service areas…
                        </p>
                      ) : areasList.length === 0 ? (
                        <p className="p-4 text-center text-xs text-slate-400 italic">
                          No operational zones found.
                        </p>
                      ) : (
                        <div className="grid grid-cols-2 gap-x-2 max-h-[60vh] overflow-y-auto">
                          {areasList.map((area) => (
                            <Link
                              key={area.slug || area.id || area.name}
                              href={`/area-we-serve/${area.slug || toSlug(area.name)}`}
                              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 whitespace-nowrap hover:bg-emerald-50 hover:text-emerald-900 transition-colors"
                            >
                              <MapPin size={12} className="text-emerald-700 flex-shrink-0" />
                              <span className="truncate">{area.name}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href="/area-we-serve"
                        className="text-xs font-bold text-emerald-800 hover:underline flex items-center gap-1"
                      >
                        View All Coverage Areas <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/contact" className={navLinkClass(isActive('/contact'))}>
              CONTACT US
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-700"
            >
              <Search size={18} />
            </button>
            <button
              type="button"
              onClick={() => dispatch(showCart())}
              aria-label="Cart"
              className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-700"
            >
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-emerald-800 text-white text-[9px] font-bold rounded-full flex items-center justify-center px-1">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-700"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[108px] bg-white z-[998] overflow-y-auto">
          <div className="px-6 py-4 space-y-1">
            <Link
              href="/"
              className="block py-3 text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100"
            >
              HOME
            </Link>
            <Link
              href="/products"
              className="block py-3 text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100"
            >
              PRODUCTS
            </Link>

            <button
              type="button"
              onClick={() => setMobileSubmenu(mobileSubmenu === 'services' ? null : 'services')}
              className="w-full flex items-center justify-between py-3 text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100"
            >
              SERVICES
              <ChevronDown
                size={14}
                className={`transition-transform ${mobileSubmenu === 'services' ? 'rotate-180' : ''}`}
              />
            </button>

            {mobileSubmenu === 'services' && (
              <div className="py-2 border-b border-slate-100">
                <Link
                  href="/services"
                  className="block py-2 pl-3 text-xs font-bold text-emerald-800"
                >
                  All Services & Packages
                </Link>
                {dynamicServicesMenu.categories.map((cat) => (
                  <div key={cat.slug} className="mt-1">
                    <Link
                      href={`/services/${cat.slug}`}
                      className="block py-2 pl-3 text-xs font-semibold text-slate-800"
                    >
                      {cat.name}
                    </Link>
                    {cat.subItems.map((sub) => (
                      <Link
                        key={sub.slug}
                        href={`/services/${cat.slug}/${sub.slug}`}
                        className="block py-1.5 pl-7 text-xs text-slate-600"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileSubmenu(mobileSubmenu === 'areas' ? null : 'areas')}
              className="w-full flex items-center justify-between py-3 text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100"
            >
              {AREAS_NAV_LABEL}
              <ChevronDown
                size={14}
                className={`transition-transform ${mobileSubmenu === 'areas' ? 'rotate-180' : ''}`}
              />
            </button>

            {mobileSubmenu === 'areas' && (
              <div className="py-2 border-b border-slate-100 max-h-[40vh] overflow-y-auto">
                <Link
                  href="/area-we-serve"
                  className="block py-2 pl-3 text-xs font-bold text-emerald-800"
                >
                  All Service Zones & Coverage
                </Link>
                {areasList.map((area) => (
                  <Link
                    key={area.slug || area.id || area.name}
                    href={`/area-we-serve/${area.slug || toSlug(area.name)}`}
                    className="block py-1.5 pl-5 text-xs text-slate-700"
                  >
                    {area.name}
                  </Link>
                ))}
              </div>
            )}

            <Link
              href="/contact"
              className="block py-3 text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100"
            >
              CONTACT US
            </Link>
          </div>
        </div>
      )}

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}