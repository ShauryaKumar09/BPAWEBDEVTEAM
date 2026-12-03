/*
 * Marlowby content data.
 * Loaded as a classic <script> (not fetch/JSON) so the site works when opened from disk.
 * Everything here is FICTIONAL, made up for a BPA Website Design competition entry.
 */
window.MARLOWBY = {
  currentCity: "savannah",

  // Demo member for account.html. Fictional. Change the name or home city here.
  member: {
    name: "Pat Rivera", plan: "weekender", since: "August 2026",
    home: { name: "Columbus", state: "OH", geo: [-83.00, 39.96] },
    received: ["new-orleans", "duluth", "tucson"],
    nextMonth: "January 2027",
    shipment: {
      day: 3, arrives: "Thursday, December 18",
      stops: [
        { day: 1, name: "Savannah", state: "GA", note: "Packed at Bay Street Roasters' warehouse", geo: [-81.10, 32.08] },
        { day: 2, name: "Atlanta", state: "GA", note: "Sorted at the regional hub", geo: [-84.39, 33.75] },
        { day: 3, name: "Nashville", state: "TN", note: "On the truck north", geo: [-86.78, 36.16] },
        { day: 4, name: "Louisville", state: "KY", note: "Out of the last hub", geo: [-85.76, 38.25] },
        { day: 5, name: "Columbus", state: "OH", note: "Out for delivery", geo: [-83.00, 39.96] }
      ]
    }
  },

  cities: [
    {
      id: "savannah", geo: [-81.10, 32.08], name: "Savannah", state: "GA", month: "December 2026", boxNo: 14, current: true,
      photo: "savannah", photoAlt: "A fountain in a Savannah square framed by live oaks hung with Spanish moss",
      url: "cities/savannah.html",
      blurb: "Twenty-two shaded squares, a working riverfront and a food culture built on Lowcountry kitchens."
    },
    {
      id: "tucson", geo: [-110.97, 32.22], name: "Tucson", state: "AZ", month: "November 2026", boxNo: 13,
      photo: "tucson", photoAlt: "Saguaro cactus in front of a desert mountain range near Tucson",
      url: "cities/tucson.html",
      blurb: "Sonoran desert flavors: prickly pear, mesquite and chiles roasted over open flame."
    },
    {
      id: "duluth", geo: [-92.10, 46.78], name: "Duluth", state: "MN", month: "October 2026", boxNo: 12,
      photo: "duluth", photoAlt: "Duluth's harbor and lift bridge seen through autumn trees",
      url: "cities/duluth.html",
      blurb: "A port city on Lake Superior, built for cold water, wool and long autumns."
    },
    {
      id: "new-orleans", geo: [-90.07, 29.95], name: "New Orleans", state: "LA", month: "September 2026", boxNo: 11,
      photo: "neworleans", photoAlt: "A French Quarter building with iron balconies in New Orleans",
      url: "cities/new-orleans.html",
      blurb: "Chicory coffee, brass bands and recipes passed down through Creole kitchens."
    }
  ],

  makers: [
    { id: "tybee-tide", name: "Tybee Tide Hot Sauce", city: "savannah", neighborhood: "Starland District", category: "Pantry",
      photo: "sauce", photoAlt: "Bottles of small-batch hot sauce on a shop shelf",
      line: "Small-batch datil pepper sauce bottled two blocks from Forsyth Park.",
      story: "Marcus Bell started Tybee Tide in his apartment kitchen with datil peppers his grandmother grew on the coast. Five years later he bottles 400 cases a month and still hand-labels every one." },
    { id: "moss-marsh", name: "Moss & Marsh Candle Co.", city: "savannah", neighborhood: "Starland District", category: "Home",
      photo: "candle", photoAlt: "A lit candle in a glass jar on a wooden table",
      line: "Soy candles poured to smell like a shaded square in July.",
      story: "Renée Calloway pours every candle in a converted garage studio. Her Live Oak scent took two years to get right: cedar, magnolia and a little river air." },
    { id: "bay-street", name: "Bay Street Roasters", city: "savannah", neighborhood: "Historic District", category: "Pantry",
      photo: "coffee", photoAlt: "Kraft paper coffee bags with white labels",
      line: "A riverfront roastery working with two farmer co-ops.",
      story: "Bay Street roasts in a former cotton warehouse on the river. Owners Ana and Luis Ortega buy directly from two co-ops and publish what they pay." },
    { id: "lowcountry-table", name: "Lowcountry Table", city: "savannah", neighborhood: "Thomas Square", category: "Experience",
      photo: "flatlay", photoAlt: "A cozy flat lay with a wrapped gift, coffee and a photo print",
      line: "A family diner's shrimp-and-grits night, written down for you.",
      story: "The Greene family has run Lowcountry Table since 1987. For this box they wrote down their Sunday supper for the first time." },
    { id: "forsyth-paper", name: "Forsyth Paper Goods", city: "savannah", neighborhood: "Victorian District", category: "Craft",
      photo: "maker", photoAlt: "A maker at her workbench in a sunlit studio, packing kraft paper bags",
      line: "Letterpress postcards of the city's squares.",
      story: "June Whitaker prints on a 1920s press she restored herself. Every Marlowby box gets her postcard of Chippewa Square." },
    { id: "river-street-sweets", name: "Riverside Pralines", city: "savannah", neighborhood: "Historic District", category: "Pantry",
      photo: "store", photoAlt: "A shop window sign that thanks customers for supporting local business",
      line: "Pecan pralines cooked in copper kettles.",
      story: "A third-generation candy shop that still cooks every batch in copper. The window sign went up in 2020 and never came down." },

    { id: "sonoran-pantry", name: "Sonoran Pantry", city: "tucson", neighborhood: "Barrio Viejo", category: "Pantry",
      photo: "tucson", photoAlt: "Saguaro cactus in front of a desert mountain range",
      line: "Prickly pear jam and mesquite flour from wild-harvested pods.",
      story: "Sonoran Pantry harvests mesquite pods by hand each June and mills them in small batches." },
    { id: "adobe-wick", name: "Adobe Wick", city: "tucson", neighborhood: "Fourth Avenue", category: "Home",
      photo: "candle", photoAlt: "A lit candle in a glass jar on a wooden table",
      line: "Creosote-scented candles that smell like desert rain.",
      story: "Adobe Wick bottles the smell of a monsoon storm, the scent locals wait for all summer." },

    { id: "north-shore-wool", name: "North Shore Wool", city: "duluth", neighborhood: "Canal Park", category: "Craft",
      photo: "duluth", photoAlt: "Duluth's harbor and lift bridge seen through autumn trees",
      line: "Wool socks knit from Minnesota sheep.",
      story: "North Shore Wool works with three family farms within 100 miles of the lake." },
    { id: "lakewalk-provisions", name: "Lakewalk Provisions", city: "duluth", neighborhood: "Lincoln Park", category: "Pantry",
      photo: "coffee", photoAlt: "Kraft paper coffee bags with white labels",
      line: "Wild rice soup mix from Ojibwe-harvested rice.",
      story: "Lakewalk buys hand-harvested wild rice from the Fond du Lac Band and packs it in Duluth." },

    { id: "chicory-house", name: "Chicory House", city: "new-orleans", neighborhood: "Bywater", category: "Pantry",
      photo: "coffee", photoAlt: "Kraft paper coffee bags with white labels",
      line: "Dark roast with chicory, ground the old way.",
      story: "Chicory House roasts in the Bywater and grinds chicory root in-house." },
    { id: "second-line-records", name: "Second Line Records", city: "new-orleans", neighborhood: "Tremé", category: "Experience",
      photo: "neworleans", photoAlt: "A French Quarter building with iron balconies",
      line: "A brass-band single pressed in town.",
      story: "A two-person label that records Tremé brass bands live and presses small vinyl runs." }
  ],

  // model: which 3D shape stands in for the product in the box story (bottle, candle, bag, cards, tin, jar).
  products: [
    { id: "datil-sauce", name: "Datil Pepper Hot Sauce", model: "bottle", maker: "tybee-tide", city: "savannah" },
    { id: "live-oak-candle", name: "Live Oak Soy Candle", model: "candle", maker: "moss-marsh", city: "savannah" },
    { id: "riverfront-blend", name: "Riverfront Blend, 8 oz", model: "bag", maker: "bay-street", city: "savannah" },
    { id: "supper-guide", name: "A Lowcountry Supper Guide", maker: "lowcountry-table", city: "savannah" },
    { id: "square-postcards", name: "Letterpress Square Postcards", model: "cards", maker: "forsyth-paper", city: "savannah" },
    { id: "pecan-pralines", name: "Copper Kettle Pecan Pralines", model: "tin", maker: "river-street-sweets", city: "savannah" },
    { id: "datil-jelly", name: "Datil Pepper Jelly", model: "jar", maker: "tybee-tide", city: "savannah" },
    { id: "magnolia-melts", name: "Magnolia Wax Melts", model: "tin", maker: "moss-marsh", city: "savannah" },
    { id: "riverfront-decaf", name: "Riverfront Decaf, 4 oz", model: "bag", maker: "bay-street", city: "savannah" },
    { id: "prickly-pear-jam", name: "Prickly Pear Jam", model: "jar", maker: "sonoran-pantry", city: "tucson" },
    { id: "mesquite-flour", name: "Mesquite Flour", model: "bag", maker: "sonoran-pantry", city: "tucson" },
    { id: "monsoon-candle", name: "Monsoon Candle", model: "candle", maker: "adobe-wick", city: "tucson" },
    { id: "wool-socks", name: "Lake Wool Socks", model: "bag", maker: "north-shore-wool", city: "duluth" },
    { id: "wild-rice-soup", name: "Wild Rice Soup Mix", model: "bag", maker: "lakewalk-provisions", city: "duluth" },
    { id: "chicory-coffee", name: "Chicory Dark Roast", model: "bag", maker: "chicory-house", city: "new-orleans" },
    { id: "brass-single", name: "Tremé Brass 7-inch Single", model: "cards", maker: "second-line-records", city: "new-orleans" }
  ],

  /* Photo credits. All are stand-ins for team photography (see Works Cited). Accessed December 1, 2026. */
  photos: [
    { file: "hero", by: "Raymond Petrik", title: "Brown gift boxes tied with red and white twine", url: "https://unsplash.com/photos/kZdXeTKZFaY" },
    { file: "savannah", by: "Jonah Townsley", title: "Ornate fountain in a green park with moss-draped oak trees", url: "https://unsplash.com/photos/lNxU7S2jM4A" },
    { file: "maker", by: "Filipp Romanovski", title: "Woman working at a desk with craft supplies", url: "https://unsplash.com/photos/ag5H7Nqbf9U" },
    { file: "sauce", by: "Sticker Mule", title: "Person holding brown glass bottles", url: "https://unsplash.com/photos/mEYQyahGEqQ" },
    { file: "candle", by: "Natali Martynova", title: "A lit candle sitting on top of a table", url: "https://unsplash.com/photos/CUoyo6Pz0pU" },
    { file: "coffee", by: "Monaz Hastam", title: "Brown paper bags with white labels stacked together", url: "https://unsplash.com/photos/7I0rU4R1OA8" },
    { file: "store", by: "Steph Quernemoen", title: "Thank you for supporting local sign on window", url: "https://unsplash.com/photos/2vBTXkv-N20" },
    { file: "flatlay", by: "Stacy", title: "Cozy holiday flat lay with gift, coffee, and decor", url: "https://unsplash.com/photos/T3-2m-Xs7ZM" },
    { file: "tucson", by: "JC Cervantes", title: "A large mountain with a bunch of cactus in the foreground", url: "https://unsplash.com/photos/O4D46uY93Ow" },
    { file: "duluth", by: "Nick Ringsmuth", title: "Harbor with bridge and distant cityscape under autumn trees", url: "https://unsplash.com/photos/S5bAFoqApYQ" },
    { file: "neworleans", by: "Rosie Kerr", title: "Brown and gray 3-story building", url: "https://unsplash.com/photos/nUkxLPE5Fto" }
  ]
};
