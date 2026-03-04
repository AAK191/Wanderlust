const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description:
      "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b"
    },
    price: 1500,
    location: "Malibu",
    country: "United States",
    category: "amazing pools",
    geometry: {
      type: "Point",
      coordinates: [-118.7798, 34.0259]
    }
  },

  {
    title: "Modern Loft in Downtown",
    description:
      "Stay in the heart of the city in this stylish loft apartment. Perfect for urban explorers!",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    },
    price: 1200,
    location: "New York City",
    country: "United States",
    category: "iconic cities",
    geometry: {
      type: "Point",
      coordinates: [-74.0060, 40.7128]
    }
  },

  {
    title: "Mountain Retreat",
    description:
      "Unplug and unwind in this peaceful mountain cabin surrounded by nature.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d"
    },
    price: 1000,
    location: "Aspen",
    country: "United States",
    category: "mountains",
    geometry: {
      type: "Point",
      coordinates: [-106.8370, 39.1911]
    }
  },

  {
    title: "Historic Villa in Tuscany",
    description:
      "Experience the charm of Tuscany in this beautifully restored villa.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
    },
    price: 2500,
    location: "Florence",
    country: "Italy",
    category: "castles",
    geometry: {
      type: "Point",
      coordinates: [11.2558, 43.7696]
    }
  },

  {
    title: "Secluded Treehouse Getaway",
    description:
      "Live among the treetops in this unique treehouse retreat.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4"
    },
    price: 800,
    location: "Portland",
    country: "United States",
    category: "farms",
    geometry: {
      type: "Point",
      coordinates: [-122.6765, 45.5231]
    }
  },

  {
    title: "Beachfront Paradise",
    description:
      "Step out of your door onto the sandy beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9"
    },
    price: 2000,
    location: "Cancun",
    country: "Mexico",
    category: "trending",
    geometry: {
      type: "Point",
      coordinates: [-86.8515, 21.1619]
    }
  },

  {
    title: "Ski-In/Ski-Out Chalet",
    description:
      "Hit the slopes right from your doorstep in the Swiss Alps.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb"
    },
    price: 3000,
    location: "Verbier",
    country: "Switzerland",
    category: "mountains",
    geometry: {
      type: "Point",
      coordinates: [7.2263, 46.0967]
    }
  },

  {
    title: "Safari Lodge in the Serengeti",
    description:
      "Experience the thrill of the wild in Tanzania.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e"
    },
    price: 4000,
    location: "Serengeti",
    country: "Tanzania",
    category: "trending",
    geometry: {
      type: "Point",
      coordinates: [34.6857, -2.3333]
    }
  },

  {
    title: "Beachfront Bungalow in Bali",
    description:
      "Relax on the sandy shores of Bali.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602391833977-358a52198938"
    },
    price: 1800,
    location: "Bali",
    country: "Indonesia",
    category: "amazing pools",
    geometry: {
      type: "Point",
      coordinates: [115.1889, -8.4095]
    }
  },

  {
    title: "Luxury Villa in the Maldives",
  
    description:
      "Indulge in luxury in this overwater villa.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000"
    },
    price: 6000,
    location: "Maldives",
    country: "Maldives",
    category: "amazing pools",
    geometry: {
      type: "Point",
      coordinates: [73.2207, 3.2028]
    }
  },

  {
  title: "Cliffside Santorini Escape",
  description:
    "Enjoy breathtaking sunset views from this whitewashed cliffside home overlooking the Aegean Sea.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  price: 2800,
  location: "Santorini",
  country: "Greece",
  category: "iconic cities",
  geometry: {
    type: "Point",
    coordinates: [25.4615, 36.3932]
  }
},

{
  title: "Desert Dome in Dubai",
  description:
    "Experience luxury in the heart of the desert with modern amenities and stunning sand dune views.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  price: 3500,
  location: "Dubai",
  country: "United Arab Emirates",
  category: "trending",
  geometry: {
    type: "Point",
    coordinates: [55.2708, 25.2048]
  }
},

{
  title: "Lakeview Cabin in Canada",
  description:
    "Cozy wooden cabin with panoramic lake views and peaceful surroundings.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
  },
  price: 1400,
  location: "Banff",
  country: "Canada",
  category: "mountains",
  geometry: {
    type: "Point",
    coordinates: [-115.5708, 51.1784]
  }
},

{
  title: "Parisian Apartment Near Eiffel Tower",
  description:
    "Charming apartment just steps away from iconic Paris landmarks.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a"
  },
  price: 2200,
  location: "Paris",
  country: "France",
  category: "iconic cities",
  geometry: {
    type: "Point",
    coordinates: [2.3522, 48.8566]
  }
},

{
  title: "Amazon Rainforest Eco Lodge",
  description:
    "Reconnect with nature in this sustainable eco lodge deep in the rainforest.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  },
  price: 1700,
  location: "Manaus",
  country: "Brazil",
  category: "farms",
  geometry: {
    type: "Point",
    coordinates: [-60.0217, -3.1190]
  }
},

{
  title: "Tokyo Skyline Penthouse",
  description:
    "Modern high-rise penthouse with stunning views of the Tokyo skyline.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e"
  },
  price: 3200,
  location: "Tokyo",
  country: "Japan",
  category: "iconic cities",
  geometry: {
    type: "Point",
    coordinates: [139.6503, 35.6762]
  }
},

{
  title: "Countryside Farmhouse in England",
  description:
    "Traditional farmhouse surrounded by green fields and rolling hills.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb"
  },
  price: 1300,
  location: "Cotswolds",
  country: "United Kingdom",
  category: "farms",
  geometry: {
    type: "Point",
    coordinates: [-1.8433, 51.8330]
  }
},

{
  title: "Overwater Bungalow in Bora Bora",
  description:
    "Crystal-clear waters and private deck access make this a tropical paradise.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1602391833977-358a52198938"
  },
  price: 5500,
  location: "Bora Bora",
  country: "French Polynesia",
  category: "amazing pools",
  geometry: {
    type: "Point",
    coordinates: [-151.7415, -16.5004]
  }
},

{
  title: "Snowy Igloo Stay in Finland",
  description:
    "Sleep under the northern lights in this magical glass igloo.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1519681393784-d120267933ba"
  },
  price: 2600,
  location: "Rovaniemi",
  country: "Finland",
  category: "mountains",
  geometry: {
    type: "Point",
    coordinates: [25.7294, 66.5039]
  }
},

{
  title: "Clifftop Retreat in Cape Town",
  description:
    "Modern retreat with breathtaking ocean and mountain views.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"
  },
  price: 2400,
  location: "Cape Town",
  country: "South Africa",
  category: "trending",
  geometry: {
    type: "Point",
    coordinates: [18.4241, -33.9249]
  }
}

];

export default { data: sampleListings };
