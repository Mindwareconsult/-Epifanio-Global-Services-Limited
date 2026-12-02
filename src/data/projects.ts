import { ProjectItem } from '../types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-01',
    slug: 'roof-waterproofing-project-01',
    title: 'Roof Waterproofing Project 01',
    category: 'Flat & Concrete Roof Waterproofing',
    propertyType: 'Concrete Roof Deck',
    workStatus: 'Installation & Completed Work',
    featured: true,
    image: '/assets/epifanio/projects/project-01-enclosed-concrete-roof-membrane-application.webp',
    imageWidth: 719,
    imageHeight: 1080,
    imageAlt:
      'Technician torch-applying black bituminous sheet membrane onto a primed concrete deck enclosed by black-coated parapet walls',
    galleryImages: [
      '/assets/epifanio/projects/project-01-enclosed-concrete-roof-membrane-application.webp',
      '/assets/epifanio/projects/project-01-enclosed-concrete-roof-completed.webp'
    ],
    stages: [
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/project-01-enclosed-concrete-roof-membrane-application.webp',
        width: 719,
        height: 1080,
        alt: 'Technician torch-applying bituminous waterproofing rolls inside an enclosed concrete parapet roof deck',
        caption:
          'Torch-application of bituminous waterproofing rolls onto the primed concrete deck with perimeter parapet walls already coated.'
      },
      {
        stage: 'Completed work',
        image: '/assets/epifanio/projects/project-01-enclosed-concrete-roof-completed.webp',
        width: 410,
        height: 650,
        alt: 'Completed enclosed concrete roof slab sealed continuously across deck, parapet upstands, coping top, and corner drain',
        caption:
          'Completed continuous membrane coverage extending across the concrete deck, internal parapet walls, coping top, and drainage outlet.'
      }
    ],
    summary:
      'Full torch-applied bituminous sheet membrane waterproofing of an enclosed concrete roof deck, including internal parapet faces, parapet coping tops, and corner drainage detailing.',
    scope: [
      'Bituminous membrane roll torch-application across the concrete roof deck',
      'Continuous upstand turn-ups covering interior parapet walls and coping edges',
      'Detailing around the corner roof drain and protruding rebar starter bars'
    ],
    specifications: {
      'System Applied': 'Torch-Applied Bituminous Sheet Membrane',
      'Substrate Visible': 'Concrete deck with enclosed masonry parapets',
      'Documented Stages': '2 (Membrane application & Completed work)',
      'Visible Finish': 'Continuous black bituminous membrane across deck and coping'
    }
  },
  {
    id: 'project-02',
    slug: 'roof-waterproofing-project-02',
    title: 'Roof Waterproofing Project 02',
    category: 'Bituminous Membrane Installation',
    propertyType: 'Concrete Flat Roof',
    workStatus: 'Installation Documented',
    featured: true,
    image: '/assets/epifanio/projects/project-02-flat-concrete-roof-membrane-torch-application.webp',
    imageWidth: 720,
    imageHeight: 1280,
    imageAlt:
      'Technician in reflective pocket vest using gas torch and trowel to bond bituminous waterproofing roll onto a primed concrete roof',
    galleryImages: [
      '/assets/epifanio/projects/project-02-flat-concrete-roof-membrane-torch-application.webp',
      '/assets/epifanio/projects/project-02-flat-roof-membrane-installation-progress.webp'
    ],
    stages: [
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/project-02-flat-concrete-roof-membrane-torch-application.webp',
        width: 720,
        height: 1280,
        alt: 'Technician torch-heating and troweling APP waterproofing roll over primed concrete roof beside parapet upstands',
        caption:
          'Heating and troweling APP bituminous membrane rolls onto the primed concrete substrate alongside waterproofed parapet upstands.'
      },
      {
        stage: 'Installation progress',
        image: '/assets/epifanio/projects/project-02-flat-roof-membrane-installation-progress.webp',
        width: 720,
        height: 1280,
        alt: 'Technician aligning and torch-bonding bituminous membrane across concrete deck near roof water storage tank and satellite dishes',
        caption:
          'Ongoing membrane installation working carefully around rooftop water storage tank, pipework manifolds, and mounted satellite dishes.'
      }
    ],
    summary:
      'Bituminous APP waterproofing membrane installation on a flat concrete rooftop deck, detailing around perimeter parapet walls, floor drain strainer, water tank base, and pipework.',
    scope: [
      'Torch-applied APP membrane bonding over primed concrete roof slab',
      'Overlap seam sealing with hand trowel finishing',
      'Perimeter upstand detailing and working clearance around existing rooftop services'
    ],
    specifications: {
      'System Applied': 'Torch-Applied APP Bituminous Membrane',
      'Substrate Visible': 'Primed concrete flat roof with painted parapet walls',
      'Documented Stages': '2 (Membrane application & Installation progress)',
      'Visible Details': 'Perimeter upstands, slotted floor drain, water tank & pipework clearance'
    }
  },
  {
    id: 'project-03',
    slug: 'roof-waterproofing-project-03',
    title: 'Roof Waterproofing Project 03',
    category: 'Metal Roof Seam Waterproofing',
    propertyType: 'Metal Sheet Roof',
    workStatus: 'Installation Documented',
    featured: false,
    image: '/assets/epifanio/projects/project-03-corrugated-metal-roof-seam-waterproofing.webp',
    imageWidth: 720,
    imageHeight: 1280,
    imageAlt:
      'Technician standing on light corrugated metal roof sheets torching black waterproofing membrane strips along sheet joints near an outdoor AC unit',
    galleryImages: [
      '/assets/epifanio/projects/project-03-corrugated-metal-roof-seam-waterproofing.webp'
    ],
    stages: [
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/project-03-corrugated-metal-roof-seam-waterproofing.webp',
        width: 720,
        height: 1280,
        alt: 'Technician torch-applying black waterproofing membrane strips over seams on corrugated metal roofing sheets',
        caption:
          'Torch-applying narrow bituminous membrane strips over sheet joints on a corrugated metal roof beside rooftop AC and satellite equipment.'
      }
    ],
    summary:
      'Targeted bituminous strip membrane sealing along longitudinal sheet joints and overlaps on a corrugated metal roof supporting outdoor air-conditioning and satellite equipment.',
    scope: [
      'Membrane strip alignment along metal roofing sheet seams',
      'Torch-heating and manual pressing of strips into sheet profiles',
      'Sealing work performed adjacent to rooftop AC condenser and parapet wall'
    ],
    specifications: {
      'System Applied': 'Torch-Applied Bituminous Joint & Seam Strips',
      'Substrate Visible': 'Profiled corrugated metal roofing sheets',
      'Documented Stages': '1 (Membrane application)',
      'Visible Finish': 'Black bituminous seam strips over longitudinal joints'
    }
  },
  {
    id: 'project-04',
    slug: 'roof-waterproofing-project-04',
    title: 'Roof Waterproofing Project 04',
    category: 'Metal Roof Seam Waterproofing',
    propertyType: 'Residential Metal Roof',
    workStatus: 'Installation Documented',
    featured: true,
    image: '/assets/epifanio/projects/project-04-ribbed-metal-roof-membrane-application.webp',
    imageWidth: 720,
    imageHeight: 1280,
    imageAlt:
      'Technician applying long black bituminous membrane strip along ribbed roof sheets next to waterproofed concrete parapet wall',
    galleryImages: [
      '/assets/epifanio/projects/project-04-ribbed-metal-roof-membrane-application.webp',
      '/assets/epifanio/projects/project-04-ribbed-metal-roof-seam-detailing.webp'
    ],
    stages: [
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/project-04-ribbed-metal-roof-membrane-application.webp',
        width: 720,
        height: 1280,
        alt: 'Technician unrolling and torch-bonding bituminous membrane strip along ribbed roof seam beside white parapet',
        caption:
          'Unrolling and torch-bonding bituminous membrane reinforcement strips along ribbed metal roofing seams next to coated parapet walls.'
      },
      {
        stage: 'Installation progress',
        image: '/assets/epifanio/projects/project-04-ribbed-metal-roof-seam-detailing.webp',
        width: 719,
        height: 1080,
        alt: 'Close-up of technician crouching with torch and trowel to mold bituminous membrane strip over a raised roof rib',
        caption:
          'Close-up seam molding over roof sheet ribs using hand trowel and gas torch to achieve continuous contact across contours.'
      }
    ],
    summary:
      'Bituminous membrane seam and parapet-junction waterproofing across black-coated ribbed metal roof sheets surrounding a white-walled inner roof well.',
    scope: [
      'Longitudinal membrane strip application along ribbed metal sheet laps',
      'Contoured hand-trowel pressing around raised sheet profiles',
      'Parapet wall flashing continuity along perimeter roof walls'
    ],
    specifications: {
      'System Applied': 'Torch-Applied Bituminous Membrane Strips',
      'Substrate Visible': 'Coated ribbed metal roof sheets & concrete parapet walls',
      'Documented Stages': '2 (Membrane application & Installation progress)',
      'Visible Details': 'Contoured rib sealing and parapet wall turn-ups'
    }
  },
  {
    id: 'project-05',
    slug: 'roof-waterproofing-project-05',
    title: 'Roof Waterproofing Project 05',
    category: 'Flat & Concrete Roof Waterproofing',
    propertyType: 'Commercial Roof Deck',
    workStatus: 'Installation Documented',
    featured: false,
    image: '/assets/epifanio/projects/project-05-concrete-plinth-membrane-application.webp',
    imageWidth: 719,
    imageHeight: 1080,
    imageAlt:
      'Technician in white hard hat and safety harness aligning bituminous membrane roll across a primed raised concrete rooftop plinth',
    galleryImages: [
      '/assets/epifanio/projects/project-05-concrete-plinth-surface-preparation-membrane.webp',
      '/assets/epifanio/projects/project-05-concrete-plinth-membrane-application.webp'
    ],
    stages: [
      {
        stage: 'Surface preparation',
        image: '/assets/epifanio/projects/project-05-concrete-plinth-surface-preparation-membrane.webp',
        width: 719,
        height: 1080,
        alt: 'Primed concrete rooftop platform partially covered in black bituminous membrane beside black corrugated metal roofing',
        caption:
          'Primed concrete rooftop plinth with initial membrane courses installed across the deck edge next to the adjoining corrugated roof.'
      },
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/project-05-concrete-plinth-membrane-application.webp',
        width: 719,
        height: 1080,
        alt: 'Technician torch-applying APP membrane roll over primed concrete rooftop platform overlooking urban buildings',
        caption:
          'Continuing roll-by-roll APP bituminous membrane application across the remaining primed concrete platform area.'
      }
    ],
    summary:
      'Surface priming and torch-applied APP bituminous membrane waterproofing over a raised concrete rooftop platform adjacent to a coated corrugated roof section and service pipes.',
    scope: [
      'Brush-applied surface priming across the raised concrete slab',
      'Vertical side-wall wrapping and top deck membrane installation',
      'Roll overlap alignment along the adjoining metal roof eaves'
    ],
    specifications: {
      'System Applied': 'Primer & Torch-Applied APP Bituminous Membrane',
      'Substrate Visible': 'Raised concrete rooftop plinth & adjacent corrugated roof',
      'Documented Stages': '2 (Surface preparation & Membrane application)',
      'Visible Details': 'Vertical plinth wall wrap and primed concrete deck'
    },
    groupingNote:
      'Requires manual confirmation on whether Projects 14 and 15 belong to the same commercial building.'
  },
  {
    id: 'project-06',
    slug: 'roof-waterproofing-project-06',
    title: 'Roof Waterproofing Project 06',
    category: 'Industrial & Structural Curb Waterproofing',
    propertyType: 'Structural Steel & Concrete Slab',
    workStatus: 'Installation Documented',
    featured: false,
    image: '/assets/epifanio/projects/project-06-mineral-membrane-column-curb-application.webp',
    imageWidth: 719,
    imageHeight: 1080,
    imageAlt:
      'Technician in blue hard hat torching green mineral-surfaced bituminous membrane around a blue steel column pedestal and concrete curb',
    galleryImages: [
      '/assets/epifanio/projects/project-06-mineral-membrane-column-curb-application.webp',
      '/assets/epifanio/projects/project-06-mineral-membrane-curb-detailing.webp'
    ],
    stages: [
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/project-06-mineral-membrane-column-curb-application.webp',
        width: 719,
        height: 1080,
        alt: 'Technician torch-welding green mineral membrane over concrete curb adjacent to blue steel I-beam column base',
        caption:
          'Torch-bonding green mineral-surfaced membrane over the concrete perimeter curb beside a blue painted steel structural column.'
      },
      {
        stage: 'Roof-edge and parapet detailing',
        image: '/assets/epifanio/projects/project-06-mineral-membrane-curb-detailing.webp',
        width: 719,
        height: 1080,
        alt: 'Technician in yellow hard hat torching green mineral membrane along primed concrete curb adjacent to steel scaffolding',
        caption:
          'Wrapping and sealing green mineral-surfaced membrane cleanly over the primed concrete upstand curb beside scaffolding.'
      }
    ],
    summary:
      'Green mineral-surfaced bituminous membrane installation wrapping raised concrete perimeter curbs and detailing cleanly around blue structural steel column bases.',
    scope: [
      'Bituminous priming of exposed concrete curb faces',
      'Green mineral-surfaced APP membrane wrapping over curb tops and sides',
      'Detailed cutting and torch-sealing around structural steel column pedestals'
    ],
    specifications: {
      'System Applied': 'Green Mineral-Surfaced APP Bituminous Membrane',
      'Substrate Visible': 'Concrete slab, raised perimeter curb & blue steel column bases',
      'Documented Stages': '2 (Membrane application & Roof-edge detailing)',
      'Visible Finish': 'Green granular mineral membrane over perimeter curb'
    }
  },
  {
    id: 'project-07',
    slug: 'roof-waterproofing-project-07',
    title: 'Roof Waterproofing Project 07',
    category: 'Industrial & Structural Curb Waterproofing',
    propertyType: 'Industrial Facility',
    workStatus: 'Installation Documented',
    featured: true,
    image: '/assets/epifanio/projects/project-07-industrial-wall-base-bituminous-overlap.webp',
    imageWidth: 720,
    imageHeight: 1280,
    imageAlt:
      'Technician in white helmet and safety harness torch-sealing silver-selvedge bituminous membrane overlap along a corrugated steel industrial wall base',
    galleryImages: [
      '/assets/epifanio/projects/project-07-industrial-wall-base-curb-installation.webp',
      '/assets/epifanio/projects/project-07-industrial-wall-base-bituminous-overlap.webp',
      '/assets/epifanio/projects/project-07-industrial-loading-bay-curb-sealing.webp'
    ],
    stages: [
      {
        stage: 'Installation progress',
        image: '/assets/epifanio/projects/project-07-industrial-wall-base-curb-installation.webp',
        width: 720,
        height: 1280,
        alt: 'Technician in white helmet heating bituminous membrane onto concrete wall-base curb beside corrugated steel cladding',
        caption:
          'Torch-applying bituminous membrane along the concrete plinth running below profiled steel industrial wall cladding.'
      },
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/project-07-industrial-wall-base-bituminous-overlap.webp',
        width: 720,
        height: 1280,
        alt: 'Close view of technician welding patterned BituNil overlap edge along industrial concrete curb and steel cladding base',
        caption:
          'Sealing precision overlap joints using patterned bituminous membrane strip along the long concrete curb run.'
      },
      {
        stage: 'Roof-edge and parapet detailing',
        image: '/assets/epifanio/projects/project-07-industrial-loading-bay-curb-sealing.webp',
        width: 720,
        height: 1280,
        alt: 'Technician sealing membrane transition along outer wall-base curb next to industrial loading yard and tankers',
        caption:
          'Extending continuous membrane protection along the exterior corrugated wall-base curb adjacent to the facility yard.'
      }
    ],
    summary:
      'Continuous torch-applied bituminous membrane waterproofing along the concrete plinth and wall-base junction of a profiled steel industrial structure.',
    scope: [
      'Bituminous membrane bonding over the continuous concrete wall-base curb',
      'Tight seal detailing against profiled corrugated steel wall cladding',
      'Welded longitudinal and transverse membrane overlap seams along full bay length'
    ],
    specifications: {
      'System Applied': 'Torch-Applied Bituminous Membrane',
      'Substrate Visible': 'Concrete base plinth below corrugated steel cladding wall',
      'Documented Stages': '3 (Installation progress, Membrane application & Edge detailing)',
      'Visible Details': 'Continuous wall-base flashing and welded overlap laps'
    }
  },
  {
    id: 'project-08',
    slug: 'roof-waterproofing-project-08',
    title: 'Roof Waterproofing Project 08',
    category: 'Flat & Concrete Roof Waterproofing',
    propertyType: 'Commercial / Industrial Flat Roof',
    workStatus: 'Installation & Completed Work',
    featured: false,
    image: '/assets/epifanio/projects/project-08-large-flat-roof-membrane-completed.webp',
    imageWidth: 586,
    imageHeight: 1040,
    imageAlt:
      'Completed wide flat concrete roof covered in continuous black bituminous waterproofing membrane with parapet upstands and timber supports',
    galleryImages: [
      '/assets/epifanio/projects/project-08-large-flat-roof-primed-deck-materials.webp',
      '/assets/epifanio/projects/project-08-large-flat-roof-membrane-completed.webp'
    ],
    stages: [
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/project-08-large-flat-roof-primed-deck-materials.webp',
        width: 586,
        height: 1040,
        alt: 'Bituminous primer tin with brush and stacked waterproofing rolls positioned on a newly waterproofed flat concrete deck',
        caption:
          'Stacked waterproofing membrane rolls and primer tin positioned along the sealed deck during perimeter wall-upstand work.'
      },
      {
        stage: 'Completed work',
        image: '/assets/epifanio/projects/project-08-large-flat-roof-membrane-completed.webp',
        width: 586,
        height: 1040,
        alt: 'Wide expanse of completed black bituminous waterproofing membrane across a large flat concrete roof with timber pipe supports',
        caption:
          'Completed continuous black bituminous membrane across the broad flat roof deck with perimeter parapet sealing.'
      }
    ],
    summary:
      'Large-span flat concrete roof deck waterproofing using brushed bituminous primer and continuous torch-applied black sheet membrane sealed up perimeter parapet walls.',
    scope: [
      'Bituminous priming and multi-course sheet membrane layout across wide roof span',
      'Perimeter parapet upstand sealing around rooftop pipework and conduits',
      'Completed full-deck membrane coverage'
    ],
    specifications: {
      'System Applied': 'Bituminous Primer & Torch-Applied Sheet Membrane',
      'Substrate Visible': 'Large-span flat concrete roof slab with perimeter parapets',
      'Documented Stages': '2 (Membrane application & Completed work)',
      'Visible Finish': 'Continuous black membrane across full roof expanse'
    }
  },
  {
    id: 'project-09',
    slug: 'roof-waterproofing-project-09',
    title: 'Roof Waterproofing Project 09',
    category: 'Flat & Concrete Roof Waterproofing',
    propertyType: 'Commercial / Multi-Level Roof',
    workStatus: 'Installation & Completed Work',
    featured: true,
    image: '/assets/epifanio/projects/project-09-green-mineral-membrane-roof-completed.webp',
    imageWidth: 809,
    imageHeight: 1080,
    imageAlt:
      'Completed multi-level flat roof protected with continuous green mineral-surfaced bituminous waterproofing membrane adjoining urban buildings',
    galleryImages: [
      '/assets/epifanio/projects/project-09-green-mineral-membrane-step-detailing.webp',
      '/assets/epifanio/projects/project-09-green-mineral-membrane-roof-transition.webp',
      '/assets/epifanio/projects/project-09-green-mineral-membrane-roof-completed.webp'
    ],
    stages: [
      {
        stage: 'Installation progress',
        image: '/assets/epifanio/projects/project-09-green-mineral-membrane-step-detailing.webp',
        width: 809,
        height: 1080,
        alt: 'Green mineral-surfaced membrane laid across tiered concrete roof step with finishing rolls and hand scraper on site',
        caption:
          'Green mineral-surfaced membrane wrapped cleanly over the concrete level change with detailing rolls and scraper in progress.'
      },
      {
        stage: 'Roof-edge and parapet detailing',
        image: '/assets/epifanio/projects/project-09-green-mineral-membrane-roof-transition.webp',
        width: 809,
        height: 1080,
        alt: 'Green mineral-surfaced membrane transitioning cleanly down onto beige corrugated metal roofing sheets and parapet curb',
        caption:
          'Stepped transition and junction detailing where the green mineral-surfaced concrete deck meets the adjacent corrugated metal roof.'
      },
      {
        stage: 'Completed work',
        image: '/assets/epifanio/projects/project-09-green-mineral-membrane-roof-completed.webp',
        width: 809,
        height: 1080,
        alt: 'Wide completed view of green mineral-surfaced bituminous membrane spanning upper and lower roof deck levels',
        caption:
          'Completed green mineral-surfaced bituminous waterproofing spanning the tiered roof slab with sealed overlap seams and parapet turn-ups.'
      }
    ],
    summary:
      'Multi-level roof deck waterproofing finished in green mineral-surfaced bituminous membrane, covering wide flat bays, stepped level changes, parapet edges, and the metal-roof transition.',
    scope: [
      'Full-deck installation of green mineral-surfaced bituminous membrane',
      'Vertical step and riser wrapping across multi-level concrete transitions',
      'Junction sealing into adjacent corrugated metal roofing sheets and parapet walls'
    ],
    specifications: {
      'System Applied': 'Green Mineral-Surfaced Bituminous Sheet Membrane',
      'Substrate Visible': 'Multi-level concrete roof deck & adjacent corrugated metal roof',
      'Documented Stages': '3 (Installation progress, Transition detailing & Completed work)',
      'Visible Finish': 'Green granular mineral-surfaced cap sheet'
    }
  },
  {
    id: 'project-10',
    slug: 'roof-waterproofing-project-10',
    title: 'Roof Waterproofing Project 10',
    category: 'Flat & Concrete Roof Waterproofing',
    propertyType: 'Flat Roof Structure',
    workStatus: 'Completed Work',
    featured: true,
    image: '/assets/epifanio/projects/project-10-light-mineral-membrane-roof-completed.webp',
    imageWidth: 719,
    imageHeight: 1080,
    imageAlt:
      'Completed flat roof finished in light neutral granular mineral-surfaced waterproofing membrane with sealed seams and parapet upstands',
    galleryImages: [
      '/assets/epifanio/projects/project-10-light-mineral-membrane-roof-completed.webp'
    ],
    stages: [
      {
        stage: 'Completed work',
        image: '/assets/epifanio/projects/project-10-light-mineral-membrane-roof-completed.webp',
        width: 719,
        height: 1080,
        alt: 'Finished flat roof with parallel sealed overlaps in light mineral-surfaced membrane turned cleanly up parapet walls and rooftop plinth',
        caption:
          'Completed light-toned mineral-surfaced waterproofing membrane turned vertically up perimeter parapets and the raised rooftop block.'
      }
    ],
    summary:
      'Completed light granular mineral-surfaced bituminous roof membrane installation featuring neat parallel sealed overlaps and continuous vertical upstands on parapet walls and raised blocks.',
    scope: [
      'Full flat-roof membrane laying with straight overlap alignment',
      'Vertical upstand flashing across perimeter parapet walls',
      'Corner and upstand detailing around raised concrete rooftop structure'
    ],
    specifications: {
      'System Applied': 'Mineral-Surfaced Bituminous Cap Sheet',
      'Substrate Visible': 'Flat roof deck with masonry parapet & raised block upstand',
      'Documented Stages': '1 (Completed work)',
      'Visible Finish': 'Light neutral mineral-granule cap sheet with bitumen-sealed seams'
    }
  },
  {
    id: 'project-11',
    slug: 'roof-waterproofing-project-11',
    title: 'Roof Waterproofing Project 11',
    category: 'Parapet & Terrace Waterproofing',
    propertyType: 'Roof Gutter & Parapet',
    workStatus: 'Installation Documented',
    featured: false,
    image: '/assets/epifanio/projects/project-11-parapet-coping-box-gutter-detailing.webp',
    imageWidth: 720,
    imageHeight: 1280,
    imageAlt:
      'Technician in blue reflective vest torching black membrane over a white parapet coping top above a waterproofed concrete box gutter',
    galleryImages: [
      '/assets/epifanio/projects/project-11-parapet-coping-box-gutter-detailing.webp'
    ],
    stages: [
      {
        stage: 'Roof-edge and parapet detailing',
        image: '/assets/epifanio/projects/project-11-parapet-coping-box-gutter-detailing.webp',
        width: 720,
        height: 1280,
        alt: 'Technician torch-bonding bituminous membrane along white parapet coping and eaves box gutter beside beige metal roof sheets',
        caption:
          'Sealing top parapet coping and concrete box-gutter channel where beige metal roof sheets drain toward the outlet.'
      }
    ],
    summary:
      'Perimeter parapet coping and concrete eaves box-gutter waterproofing adjacent to beige corrugated metal roofing sheets and an internal drainage outlet.',
    scope: [
      'Bituminous flashing along the top edge and inner base of white parapet wall',
      'Continuous box-gutter membrane lining beside metal roof eaves',
      'Outlet penetration sealing inside the concrete gutter channel'
    ],
    specifications: {
      'System Applied': 'Torch-Applied Bituminous Membrane',
      'Substrate Visible': 'Concrete parapet wall, eaves box gutter & beige metal roof edge',
      'Documented Stages': '1 (Roof-edge and parapet detailing)',
      'Visible Details': 'Parapet coping cap, wall base upstand & gutter drain'
    },
    groupingNote:
      'Shows similar beige metal roof sheets to Project 12; relationship with Projects 12 and 13 requires manual confirmation.'
  },
  {
    id: 'project-12',
    slug: 'roof-waterproofing-project-12',
    title: 'Roof Waterproofing Project 12',
    category: 'Parapet & Terrace Waterproofing',
    propertyType: 'Concrete Gutter & Metal Roof Interface',
    workStatus: 'Installation Documented',
    featured: false,
    image: '/assets/epifanio/projects/project-12-concrete-gutter-metal-roof-interface.webp',
    imageWidth: 809,
    imageHeight: 1080,
    imageAlt:
      'Technician torch-applying bituminous waterproofing roll along a concrete roof deck bordering beige corrugated metal sheets and service pipes',
    galleryImages: [
      '/assets/epifanio/projects/project-12-concrete-gutter-metal-roof-interface.webp'
    ],
    stages: [
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/project-12-concrete-gutter-metal-roof-interface.webp',
        width: 809,
        height: 1080,
        alt: 'Technician applying bituminous roll across concrete slab bordering beige corrugated metal roofing, pipework, and parapet walls',
        caption:
          'Torch-applying bituminous sheet membrane over the concrete roof bay and wall upstand alongside beige corrugated sheets and green service pipes.'
      }
    ],
    summary:
      'Bituminous sheet membrane installation across a concrete roof bay meeting a beige corrugated metal roof apron, service pipes, and perimeter masonry parapet.',
    scope: [
      'Concrete deck priming and torch-applied roll installation',
      'Wall upstand sealing beneath beige corrugated roof flashing',
      'Detailing around green surface pipes and projecting starter reinforcement'
    ],
    specifications: {
      'System Applied': 'Torch-Applied Bituminous Sheet Membrane',
      'Substrate Visible': 'Concrete deck beside beige corrugated metal roof & parapet wall',
      'Documented Stages': '1 (Membrane application)',
      'Visible Details': 'Concrete-to-metal eaves upstand & service pipework'
    },
    groupingNote:
      'Relationship with Projects 11 and 13 requires manual confirmation.'
  },
  {
    id: 'project-13',
    slug: 'roof-waterproofing-project-13',
    title: 'Roof Waterproofing Project 13',
    category: 'Parapet & Terrace Waterproofing',
    propertyType: 'Residential Terrace Slab',
    workStatus: 'Installation Documented',
    featured: false,
    image: '/assets/epifanio/projects/project-13-terrace-slab-membrane-application.webp',
    imageWidth: 650,
    imageHeight: 383,
    imageAlt:
      'Technician torch-applying ROFLEX bituminous membrane across a primed concrete terrace slab with additional rolls staged nearby',
    galleryImages: [
      '/assets/epifanio/projects/project-13-terrace-slab-membrane-application.webp'
    ],
    stages: [
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/project-13-terrace-slab-membrane-application.webp',
        width: 650,
        height: 383,
        alt: 'Technician torch-applying bituminous membrane roll across primed open concrete terrace bounded by wall upstands',
        caption:
          'Torch-applying bituminous membrane rolls across a primed residential concrete terrace slab with wall-base upstands already sealed.'
      }
    ],
    summary:
      'Open concrete terrace waterproofing with primed substrate, wall-base upstand flashing, and sequential roll-by-roll torch application.',
    scope: [
      'Full terrace slab priming prior to sheet bonding',
      'Pre-sealed upstand flashing along adjacent house wall and low parapet',
      'Roll-by-roll torch application across open terrace surface'
    ],
    specifications: {
      'System Applied': 'Bituminous Primer & Torch-Applied Sheet Membrane',
      'Substrate Visible': 'Primed concrete terrace slab & masonry upstands',
      'Documented Stages': '1 (Membrane application)',
      'Visible Details': 'Perimeter wall-base upstands & staged ROFLEX rolls'
    },
    groupingNote:
      'Relationship with Projects 01 and 12 requires manual confirmation.'
  },
  {
    id: 'project-14',
    slug: 'roof-waterproofing-project-14',
    title: 'Roof Waterproofing Project 14',
    category: 'Parapet & Terrace Waterproofing',
    propertyType: 'Commercial Perimeter Gutter',
    workStatus: 'Installation Documented',
    featured: false,
    image: '/assets/epifanio/projects/project-14-perimeter-gutter-parapet-wall-flashing.webp',
    imageWidth: 719,
    imageHeight: 1080,
    imageAlt:
      'Technician in white hard hat perched on narrow perimeter parapet torching black membrane up the inner wall corner of a roof gutter channel',
    galleryImages: [
      '/assets/epifanio/projects/project-14-perimeter-gutter-parapet-wall-flashing.webp'
    ],
    stages: [
      {
        stage: 'Roof-edge and parapet detailing',
        image: '/assets/epifanio/projects/project-14-perimeter-gutter-parapet-wall-flashing.webp',
        width: 719,
        height: 1080,
        alt: 'Technician torch-sealing membrane turn-ups inside a narrow high-walled concrete roof perimeter gutter',
        caption:
          'Detailed torch-flashing along the wall-to-gutter angle inside a narrow elevated perimeter roof channel.'
      }
    ],
    summary:
      'Elevated perimeter concrete box-gutter waterproofing with high-wall base flashing and continuous membrane channel lining.',
    scope: [
      'Membrane lining across narrow perimeter gutter floor',
      'Upstand flashing along tall exterior building wall and outer parapet',
      'Overlap joint sealing inside confined gutter width'
    ],
    specifications: {
      'System Applied': 'Torch-Applied Bituminous Membrane',
      'Substrate Visible': 'Elevated concrete perimeter gutter & high masonry wall',
      'Documented Stages': '1 (Roof-edge and parapet detailing)',
      'Visible Details': 'Bilateral wall-to-gutter turn-ups'
    },
    groupingNote:
      'Requires manual confirmation on whether Projects 05, 14, and 15 share the same commercial site.'
  },
  {
    id: 'project-15',
    slug: 'roof-waterproofing-project-15',
    title: 'Roof Waterproofing Project 15',
    category: 'Bituminous Membrane Installation',
    propertyType: 'Commercial Rooftop Deck',
    workStatus: 'Installation Documented',
    featured: false,
    image: '/assets/epifanio/projects/project-15-rooftop-plinth-membrane-progress.webp',
    imageWidth: 650,
    imageHeight: 285,
    imageAlt:
      'Technician seated beside a membrane-wrapped raised concrete rooftop plinth and gas cylinder amid black corrugated roof decking',
    galleryImages: [
      '/assets/epifanio/projects/project-15-rooftop-plinth-membrane-progress.webp'
    ],
    stages: [
      {
        stage: 'Installation progress',
        image: '/assets/epifanio/projects/project-15-rooftop-plinth-membrane-progress.webp',
        width: 650,
        height: 285,
        alt: 'Technician preparing materials beside a waterproofed concrete plinth flanked by coated metal roofing and parapet walls',
        caption:
          'Waterproofed concrete rooftop plinth and adjacent dark metal roof decking during ongoing rooftop waterproofing works.'
      }
    ],
    summary:
      'Waterproofing of a raised concrete rooftop plinth and surrounding deck junctions flanking black-coated corrugated metal roof bays.',
    scope: [
      'Complete membrane wrapping of raised rectangular rooftop plinth',
      'Flashing around adjacent rooftop opening and parapet perimeter',
      'Material preparation on site with gas torch equipment'
    ],
    specifications: {
      'System Applied': 'Torch-Applied Bituminous Sheet Membrane',
      'Substrate Visible': 'Raised concrete plinth & corrugated metal roof deck',
      'Documented Stages': '1 (Installation progress)',
      'Visible Details': 'Sealed vertical plinth faces & adjacent deck opening'
    },
    groupingNote:
      'Requires manual confirmation on whether Projects 05, 14, and 15 belong to the same commercial property.'
  },
  {
    id: 'project-16',
    slug: 'bituminous-sheet-membrane-installation-dangote-nestle',
    title: 'Bituminous Sheet Membrane Installation',
    category: 'Roofing & Waterproofing',
    propertyType: 'Industrial Roof Decks & Ventilation Curbs',
    locations: [
      'Dangote Cement Plant, Itori, Ogun State, Nigeria.',
      'Nestlé Nigeria Plc, Ota, Ogun State, Nigeria.'
    ],
    serviceSlug: 'bituminous-sheet-membrane-installation',
    serviceName: 'Bituminous Sheet Membrane Installation',
    workStatus: 'Installation Documented',
    featured: true,
    image: '/assets/epifanio/projects/industrial-technician-flashing-ventilator-curb.webp',
    imageWidth: 810,
    imageHeight: 1080,
    imageAlt:
      'Waterproofing technician in green coveralls, hard hat, safety glasses, and protective gloves detailing bituminous sheet membrane flashing around a turbine roof ventilator curb',
    galleryImages: [
      '/assets/epifanio/projects/industrial-technician-flashing-ventilator-curb.webp',
      '/assets/epifanio/projects/industrial-roof-ventilators-membrane-crew-overview.webp',
      '/assets/epifanio/projects/industrial-turbine-ventilator-sealed-plinth-detail.webp',
      '/assets/epifanio/projects/industrial-roof-ventilator-plinths-membrane-team.webp',
      '/assets/epifanio/projects/industrial-roof-membrane-ventilators-plant-backdrop.webp',
      '/assets/epifanio/projects/industrial-flat-roof-membrane-ventilator-rows.webp',
      '/assets/epifanio/projects/industrial-silver-bituminous-membrane-roof-bay.webp',
      '/assets/epifanio/projects/industrial-silver-bituminous-membrane-parapet-drain.webp'
    ],
    stages: [
      {
        stage: 'Roof-edge and parapet detailing',
        image: '/assets/epifanio/projects/industrial-technician-flashing-ventilator-curb.webp',
        width: 810,
        height: 1080,
        alt: 'Technician in green PPE coveralls and safety gloves detailing bituminous sheet membrane around a stainless-steel turbine ventilator concrete curb',
        caption:
          'Hand-fitted bituminous sheet membrane flashing around a turbine roof ventilator curb with safety gear and heating equipment on deck.'
      },
      {
        stage: 'Installation progress',
        image: '/assets/epifanio/projects/industrial-roof-ventilators-membrane-crew-overview.webp',
        width: 809,
        height: 1080,
        alt: 'Crew members in hard hats and high-visibility vests inspecting parapet junctions across a bituminous membrane roof deck fitted with turbine ventilators',
        caption:
          'Active site supervision and perimeter parapet detailing across a large-span membrane-waterproofed roof slab with turbine ventilator curbs.'
      },
      {
        stage: 'Roof-edge and parapet detailing',
        image: '/assets/epifanio/projects/industrial-turbine-ventilator-sealed-plinth-detail.webp',
        width: 809,
        height: 1080,
        alt: 'Close-up of stainless-steel turbine roof ventilator seated on a bituminous-wrapped square concrete pedestal across an industrial roof deck',
        caption:
          'Close-up of bituminous membrane sealing wrapped cleanly over a square concrete ventilator pedestal and deck junction.'
      },
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/industrial-roof-ventilator-plinths-membrane-team.webp',
        width: 809,
        height: 1080,
        alt: 'Waterproofing team working near parapet walls across a wide flat roof covered with overlapping bituminous sheet membranes and sealed ventilator plinths',
        caption:
          'Continuous overlapping bituminous sheet rolls across the main roof field and wrapped ventilator plinths with crew working along the parapet.'
      },
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/industrial-roof-membrane-ventilators-plant-backdrop.webp',
        width: 809,
        height: 1080,
        alt: 'Large industrial roof deck clad in dark bituminous sheet membrane with sealed ventilator plinths and distant industrial plant towers',
        caption:
          'Overlapping bituminous sheet membrane field and sealed ventilator bases overlooking surrounding industrial structures.'
      },
      {
        stage: 'Installation progress',
        image: '/assets/epifanio/projects/industrial-flat-roof-membrane-ventilator-rows.webp',
        width: 809,
        height: 1080,
        alt: 'Long perspective across a multi-bay industrial flat roof covered in bituminous sheet membrane with rows of mounted turbine ventilators',
        caption:
          'Extended roof bay coverage showing aligned bituminous membrane runs and rows of waterproofed ventilator pedestals.'
      },
      {
        stage: 'Membrane application',
        image: '/assets/epifanio/projects/industrial-silver-bituminous-membrane-roof-bay.webp',
        width: 1280,
        height: 720,
        alt: 'Enclosed concrete roof bay lined continuously with reflective silver-finished bituminous sheet membrane across deck and perimeter parapets',
        caption:
          'Reflective silver-coated bituminous sheet membrane laid continuously across an enclosed concrete roof bay and perimeter parapet walls.'
      },
      {
        stage: 'Roof-edge and parapet detailing',
        image: '/assets/epifanio/projects/industrial-silver-bituminous-membrane-parapet-drain.webp',
        width: 720,
        height: 1280,
        alt: 'Reflective silver-finished bituminous sheet membrane covering concrete roof deck, parapet upstands, and a circular drainage opening',
        caption:
          'Reflective bituminous membrane coverage extending up enclosed parapet walls with a circular roof drain opening cut into the deck.'
      }
    ],
    summary:
      'Epifanio Global Services Limited undertook bituminous sheet membrane installation works at the Dangote Cement Plant, Itori, Ogun State, and Nestlé Nigeria Plc, Ota, Ogun State. The project photographs document membrane-covered roof surfaces, roof detailing around ventilation equipment, parapet upstands, and associated installation work.',
    scope: [
      'Application of bituminous sheet membrane systems across industrial roof decks for roof waterproofing',
      'Detailed flashing and sealing around roof penetrations, stainless turbine ventilation equipment, and mounting plinths',
      'Continuous membrane coverage up perimeter parapet walls and around roof drainage openings'
    ],
    specifications: {
      'Service Provided': 'Bituminous Sheet Membrane Installation',
      'Project Category': 'Roofing & Waterproofing',
      'Documented Locations':
        'Dangote Cement Plant (Itori, Ogun State) & Nestlé Nigeria Plc (Ota, Ogun State)',
      'Published Photographs': '8 Combined Site Photographs',
      'Photo Attribution':
        'Combined portfolio documentation covering both facilities; individual photos are not facility-attributed.'
    },
    groupingNote:
      'Combined portfolio entry covering works at Dangote Cement Plant, Itori, Ogun State, Nigeria, and Nestlé Nigeria Plc, Ota, Ogun State, Nigeria. Individual photographs have not been assigned to a specific facility.'
  }
];
