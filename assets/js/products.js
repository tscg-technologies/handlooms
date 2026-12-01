/**
 * ABC Handlooms — Fictional Demonstration Catalog
 * All products, pricing, and descriptions are fictional demo data for client presentation.
 */

window.ABCCatalog = (() => {
  const COLLECTIONS = [
    {
      id: 'handloom-sarees',
      name: 'Handloom Sarees',
      shortDesc: 'Timeless six-yard weaves featuring heritage borders, temple motifs, and natural drape.',
      image: 'assets/images/Google_Flow_Images/collection-handloom-sarees.webp',
      alt: 'Folded and draped Indian handloom sarees in warm ivory and deep maroon'
    },
    {
      id: 'cotton-sarees',
      name: 'Cotton Sarees',
      shortDesc: 'Breathable hand-spun cotton sarees tailored for effortless grace and warm climates.',
      image: 'assets/images/Google_Flow_Images/collection-cotton-sarees.webp',
      alt: 'Breathable hand-spun soft beige and ivory Indian cotton sarees'
    },
    {
      id: 'silk-sarees',
      name: 'Silk Sarees',
      shortDesc: 'Lustrous mulberry and tussar silk weaves adorned with antique zari artistry.',
      image: 'assets/images/Google_Flow_Images/collection-silk-sarees.webp',
      alt: 'Lustrous deep maroon mulberry silk saree with antique gold zari pallu'
    },
    {
      id: 'dress-materials',
      name: 'Traditional Dress Materials',
      shortDesc: 'Coordinated unstitched handloom kurta sets with woven borders and matching dupattas.',
      image: 'assets/images/Google_Flow_Images/product-chanderi-gold-butti.webp',
      alt: 'Three-piece unstitched Chanderi handloom dress material set with gold butti motifs'
    },
    {
      id: 'handwoven-fabrics',
      name: 'Handwoven Fabrics',
      shortDesc: 'Artisanal running fabrics by the metre for bespoke tailoring and heritage interiors.',
      image: 'assets/images/Google_Flow_Images/collection-handwoven-fabrics.webp',
      alt: 'Rolled bolts and swatches of handwoven Indian ikat and cotton yardage'
    },
    {
      id: 'dupattas-stoles',
      name: 'Dupattas & Stoles',
      shortDesc: 'Delicately woven silk-cotton dupattas and airy stoles finished with hand-knotted tassels.',
      image: 'assets/images/Google_Flow_Images/collection-dupattas-stoles.webp',
      alt: 'Handwoven tussar silk and silk-cotton dupattas with hand-knotted tassels'
    }
  ];

  const PRODUCTS = [
    {
      id: 'varanasi-maroon-zari-saree',
      name: 'Varanasi Heritage Maroon Saree',
      category: 'silk-sarees',
      categoryLabel: 'Silk Sarees',
      price: 14800,
      featured: true,
      badge: 'Signature Demo',
      image: 'assets/images/Google_Flow_Images/product-varanasi-maroon-zari.webp',
      alt: 'Varanasi Heritage Maroon Saree woven with antique gold zari motifs',
      shortDesc: 'A ceremonial deep maroon handloom silk weave detailed with antique gold floral motifs.',
      description:
        'Designed as a showcase piece for our fictional festive collection, this handloom silk saree pairs rich maroon mulberry yarn with delicate antique-gold woven pallu motifs. Ideal for client presentation of bridal and heirloom silk categories.',
      fabric: '100% Handloom Mulberry Silk (Demo Spec)',
      weave: 'Cutwork & Extra-Weft Zari Brocade',
      dimensions: '5.5m Saree + 0.85m Unstitched Blouse Piece',
      care: 'Dry clean only; store folded in breathable muslin cloth.',
      colors: [
        { name: 'Deep Maroon', hex: '#672C3B' },
        { name: 'Antique Gold', hex: '#C5A15B' },
        { name: 'Temple Charcoal', hex: '#292521' }
      ]
    },
    {
      id: 'kaveri-ivory-temple-saree',
      name: 'Kaveri Ivory Temple Handloom Saree',
      category: 'handloom-sarees',
      categoryLabel: 'Handloom Sarees',
      price: 9450,
      featured: true,
      badge: 'Artisan Pick',
      image: 'assets/images/Google_Flow_Images/product-kaveri-ivory-temple.webp',
      alt: 'Kaveri Ivory Temple Handloom Saree with deep maroon interlocked temple border',
      shortDesc: 'Warm ivory handloom weave framed by a classic korvai-inspired maroon temple border.',
      description:
        'A graceful demonstration saree highlighting classic temple-border geometry on a warm ivory ground. Crafted conceptually to reflect regional South Indian pit-loom artistry and balanced drape.',
      fabric: 'Fine Silk-Cotton Blend (Demo Spec)',
      weave: 'Pit-Loom Interlocked Temple Border',
      dimensions: '5.5m Saree + 0.8m Unstitched Blouse Piece',
      care: 'Gentle hand wash in cold water or professional dry clean.',
      colors: [
        { name: 'Warm Ivory', hex: '#FAF6EF' },
        { name: 'Earthy Brown', hex: '#594638' },
        { name: 'Deep Maroon', hex: '#672C3B' }
      ]
    },
    {
      id: 'malabar-soft-beige-cotton',
      name: 'Malabar Kasavu-Edge Cotton Saree',
      category: 'cotton-sarees',
      categoryLabel: 'Cotton Sarees',
      price: 4650,
      featured: true,
      badge: 'Everyday Classic',
      image: 'assets/images/Google_Flow_Images/product-malabar-beige-cotton.webp',
      alt: 'Malabar Kasavu-Edge Cotton Saree in unbleached soft beige with gold selvedge',
      shortDesc: 'Featherlight unbleached cotton saree finished with a subtle woven gold selvedge.',
      description:
        'Representing breathable everyday Indian handlooms, this unbleached soft-beige cotton saree features an understated antique-gold border and crisp handloom texture.',
      fabric: '100s Count Hand-Spun Cotton (Demo Spec)',
      weave: 'Plain Throw-Shuttle Weave with Zari Selvedge',
      dimensions: '5.5m Saree + 0.85m Blouse Piece',
      care: 'Mild hand wash separately; dry in shade.',
      colors: [
        { name: 'Soft Beige', hex: '#E9DFD0' },
        { name: 'Warm Ivory', hex: '#FAF6EF' }
      ]
    },
    {
      id: 'chanderi-gold-butti-set',
      name: 'Chanderi Gold Butti Dress Material',
      category: 'dress-materials',
      categoryLabel: 'Traditional Dress Materials',
      price: 5900,
      featured: true,
      badge: '3-Piece Set',
      image: 'assets/images/Google_Flow_Images/product-chanderi-gold-butti.webp',
      alt: 'Chanderi Gold Butti Dress Material three-piece unstitched handloom set',
      shortDesc: 'Three-piece unstitched handloom silk-cotton kurta fabric with scattered zari butti motifs.',
      description:
        'A refined unstitched dress material demonstration set comprising a sheer woven kurta length, solid cotton bottom fabric, and a bordered handloom dupatta.',
      fabric: 'Silk Warp & Combed Cotton Weft (Demo Spec)',
      weave: 'Handloom Extra-Weft Butti',
      dimensions: '2.5m Top + 2.5m Bottom + 2.4m Dupatta',
      care: 'Dry clean recommended for lasting sheen.',
      colors: [
        { name: 'Earthy Brown', hex: '#594638' },
        { name: 'Deep Maroon', hex: '#672C3B' },
        { name: 'Soft Beige', hex: '#E9DFD0' }
      ]
    },
    {
      id: 'pochampally-ikat-yardage',
      name: 'Heritage Ikat Handwoven Fabric',
      category: 'handwoven-fabrics',
      categoryLabel: 'Handwoven Fabrics',
      price: 1850,
      featured: true,
      badge: 'By The Metre',
      image: 'assets/images/Google_Flow_Images/product-pochampally-ikat.webp',
      alt: 'Heritage Ikat Handwoven Fabric bolt with geometric charcoal, maroon, and ivory motifs',
      shortDesc: 'Artisanal resist-dyed ikat cotton yardage priced per metre for bespoke tailoring.',
      description:
        'Showcasing yarn-dyed geometric precision, this demonstration fabric illustrates ABC Handlooms’ bespoke yardage category for structured jackets, kurtas, and home accents.',
      fabric: 'Mercerised Handloom Cotton (Demo Spec)',
      weave: 'Double-Ikat Resist Dye Weave',
      dimensions: 'Sold per Metre | Width: 44 Inches',
      care: 'Cold hand wash with mild detergent.',
      colors: [
        { name: 'Charcoal & Ivory', hex: '#292521' },
        { name: 'Deep Maroon', hex: '#672C3B' }
      ]
    },
    {
      id: 'bhagalpur-tussar-dupatta',
      name: 'Bhagalpur Tussar Heritage Stole',
      category: 'dupattas-stoles',
      categoryLabel: 'Dupattas & Stoles',
      price: 3400,
      featured: true,
      badge: 'Hand-Tasselled',
      image: 'assets/images/Google_Flow_Images/product-bhagalpur-tussar.webp',
      alt: 'Bhagalpur Tussar Heritage Stole in natural golden beige with hand-twisted tassels',
      shortDesc: 'Naturally slubbed tussar silk stole accented with hand-spun ghicha borders and tassels.',
      description:
        'An organic, richly textured demonstration stole illustrating natural tussar sheen paired with earthy geometric border stripes and hand-twisted fringe.',
      fabric: 'Natural Tussar & Ghicha Silk (Demo Spec)',
      weave: 'Hand-Shuttle Textured Weave',
      dimensions: '2.2m Length x 0.75m Width',
      care: 'Dry clean only.',
      colors: [
        { name: 'Antique Gold', hex: '#C5A15B' },
        { name: 'Earthy Brown', hex: '#594638' }
      ]
    },
    {
      id: 'kanchipuram-charcoal-silk',
      name: 'Charcoal & Gold Zari Silk Saree',
      category: 'silk-sarees',
      categoryLabel: 'Silk Sarees',
      price: 16500,
      featured: false,
      badge: 'Heirloom Demo',
      image: 'assets/images/Google_Flow_Images/product-kanchipuram-charcoal.webp',
      alt: 'Charcoal and Gold Zari Silk Saree with traditional woven borders',
      shortDesc: 'Contemporary charcoal handloom silk saree highlighted by classic Rudraksha gold borders.',
      description:
        'A dramatic evening silk concept combining deep charcoal yarn with finely woven antique gold borders for modern luxury appeal.',
      fabric: 'Pure Mulberry Silk (Demo Spec)',
      weave: 'Three-Shuttle Korvai Border',
      dimensions: '5.5m Saree + 0.9m Blouse Piece',
      care: 'Dry clean only.',
      colors: [
        { name: 'Charcoal', hex: '#292521' },
        { name: 'Deep Maroon', hex: '#672C3B' }
      ]
    },
    {
      id: 'jamdani-ivory-cotton-saree',
      name: 'Bengal Jamdani Floral Cotton Saree',
      category: 'cotton-sarees',
      categoryLabel: 'Cotton Sarees',
      price: 7800,
      featured: false,
      badge: 'Fine Muslin',
      image: 'assets/images/Google_Flow_Images/product-jamdani-ivory-cotton.webp',
      alt: 'Bengal Jamdani Floral Cotton Saree in airy warm ivory muslin weave',
      shortDesc: 'Airy muslin-inspired cotton weave inlaid by hand with delicate geometric floral motifs.',
      description:
        'Demonstrates the supplementary weft jamdani technique, creating translucent motifs that appear suspended within fine handloom cotton.',
      fabric: 'Fine Handloom Muslin Cotton (Demo Spec)',
      weave: 'Hand-Inlaid Jamdani Weave',
      dimensions: '5.5m Saree (No Blouse Piece)',
      care: 'Gentle cold wash or dry clean.',
      colors: [
        { name: 'Warm Ivory', hex: '#FAF6EF' },
        { name: 'Soft Beige', hex: '#E9DFD0' }
      ]
    },
    {
      id: 'maheshwari-maroon-dupatta',
      name: 'Maheshwari Reversible Border Dupatta',
      category: 'dupattas-stoles',
      categoryLabel: 'Dupattas & Stoles',
      price: 2950,
      featured: false,
      badge: 'Festive Wrap',
      image: 'assets/images/Google_Flow_Images/product-maheshwari-dupatta.webp',
      alt: 'Maheshwari Reversible Border Dupatta in deep maroon silk-cotton with gold border',
      shortDesc: 'Lightweight maroon silk-cotton dupatta woven with signature river-wave zari borders.',
      description:
        'A versatile demonstration wrap designed to pair seamlessly with solid cotton or raw-silk ensembles.',
      fabric: 'Mercerised Cotton & Mulberry Silk (Demo Spec)',
      weave: 'Reversible Narmada Wave Border',
      dimensions: '2.5m Length x 0.9m Width',
      care: 'Dry clean only.',
      colors: [
        { name: 'Deep Maroon', hex: '#672C3B' },
        { name: 'Antique Gold', hex: '#C5A15B' }
      ]
    }
  ];

  const formatINR = (amount) => '₹' + Number(amount).toLocaleString('en-IN');

  return { COLLECTIONS, PRODUCTS, formatINR };
})();
