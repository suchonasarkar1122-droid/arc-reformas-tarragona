import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Cuánto cuesta reformar una cocina en Tarragona",
  description:
    "Precios orientativos para reformar una cocina en Tarragona: desde cambiar frentes hasta abrirla al salón, partidas que más pesan, plazos y cómo ajustar el presupuesto.",
  alternates: { canonical: "/blog/precio-reformar-cocina-tarragona" },
  openGraph: {
    title: "Cuánto cuesta reformar una cocina en Tarragona",
    description:
      "Rangos orientativos por tipo de obra, partida a partida, para cocinas de pisos del Eixample, la Part Alta o Sant Pere i Sant Pau.",
    url: "/blog/precio-reformar-cocina-tarragona",
    type: "article",
    images: ["/images/blog/precio-reformar-cocina-tarragona.webp"],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Cuánto cuesta reformar una cocina en Tarragona: precios orientativos y partidas",
  description:
    "Guía de precios orientativos para reformar una cocina en Tarragona según el alcance de la obra, con las partidas que más influyen, los plazos y consejos para ajustar el presupuesto.",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: { "@type": "Organization", name: "ARC Reformas Tarragona" },
  publisher: { "@id": "https://arcreformastarragona.es/#business" },
  image: "https://arcreformastarragona.es/images/blog/precio-reformar-cocina-tarragona.webp",
  mainEntityOfPage: "https://arcreformastarragona.es/blog/precio-reformar-cocina-tarragona",
};

const linkCls = "text-accent font-semibold underline underline-offset-2";

export default function PostPrecioCocina() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: "Cuánto cuesta reformar una cocina", url: "/blog/precio-reformar-cocina-tarragona" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="bg-beige">
        <div className="relative h-[360px] md:h-[460px] w-full overflow-hidden bg-dark">
          <Image
            src="/images/blog/precio-reformar-cocina-tarragona.webp"
            alt="Cuánto cuesta reformar una cocina en Tarragona: cocina reformada con muebles blancos y encimera de madera"
            fill
            className="object-cover opacity-50"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/30 via-dark/55 to-dark/85" />
          <div className="relative z-10 h-full flex flex-col items-start justify-end max-w-[1100px] mx-auto px-5 pb-12">
            <span className="bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider mb-4">Guía de precios</span>
            <h1 className="font-display font-extrabold text-[32px] md:text-[48px] lg:text-[56px] text-white leading-[1.05] max-w-[900px]">
              Cuánto cuesta reformar una cocina en Tarragona: precios orientativos y partidas
            </h1>
            <p className="text-white/70 text-sm mt-3">10 de diciembre de 2026 · 8 minutos de lectura</p>
          </div>
        </div>

        <div className="max-w-[820px] mx-auto px-5 py-16 md:py-20">
          <p className="font-body text-dark text-lg leading-relaxed mb-6">
            ¿Cuánto cuesta reformar una cocina en Tarragona? Depende sobre todo de si solo cambias muebles y acabados o si además renuevas instalaciones y mueves tabiques. Como orientación, una renovación sencilla puede quedarse en unos pocos miles de euros, una reforma completa de una cocina media suele moverse entre los 9.000 y los 16.000 € y una cocina abierta al salón con acabados altos puede superar los 20.000 €.
          </p>
          <p className="font-body text-subtitle text-base leading-relaxed mb-6">
            Son cifras orientativas: cada piso tiene su punto de partida y lo que encontramos al retirar los muebles viejos cambia el resultado. En esta guía desglosamos qué entra en cada nivel de obra, qué partidas pesan más en las cocinas de los pisos del Eixample, de la Part Alta o de Sant Pere i Sant Pau, y cómo ajustar el presupuesto sin renunciar a lo importante.
          </p>

          <h2 className="font-display font-extrabold text-2xl text-dark mt-10 mb-4">Precio de reformar una cocina según el tipo de obra</h2>
          <p className="font-body text-subtitle text-base leading-relaxed mb-4">
            Para una cocina de 8 a 10 m², que es el tamaño más habitual en los pisos de la ciudad, estos son los rangos que manejamos. Todos son orientativos y dependen del estado real, los materiales y los electrodomésticos elegidos:
          </p>
          <ul className="font-body text-subtitle text-base leading-relaxed space-y-3 mb-6 list-disc pl-6">
            <li><strong className="text-dark">Renovación sin obra (frentes, encimera, grifería y pintura):</strong> de 3.000 a 6.000 €, orientativo. Sirve cuando la distribución funciona y las instalaciones están bien.</li>
            <li><strong className="text-dark">Reforma completa en el mismo espacio:</strong> de 9.000 a 16.000 €, orientativo. Incluye derribo, fontanería y electricidad nuevas, alicatado o revestimiento, suelo, muebles y encimera.</li>
            <li><strong className="text-dark">Cocina abierta al salón o con cambio de distribución:</strong> de 15.000 a 28.000 €, orientativo. Suma tabiquería, posible dintel si el muro es de carga, suelo continuo con el salón y una campana bien conducida.</li>
          </ul>
          <p className="font-body text-subtitle text-base leading-relaxed mb-6">
            Los electrodomésticos suelen presupuestarse aparte, porque dependen mucho de la gama que elijas. Y si la cocina es parte de una obra mayor, los números cambian: lo explicamos en la guía de <Link href="/blog/cuanto-cuesta-reformar-piso-tarragona" className={linkCls}>cuánto cuesta reformar un piso en Tarragona</Link>.
          </p>

          <h2 className="font-display font-extrabold text-2xl text-dark mt-10 mb-4">Las partidas que más pesan en el presupuesto</h2>
          <ul className="font-body text-subtitle text-base leading-relaxed space-y-3 mb-6 list-disc pl-6">
            <li><strong className="text-dark">Mobiliario:</strong> es la partida más variable. Entre unos muebles laminados de serie y otros lacados a medida con herrajes de cierre amortiguado la diferencia puede duplicar la cifra.</li>
            <li><strong className="text-dark">Encimera:</strong> el laminado es lo más económico; el porcelánico y el cuarzo compacto están en una franja intermedia y la piedra natural, según el tipo, más arriba. Los cortes para placa, fregadero enrasado y cantos a inglete suman.</li>
            <li><strong className="text-dark">Instalaciones:</strong> en los pisos de los años sesenta y setenta casi siempre hay que renovar tomas, añadir circuitos para horno e inducción y cambiar tuberías antiguas. No se ve, pero es lo que evita problemas en diez años.</li>
            <li><strong className="text-dark">Revestimientos y suelo:</strong> alicatar del todo o solo el frente de trabajo cambia bastante el coste de mano de obra.</li>
            <li><strong className="text-dark">Salida de humos:</strong> si hay que llevar un conducto hasta cubierta, con permiso de la comunidad, la partida crece; la alternativa es una campana de recirculación.</li>
          </ul>

          <h2 className="font-display font-extrabold text-2xl text-dark mt-10 mb-4">Qué encarece una cocina en los pisos de Tarragona</h2>
          <p className="font-body text-subtitle text-base leading-relaxed mb-6">
            Cada tipo de finca de la ciudad tiene sus sorpresas. En los bloques del Eixample y de Sant Pere i Sant Pau es frecuente encontrar la galería cerrada de forma improvisada, bajantes de fibrocemento o fundición que pasan por la cocina y una instalación de gas antigua que hay que certificar o retirar si se pasa a inducción. En la Part Alta, con muros gruesos y techos irregulares, los muebles a medida y la nivelación de paredes y suelos piden más horas.
          </p>
          <p className="font-body text-subtitle text-base leading-relaxed mb-6">
            La humedad ambiental de una ciudad costera también cuenta: conviene elegir cascos de mueble hidrófugos bajo el fregadero, buena ventilación y juntas bien selladas, sobre todo en cocinas que dan a patios de luces con poca corriente de aire.
          </p>

          <h2 className="font-display font-extrabold text-2xl text-dark mt-10 mb-4">Plazos y permisos ante el Ajuntament</h2>
          <p className="font-body text-subtitle text-base leading-relaxed mb-6">
            Una cocina que se reforma en el mismo espacio suele resolverse en pocas semanas de obra, más el plazo de fabricación de muebles y encimera, que hay que encargar con antelación. En cuanto al trámite, cambiar acabados e instalaciones sin tocar estructura ni fachada se gestiona normalmente como comunicación previa ante el Ajuntament de Tarragona. Si se modifica la galería, que forma parte de la fachada, o se abre un muro de carga, hace falta documentación técnica y el procedimiento es más largo.
          </p>
          <p className="font-body text-subtitle text-base leading-relaxed mb-6">
            En cuanto a impuestos, las obras de reforma en vivienda habitual de un particular pueden llevar IVA reducido del 10 % si se cumplen los requisitos, entre ellos que los materiales que aporta la empresa no superen un determinado porcentaje de la base imponible. Lo revisamos en cada presupuesto para aplicar el tipo correcto.
          </p>

          <h2 className="font-display font-extrabold text-2xl text-dark mt-10 mb-4">Cómo ajustar el presupuesto sin renunciar a lo importante</h2>
          <ul className="font-body text-subtitle text-base leading-relaxed space-y-3 mb-6 list-disc pl-6">
            <li>Mantén la posición del fregadero y de la toma de agua si la distribución lo permite: mover desagües es de lo que más suma.</li>
            <li>Invierte en las instalaciones y en la encimera; los frentes de los muebles se pueden cambiar más adelante.</li>
            <li>Alicata solo la zona de trabajo y pinta el resto con pintura lavable de calidad.</li>
            <li>Elige electrodomésticos de medidas estándar para no depender de un único modelo.</li>
            <li>Pide un presupuesto por partidas: es la única manera de comparar ofertas y de decidir dónde recortar.</li>
          </ul>

          <h2 className="font-display font-extrabold text-2xl text-dark mt-10 mb-4">Errores que salen caros</h2>
          <p className="font-body text-subtitle text-base leading-relaxed mb-6">
            El más habitual es comprar los muebles antes de medir con la obra hecha: las paredes de un piso antiguo rara vez están a escuadra. Otro clásico es colocar la encimera sin prever los enchufes necesarios o dejar la campana sin una salida decente. Y, en fincas con varios vecinos, empezar sin avisar a la comunidad cuando se tocan bajantes o galería. Con una visita previa y un plano a escala casi todos estos fallos se evitan; así lo planteamos en nuestras <Link href="/servicios/reformas-cocinas" className={linkCls}>reformas de cocinas en Tarragona</Link>. Si la cocina forma parte de una renovación de toda la vivienda, mira cómo organizamos las <Link href="/servicios/reformas-integrales" className={linkCls}>reformas integrales</Link>, y si vives en la costa, cómo trabajamos en <Link href="/zonas/reformas-salou" className={linkCls}>reformas en Salou</Link>.
          </p>

          <h2 className="font-display font-extrabold text-2xl text-dark mt-10 mb-4">Preguntas frecuentes</h2>
          <h3 className="font-display font-bold text-xl text-dark mt-6 mb-2">¿Puedo seguir viviendo en casa durante la reforma de la cocina?</h3>
          <p className="font-body text-subtitle text-base leading-relaxed mb-6">
            Sí, aunque durante unas semanas no tendrás cocina. Muchas familias montan un rincón provisional con microondas y nevera en otra estancia. Cuanto mejor preparados estén los pedidos, más corto será ese periodo.
          </p>
          <h3 className="font-display font-bold text-xl text-dark mt-6 mb-2">¿El presupuesto incluye los electrodomésticos?</h3>
          <p className="font-body text-subtitle text-base leading-relaxed mb-6">
            Normalmente se presupuestan aparte, porque cada cliente elige su gama. Lo que sí incluimos es su instalación y que los huecos de los muebles se ajusten a los modelos elegidos.
          </p>
          <h3 className="font-display font-bold text-xl text-dark mt-6 mb-2">¿Sale más a cuenta reformar la cocina junto con el baño?</h3>
          <p className="font-body text-subtitle text-base leading-relaxed mb-6">
            Suele compensar: se comparten contenedor, protecciones, trámite y parte de la mano de obra de instalaciones. Si el piso además necesita suelos nuevos, conviene plantear una reforma de piso completa.
          </p>

          <div className="bg-accent rounded-2xl p-8 mt-12 text-white">
            <h3 className="font-display font-extrabold text-2xl mb-3">¿Quieres saber cuánto costaría tu cocina?</h3>
            <p className="text-white/90 mb-5 leading-relaxed">Pasamos a verla, medimos y te entregamos una memoria valorada por partidas. Llámanos al <a href="tel:+34877278109" className="underline font-semibold">877 278 109</a> o pide la visita técnica sin coste.</p>
            <Link href="/contacto" className="inline-flex items-center gap-2 bg-dark text-white px-6 py-3 rounded-full font-display font-bold text-sm hover:bg-dark/80 transition-colors">
              Pedir visita técnica <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
