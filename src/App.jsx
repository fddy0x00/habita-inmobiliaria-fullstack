import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  ShoppingBag,
  Heart,
  Plus,
  Minus,
  Trash2,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Sparkles,
  ShieldCheck,
  Home,
} from "lucide-react";
import logo from "./assets/Logo/logo.png";
import logoFooter from "../public/imagenes/logo-footer.png";

const properties = [
  {
    id: 1,
    title: "Refugio Costero",
    location: "Reñaca, Viña del Mar",
    type: "Departamento",
    price: 650000,
    beds: 2,
    baths: 2,
    area: 78,
    operation: "Arriendo",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85",
  },
  {
    id: 2,
    title: "Casa Serena",
    location: "Concón, Valparaíso",
    type: "Casa",
    price: 980000,
    beds: 3,
    baths: 2,
    area: 125,
    operation: "Arriendo",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85",
  },
  {
    id: 3,
    title: "Espacio Horizonte",
    location: "Valparaíso",
    type: "Departamento",
    price: 115000000,
    beds: 2,
    baths: 1,
    area: 65,
    operation: "Venta",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=85",
  },
];

const services = [
  {
    id: 101,
    name: "Limpieza profunda",
    description:
      "Una puesta a punto completa para recibir tu nuevo hogar en las mejores condiciones.",
    price: 65000,
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1000&q=85",
    tag: "SERVICIO ÚNICO",
    detail: "Ideal antes de mudarte",
  },
  {
    id: 102,
    name: "Limpieza de entrega",
    description:
      "Preparamos la propiedad para entregar, publicar o recibir a sus próximos habitantes.",
    price: 85000,
    image:
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=1000&q=85",
    tag: "MÁS SOLICITADO",
    detail: "Antes o después de un arriendo",
  },
  {
    id: 103,
    name: "Mantención mensual",
    description:
      "Visitas programadas para conservar tus espacios limpios, cuidados y siempre listos.",
    price: 120000,
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1000&q=85",
    tag: "PLAN MENSUAL",
    detail: "Cuidado continuo",
  },
];

const navItems = [
  { label: "Propiedades", id: "propiedades" },
  { label: "Limpieza", id: "servicios" },
  { label: "Nosotros", id: "nosotros" },
  { label: "Contacto", id: "contacto" },
];

const money = (value) =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value);

export default function App() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [filter, setFilter] = useState("Todas");
  const [search, setSearch] = useState("");
  const [activeNav, setActiveNav] = useState("");
  const [navbarVisible, setNavbarVisible] = useState(true);
  const navbarRef = useRef(null);
  const lastScrollY = useRef(0);

  // El navbar se oculta al pulsar fuera de él y reaparece al subir.
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target) &&
        navbarVisible
      ) {
        setNavbarVisible(false);
        setMobileMenu(false);
      }
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 48 || currentY < lastScrollY.current - 2) {
        setNavbarVisible(true);
      }
      lastScrollY.current = currentY;
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [navbarVisible]);

  // Actualiza la opción activa de acuerdo con la sección visible.
  useEffect(() => {
    const updateActiveSection = () => {
      let current = "";
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= 180) {
          current = item.id;
        }
      }
      setActiveNav(current);
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  const goToHome = () => {
    setNavbarVisible(true);
    setMobileMenu(false);
    setActiveNav("");
    window.history.replaceState(null, "", window.location.pathname);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateTo = (id) => {
    setActiveNav(id);
    setNavbarVisible(true);
    setMobileMenu(false);
  };

  const filteredProperties = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return properties.filter((property) => {
      const matchesFilter =
        filter === "Todas" || property.operation === filter;
      const matchesSearch =
        !normalizedSearch ||
        property.location.toLowerCase().includes(normalizedSearch) ||
        property.title.toLowerCase().includes(normalizedSearch) ||
        property.type.toLowerCase().includes(normalizedSearch);

      return matchesFilter && matchesSearch;
    });
  }, [filter, search]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function addToCart(service) {
    setCart((previous) => {
      const exists = previous.find((item) => item.id === service.id);
      if (exists) {
        return previous.map((item) =>
          item.id === service.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...previous, { ...service, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function updateQuantity(id, amount) {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart((previous) => previous.filter((item) => item.id !== id));
  }

  function toggleFavorite(id) {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function whatsapp(message) {
    // Reemplazar por el número commercial real de HABITA.
    const phone = "56912345678";
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  function checkout() {
    if (!cart.length) return;

    const detail = cart
      .map(
        (item) =>
          `${item.name} x${item.quantity}: ${money(
            item.price * item.quantity
          )}`
      )
      .join("\n");

    whatsapp(
      `Hola HABITA, quiero solicitar estos servicios:\n\n${detail}\n\nSubtotal estimado: ${money(
        subtotal
      )}\n\nQuisiera coordinator disponibilidad y confirmar mi cotización.`
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F5F0] text-[#292929]">
      {/* NAVBAR */}
      <header
        ref={navbarRef}
        className={`fixed inset-x-0 top-0 z-40 border-b border-[#172B36]/10 bg-[#F7F5F0]/95 shadow-[0_8px_30px_rgba(23,43,54,0.04)] backdrop-blur-xl transition-transform duration-500 ${
          navbarVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <nav className="mx-auto grid min-h-[96px] max-w-[1500px] grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 sm:min-h-[108px] sm:px-7 sm:py-4 lg:min-h-[120px] lg:px-12">

          <button
            type="button"
            onClick={goToHome}
            aria-label="Volver al inicio de HABITA"
            className="w-fit transition-opacity duration-300 hover:opacity-75"
          >
            <img
              src={logo}
              alt="HABITA — Propiedades, Limpieza y Mantención"
              className="block h-auto w-[158px] shrink-0 object-contain sm:w-[210px] lg:w-[250px]"
            />
          </button>

          <div className="hidden items-center justify-center gap-6 md:flex lg:gap-9">
            {navItems.map((item) => {
              const selected = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => navigateTo(item.id)}
                  aria-current={selected ? "location" : undefined}
                  className={`group relative whitespace-nowrap py-3 text-[12px] transition-colors duration-300 lg:text-[13px] ${
                    selected
                      ? "text-[#172B36]"
                      : "text-[#292929]/75 hover:text-[#172B36]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-[#7C8A78] transition-transform duration-500 ease-out ${
                      selected
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          <div className="flex items-center justify-self-end gap-2">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Abrir carrito"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#172B36]/15 text-[#172B36] transition-all duration-300 hover:border-[#172B36] hover:bg-[#172B36] hover:text-white sm:h-11 sm:w-11"
            >
              <ShoppingBag size={18} strokeWidth={1.6} />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#7C8A78] px-1 text-[10px] text-white">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenu((open) => !open)}
              className="flex h-10 w-10 items-center justify-center text-[#172B36] md:hidden"
              aria-label={mobileMenu ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenu}
            >
              {mobileMenu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        <div
          className={`overflow-hidden bg-[#F7F5F0] transition-all duration-500 md:hidden ${
            mobileMenu
              ? "max-h-80 border-t border-[#172B36]/10 opacity-100"
              : "max-h-0 border-t border-transparent opacity-0"
          }`}
        >
          <div className="px-5 py-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => navigateTo(item.id)}
                className={`flex items-center justify-between border-b border-[#172B36]/10 py-4 font-display text-xl ${
                  activeNav === item.id ? "text-[#7C8A78]" : "text-[#172B36]"
                }`}
              >
                {item.label}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section
          id="inicio"
          className="relative flex min-h-[680px] items-end overflow-hidden bg-[#172B36] pt-28 sm:min-h-[740px] lg:min-h-[820px]"
        >
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2200&q=90"
            alt="Interior cálido y luminoso de una propiedad"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#10232B]/90 via-[#172B36]/65 to-[#172B36]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10232B]/45 via-transparent to-transparent" />

          <div className="relative mx-auto w-full max-w-[1500px] px-5 pb-16 pt-28 text-white sm:px-8 sm:pb-20 lg:px-16 lg:pb-28">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D8C7AD]" />
              <span className="text-[9px] font-medium tracking-[0.28em] text-[#E4D5BE] sm:text-[10px]">
                GESTIÓN INMOBILIARIA & HOME CARE
              </span>
            </div>

            <h1 className="max-w-4xl font-display text-[clamp(3.3rem,8vw,7.5rem)] leading-[0.98] tracking-[-0.035em]">
              El arte de
              <br />
              habitar comienza
              <br />
              <span className="italic text-[#D8C7AD]">aquí.</span>
            </h1>

            <div className="mt-9 flex max-w-4xl flex-col gap-7 md:flex-row md:items-end md:justify-between">
              <p className="max-w-md text-sm leading-7 text-white/80 sm:text-[15px]">
                Encontramos tu próximo hogar y cuidamos cada detalle para que
                tus espacios estén siempre listos para disfrutar.
              </p>

              <a
                href="#propiedades"
                className="group inline-flex w-fit items-center gap-5 border-b border-[#D8C7AD]/80 pb-3 text-[10px] font-semibold tracking-[0.2em] text-white transition-colors hover:text-[#D8C7AD]"
              >
                DESCUBRIR HABITA
                <ArrowDownRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                />
              </a>
            </div>

            <div className="mt-16 flex flex-wrap gap-x-7 gap-y-3 text-[9px] tracking-[0.18em] text-white/65 sm:mt-20 sm:gap-x-10">
              <span>01 — PROPIEDADES</span>
              <span>02 — LIMPIEZA</span>
              <span>03 — MANTENCIÓN</span>
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-16 lg:py-36">
          <div className="mx-auto grid max-w-[1250px] gap-9 md:grid-cols-2 md:items-end md:gap-14">
            <div>
              <span className="text-[9px] font-semibold tracking-[0.25em] text-[#7C8A78] sm:text-[10px]">
                UNA NUEVA FORMA DE HABITAR
              </span>
              <h2 className="mt-5 font-display text-4xl leading-[1.08] text-[#172B36] sm:text-5xl lg:text-7xl">
                Los espacios
                <br />
                también cuentan
                <br />
                <span className="italic text-[#7C8A78]">historias.</span>
              </h2>
            </div>

            <div className="max-w-lg md:justify-self-end">
              <p className="text-sm leading-7 text-[#292929]/70 sm:text-[15px] sm:leading-8">
                Creemos que una propiedad es mucho más que cuatro paredes. Es
                el comienzo de nuevas experiencias, proyectos y momentos.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#292929]/70 sm:text-[15px] sm:leading-8">
                Por eso conectamos servicios inmobiliarios y cuidado
                profesional de espacios en una sola experiencia.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#172B36]/10 px-4 py-2 text-[10px] text-[#172B36]/75">
                  <Home size={14} /> Gestión de propiedades
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#172B36]/10 px-4 py-2 text-[10px] text-[#172B36]/75">
                  <Sparkles size={14} /> Limpieza y mantención
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* PROPERTIES */}
        <section
          id="propiedades"
          className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-16 lg:py-32"
        >
          <div className="mx-auto max-w-[1500px]">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="text-[9px] font-semibold tracking-[0.25em] text-[#7C8A78] sm:text-[10px]">
                  SELECCIÓN HABITA / 01
                </span>
                <h2 className="mt-4 font-display text-4xl leading-tight text-[#172B36] sm:text-5xl lg:text-7xl">
                  Encuentra tu
                  <br />
                  próximo espacio.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-7 text-[#292929]/60">
                Explora espacios seleccionados para comenzar una nueva etapa.
                ¿Tienes una propiedad? También podemos ayudarte a gestionarla.
              </p>
            </div>

            <div className="mt-9 flex flex-col gap-4 border-y border-[#172B36]/10 py-5 sm:mt-12 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2">
                {["Todas", "Arriendo", "Venta"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`rounded-full px-4 py-2.5 text-[11px] transition-all duration-300 sm:px-5 ${
                      filter === item
                        ? "bg-[#172B36] text-white"
                        : "border border-[#172B36]/15 bg-white text-[#172B36] hover:border-[#172B36] hover:bg-[#F7F5F0]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <label className="relative block w-full md:max-w-[320px]">
                <MapPin
                  size={15}
                  className="pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 text-[#7C8A78]"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Buscar comuna o propiedad"
                  className="w-full border-b border-[#172B36]/20 bg-transparent py-3 pl-7 pr-2 text-xs text-[#172B36] outline-none transition-colors placeholder:text-[#292929]/40 focus:border-[#7C8A78]"
                />
              </label>
            </div>

            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredProperties.map((property) => (
                <article
                  key={property.id}
                  className="group min-w-0 overflow-hidden rounded-sm bg-[#F7F5F0] transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(23,43,54,0.10)]"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] sm:aspect-[5/4]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#F7F5F0]/95 px-3 py-2 text-[9px] font-semibold tracking-[0.12em] text-[#172B36]">
                      {property.operation.toUpperCase()}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(property.id)}
                      aria-label={
                        favorites.includes(property.id)
                          ? "Quitar de favoritos"
                          : "Guardar en favoritos"
                      }
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#172B36] shadow-sm transition-transform hover:scale-105"
                    >
                      <Heart
                        size={17}
                        fill={
                          favorites.includes(property.id)
                            ? "#7C8A78"
                            : "none"
                        }
                        color={
                          favorites.includes(property.id)
                            ? "#7C8A78"
                            : "#172B36"
                        }
                      />
                    </button>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-[9px] font-medium tracking-[0.12em] text-[#7C8A78]">
                      <MapPin size={13} />
                      {property.location.toUpperCase()}
                    </div>

                    <div className="mt-2 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl text-[#172B36] sm:text-[27px]">
                          {property.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#292929]/50">
                          {property.type}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={19}
                        className="mt-1 shrink-0 text-[#7C8A78] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </div>

                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#172B36]/10 py-4 text-[10px] text-[#292929]/65">
                      <span className="flex items-center gap-1.5">
                        <BedDouble size={14} /> {property.beds} dorm.
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Bath size={14} /> {property.baths} baños
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Maximize2 size={13} /> {property.area} m²
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-[9px] tracking-[0.12em] text-[#292929]/45">
                          {property.operation === "Arriendo"
                            ? "ARRIENDO MENSUAL"
                            : "VALOR DE VENTA"}
                        </p>
                        <p className="mt-1 font-semibold text-[#172B36]">
                          {money(property.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          whatsapp(
                            `Hola HABITA, me interesa la propiedad ${property.title} en ${property.location}.`
                          )
                        }
                        className="inline-flex items-center gap-2 border-b border-[#172B36]/40 pb-1 text-[9px] font-semibold tracking-[0.14em] text-[#172B36] transition-colors hover:border-[#7C8A78] hover:text-[#7C8A78]"
                      >
                        CONSULTAR <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}

              {filteredProperties.length === 0 && (
                <div className="col-span-full rounded-sm border border-dashed border-[#172B36]/20 px-5 py-16 text-center">
                  <Home className="mx-auto text-[#7C8A78]" size={28} />
                  <p className="mt-4 font-display text-2xl text-[#172B36]">
                    No encontramos resultados.
                  </p>
                  <p className="mt-2 text-xs text-[#292929]/55">
                    Prueba con otra comuna o cambia el filtro seleccionado.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setFilter("Todas");
                    }}
                    className="mt-5 text-[10px] font-semibold tracking-widest text-[#7C8A78] underline underline-offset-4"
                  >
                    LIMPIAR FILTROS
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section
          id="servicios"
          className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:px-16 lg:py-36"
        >
          <div className="mx-auto max-w-[1500px]">
            <div className="grid gap-7 lg:grid-cols-2 lg:items-end">
              <div>
                <span className="text-[9px] font-semibold tracking-[0.25em] text-[#7C8A78] sm:text-[10px]">
                  HABITA HOME CARE / 02
                </span>
                <h2 className="mt-4 font-display text-4xl leading-tight text-[#172B36] sm:text-5xl lg:text-7xl">
                  Cada detalle
                  <br />
                  importa.
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-7 text-[#292929]/65 lg:justify-self-end sm:text-[15px] sm:leading-8">
                Preparamos y mantenemos tus espacios con servicios
                profesionales de limpieza, pensados para cada etapa de tu
                propiedad: antes de mudarte, al entregar o durante todo el año.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {services.map((service, index) => (
                <article
                  key={service.id}
                  className="group min-w-0 overflow-hidden border border-[#172B36]/8 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(23,43,54,0.09)]"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      loading="lazy"
                      className="aspect-[5/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#F7F5F0]/95 px-3 py-2 text-[8px] font-semibold tracking-[0.15em] text-[#172B36]">
                      {service.tag}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[9px] font-semibold tracking-[0.16em] text-[#7C8A78]">
                        0{index + 1} / SERVICIO
                      </span>
                      <Sparkles size={15} className="text-[#BCA783]" />
                    </div>

                    <h3 className="mt-3 font-display text-2xl text-[#172B36] sm:text-3xl">
                      {service.name}
                    </h3>
                    <p className="mt-3 min-h-[72px] text-xs leading-6 text-[#292929]/60">
                      {service.description}
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-[10px] text-[#7C8A78]">
                      <ShieldCheck size={13} /> {service.detail}
                    </p>

                    <div className="mt-6 flex items-end justify-between gap-3 border-t border-[#172B36]/10 pt-5">
                      <div>
                        <span className="text-[9px] tracking-[0.12em] text-[#292929]/45">
                          DESDE
                        </span>
                        <p className="mt-1 text-lg font-semibold text-[#172B36]">
                          {money(service.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(service)}
                        className="inline-flex h-11 items-center justify-center gap-2 bg-[#172B36] px-4 text-[9px] font-semibold tracking-[0.12em] text-white transition-colors duration-300 hover:bg-[#7C8A78]"
                      >
                        <Plus size={16} /> AGREGAR
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-5 text-[10px] leading-5 text-[#292929]/45">
              Valores referenciales de demostración. El precio final se
              confirma según las dimensiones y condiciones de cada propiedad.
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="nosotros"
          className="scroll-mt-24 bg-[#EAE5DA] px-5 py-20 sm:px-8 sm:py-28 lg:px-16 lg:py-36"
        >
          <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative mx-auto w-full max-w-[560px]">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400&q=85"
                alt="Interior contemporáneo y luminoso"
                loading="lazy"
                className="aspect-[4/4.2] w-full object-cover sm:aspect-[5/4]"
              />
              <div className="absolute -bottom-5 right-3 max-w-[230px] bg-[#172B36] p-5 text-white shadow-xl sm:-right-5 sm:max-w-[260px] sm:p-7">
                <span className="font-display text-3xl italic sm:text-4xl">
                  Habita.
                </span>
                <p className="mt-2 text-[8px] tracking-[0.18em] text-[#D8C7AD]">
                  TU PROPIEDAD, SIEMPRE LISTA.
                </p>
              </div>
            </div>

            <div className="lg:py-8">
              <span className="text-[9px] font-semibold tracking-[0.25em] text-[#7C8A78] sm:text-[10px]">
                NUESTRA FILOSOFÍA / 03
              </span>
              <h2 className="mt-5 font-display text-4xl leading-[1.1] text-[#172B36] sm:text-5xl lg:text-6xl">
                Más que una propiedad.
                <br />
                <span className="italic text-[#7C8A78]">
                  Un lugar para vivir.
                </span>
              </h2>

              <p className="mt-7 text-sm leading-7 text-[#292929]/70 sm:text-[15px] sm:leading-8">
                HABITA nace de una idea sencilla: cada espacio merece
                atención, dedicación y cuidado.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#292929]/70 sm:text-[15px] sm:leading-8">
                Unimos la gestión inmobiliaria con servicios de limpieza y
                mantención para acompañar a propietarios y arrendatarios
                durante todo el proceso.
              </p>

              <div className="mt-8 grid gap-4 border-t border-[#172B36]/15 pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Home className="mt-0.5 shrink-0 text-[#7C8A78]" size={19} />
                  <div>
                    <p className="text-xs font-semibold text-[#172B36]">
                      Gestión inmobiliaria
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-[#292929]/60">
                      Apoyo para publicar, encontrar y gestionar propiedades.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sparkles
                    className="mt-0.5 shrink-0 text-[#7C8A78]"
                    size={19}
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#172B36]">
                      Cuidado de espacios
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-[#292929]/60">
                      Limpieza de entrega y mantención programada.
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="#contacto"
                className="mt-9 inline-flex items-center gap-3 border-b border-[#172B36]/50 pb-2 text-[10px] font-semibold tracking-[0.16em] text-[#172B36] transition-colors hover:border-[#7C8A78] hover:text-[#7C8A78]"
              >
                CONVERSEMOS <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contacto"
          className="scroll-mt-24 relative overflow-hidden bg-[#172B36] px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-16 lg:py-40"
        >
          <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-[290px] w-[290px] rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-[1050px] text-center">
            <span className="text-[9px] font-semibold tracking-[0.3em] text-[#D8C7AD] sm:text-[10px]">
              ESTAMOS PARA AYUDARTE
            </span>
            <h2 className="mt-7 font-display text-4xl leading-[1.08] sm:text-6xl md:text-7xl lg:text-8xl">
              Tu próximo
              <br />
              espacio comienza
              <br />
              <span className="italic text-[#D8C7AD]">aquí.</span>
            </h2>
            <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/65 sm:text-[15px] sm:leading-8">
              ¿Buscas una propiedad, necesitas publicar o quieres mantener tu
              hogar impecable? Cuéntanos qué necesitas.
            </p>

            <button
              type="button"
              onClick={() =>
                whatsapp(
                  "Hola HABITA, quisiera recibir información sobre sus propiedades y servicios."
                )
              }
              className="mt-10 inline-flex items-center gap-4 bg-[#D8C7AD] px-7 py-4 text-[10px] font-bold tracking-[0.17em] text-[#172B36] transition-all duration-300 hover:bg-white sm:px-9 sm:py-5"
            >
              HABLEMOS <ArrowUpRight size={17} />
            </button>

            <div className="mt-12 flex items-center justify-center gap-2 text-[9px] tracking-[0.2em] text-white/40">
              <MapPin size={13} /> QUINTA REGIÓN · CHILE
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#101F27] px-5 py-10 text-white sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col items-center md:items-start">
            <button
              type="button"
              onClick={goToHome}
              aria-label="Volver al inicio de HABITA"
              className="group inline-flex rounded-sm transition-opacity duration-300 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C7AD] focus-visible:ring-offset-4 focus-visible:ring-offset-[#101F27]"
            >
              <img
                src={logoFooter}
                alt="HABITA — Propiedades, Limpieza y Mantención"
                className="block h-auto w-[190px] object-contain sm:w-[230px]"
                loading="lazy"
              />
            </button>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[11px] text-white/60">
            <a className="transition hover:text-white" href="#propiedades">
              Propiedades
            </a>
            <a className="transition hover:text-white" href="#servicios">
              Limpieza
            </a>
            <a className="transition hover:text-white" href="#nosotros">
              Nosotros
            </a>
            <a className="transition hover:text-white" href="#contacto">
              Contacto
            </a>
          </div>

          <span className="text-[9px] text-white/35">
            © {new Date().getFullYear()} HABITA. Todos los derechos reservados.
          </span>
        </div>
      </footer>

      {/* CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            className="absolute inset-0 bg-[#101F27]/60 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
            aria-label="Cerrar carrito"
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de servicios"
            className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-[#F7F5F0] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#172B36]/10 px-5 py-5 sm:px-7">
              <div>
                <span className="text-[9px] font-semibold tracking-[0.18em] text-[#7C8A78]">
                  HABITA HOME CARE
                </span>
                <h2 className="mt-1 font-display text-3xl text-[#172B36]">
                  Tu selección.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Cerrar carrito"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#172B36]/15 text-[#172B36] transition hover:bg-[#172B36] hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAE5DA] text-[#7C8A78]">
                    <ShoppingBag size={27} />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-[#172B36]">
                    Tu carrito está vacío.
                  </h3>
                  <p className="mt-2 max-w-[230px] text-xs leading-6 text-[#292929]/55">
                    Explora nuestros servicios y agrega los que necesites.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      document
                        .getElementById("servicios")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-6 border-b border-[#172B36] pb-2 text-[10px] font-semibold tracking-[0.15em] text-[#172B36]"
                  >
                    VER SERVICIOS
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 border-b border-[#172B36]/10 pb-5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-24 shrink-0 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-xl text-[#172B36]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs text-[#292929]/55">
                          {money(item.price)}
                        </p>
                        <div className="mt-4 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label={`Restar ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#172B36]/15"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="min-w-4 text-center text-xs">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label={`Agregar ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#172B36]/15"
                          >
                            <Plus size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Eliminar ${item.name}`}
                            className="ml-auto text-[#292929]/45 transition hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#172B36]/10 bg-white px-5 py-5 sm:px-7">
                <div className="flex justify-between text-xs text-[#292929]/60">
                  <span>Subtotal estimado</span>
                  <span>{money(subtotal)}</span>
                </div>
                <p className="mt-3 text-[10px] leading-5 text-[#292929]/45">
                  El precio definitivo se confirma según las características
                  y dimensiones del inmueble.
                </p>
                <div className="mt-4 flex justify-between border-t border-[#172B36]/10 pt-4 font-semibold text-[#172B36]">
                  <span>Total estimado</span>
                  <span>{money(subtotal)}</span>
                </div>
                <button
                  type="button"
                  onClick={checkout}
                  className="mt-5 flex w-full items-center justify-center gap-3 bg-[#172B36] py-4 text-[10px] font-bold tracking-[0.16em] text-white transition-colors hover:bg-[#7C8A78]"
                >
                  SOLICITAR COTIZACIÓN <ArrowRight size={16} />
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
