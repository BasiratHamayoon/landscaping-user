// components/layout/Navbar.jsx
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
import { navMenus } from '@/lib/navData';
import SearchModal from '@/components/SearchModal';
import MapleLogo from '@/components/MapleLogo';

const toSlug = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();

  const cartCount = useSelector(selectCartCount);

  // ================= 🛍️ PRODUCTS (live backend) =================
  const {
    categories: productCategories = [],
    subCategoriesMap: productSubMap = {},
    isLoaded: productsLoaded,
    loading: productsLoading,
  } = useSelector((state) => state.products || {});

  // ================= 🌿 SERVICES (live backend) =================
  // serviceSlice exposes: serviceCategories, subServicesMap, loading.
  // Defensive fallbacks also support a slice variant keyed as `services`.
  const servicesState = useSelector((state) => state.services || {});
  const serviceCategories =
    servicesState.serviceCategories || servicesState.services || [];
  const subServicesMap = servicesState.subServicesMap || {};
  const servicesLoading = Boolean(servicesState.loading);
  const servicesLoaded =
    Boolean(servicesState.isLoaded) || serviceCategories.length > 0;

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  // Single-run mount guard — prevents Redux fetch loops
  const hasFetchedRef = useRef(false);

useEffect(() => {
  if (!hasFetchedRef.current) {
    hasFetchedRef.current = true;
    if (!productsLoaded && !productsLoading) {
      dispatch(fetchProducts());
    }
    if (!servicesLoaded && !servicesLoading) {
      dispatch(fetchAllServices()); // <-- calls fetchAllServices()
    }
  }
}, [dispatch, productsLoaded, productsLoading, servicesLoaded, servicesLoading]);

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

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const navLinkClass = (active) =>
    `block px-3 py-2 text-[13px] font-semibold tracking-wide transition-colors uppercase ${
      active ? 'text-emerald-800' : 'text-slate-700 hover:text-emerald-800'
    }`;

  // ================= 🛍️ DYNAMIC PRODUCTS MENU (NO hardcoded fallback) =================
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

  // ================= 🌿 DYNAMIC SERVICES MENU (GET /api/v1/services) =================
  // serviceCategories = pillars; subItems resolved via subServicesMap (keyed by
  // slug AND title) or the nested subItems already attached by the backend.
  const dynamicServicesMenu = useMemo(
    () => ({
      label: 'SERVICES',
      href: '/services',
      categories: serviceCategories.map((srv) => {
        const srvName = srv.title || srv.name;
        const srvSlug = srv.slug || toSlug(srvName);
        const liveSubs =
          subServicesMap[srvSlug] ||
          subServicesMap[srvName] ||
          srv.subItems ||
          [];

        return {
          name: srvName,
          slug: srvSlug,
          subItems: liveSubs
            .map((sub) => {
              const subName =
                typeof sub === 'string' ? sub : sub.title || sub.name || '';
              return {
                name: subName,
                slug:
                  typeof sub === 'string'
                    ? toSlug(sub)
                    : sub.slug || toSlug(subName),
              };
            })
            .filter((sub) => sub.name && sub.slug),
        };
      }),
    }),
    [serviceCategories, subServicesMap]
  );

  const areasMenu = navMenus.areaWeServe;

  // Pillar click → /services/:serviceSlug (backend: GET /api/v1/services/:serviceSlug)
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

  // Package click → /services/:serviceSlug/:subServiceSlug
  // (backend: GET /api/v1/services/:serviceSlug/:subServiceSlug)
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
                <div className="px-4 py-3 text-[11px] italic text-slate-400">
                  Loading live catalog…
                </div>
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

                      {/* Submenu Flyout */}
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
      {/* Top Bar */}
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

      {/* Main Navbar */}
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
              <Link href={areasMenu.href} className={navLinkClass(isActive(areasMenu.href))}>
                {areasMenu.label}
              </Link>

              {activeDropdown === 'areas' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
                  <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 w-[480px] overflow-hidden">
                    <div className="px-5 py-3 border-b border-slate-100 bg-emerald-50/60 flex items-center justify-between">
                      <p className="text-[11px] font-bold text-emerald-900 uppercase tracking-wider">
                        Areas We Serve Across Dubai & Abu Dhabi
                      </p>
                      <MapPin size={13} className="text-emerald-800" />
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 p-3">
                      {areasMenu.items.map((area) => (
                        <Link
                          key={area}
                          href={`/area-we-serve/${toSlug(area)}`}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 whitespace-nowrap hover:bg-emerald-50 hover:text-emerald-900 transition-colors"
                        >
                          <MapPin size={12} className="text-emerald-700 flex-shrink-0" />
                          {area}
                        </Link>
                      ))}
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
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-700"
            >
              <Search size={18} />
            </button>
            <button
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
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-700"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer — with dynamic services accordion */}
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