/* ================================================================
   alvinxwang.com — all site content lives here.
   Add a show: copy a block, fill it in. Nothing else to touch.

   Fields:
     title      : "Hadestown"
     year       : "2025"                       (free text: "2026 Fall", "2027 Winter", "")
     role       : "Production Stage Manager"
     venue      : "Wirtz Center"
     discipline : "sm" | "creative" | "cs"     (which sub-page it appears on)
     status     : "upcoming"                   (omit for past work)
     image      : "images/your-photo.jpg"      (leave "" to show a placeholder)
     link       : "project-name.html"          (optional — where the title links to;
                                                defaults to the discipline page)
     featured   : true                         (optional — also shows as a big image
                                                on the home page; flag any 2-4)
     hero       : true                         (optional — put this photo behind the
                                                home headline. If nothing is flagged
                                                hero, the featured photos are used;
                                                with no photos at all the headline
                                                just sits on the dark.)
     blurb      : "One line of context."       (optional)

   Home page shows SITE.works in the order written below.
   ================================================================ */
window.SITE = {

  /* Right side of the home masthead */
  upcoming: [
    "Elektra Libretto",
    "Feeding Beatrice",
    "Dolphin DS84"
  ],

  works: [

    /* ---------------- Upcoming ---------------- */
    { title:"Elektra Libretto", year:"2026 Summer", role:"Scenic Designer",
      venue:"Grand Neobay Cultural Arts Center", discipline:"creative", status:"upcoming", image:"", link:"" },

    { title:"Feeding Beatrice", year:"2026 Fall", role:"Production Stage Manager",
      venue:"Wirtz Center", discipline:"sm", status:"upcoming", image:"", link:"" },

    { title:"Dolphin DS84", year:"2027 Winter", role:"Associate Technical Director",
      venue:"Cahn Auditorium", discipline:"creative", status:"upcoming", image:"", link:"" },

    { title:"Order of the Flies", year:"", role:"Technical Director",
      venue:"", discipline:"creative", status:"upcoming", image:"", link:"",
      blurb:"A live-interactive immersive theatre experience. Directed by Ghino Lee." },

    /* ---------------- Stage management + creative ---------------- */
    { title:"The Hidden Treasure", year:"2026", role:"Stage Management Consultant",
      venue:"EighthDay Theatre Company · Struble Theater", discipline:"sm", image:"", link:"" },

    { title:"Caucasian Chalk Circle", year:"2026", role:"Assistant Stage Manager",
      venue:"Wirtz Center", discipline:"sm", image:"", link:"" },

    { title:"Footloose · Dolphin DS83", year:"2026", role:"Assistant Technical Director",
      venue:"The Dolphin Show", discipline:"creative", image:"", featured:true, link:"" },

    { title:"The Mark of Han", year:"2025", role:"Stage Manager",
      venue:"Shanley Pavilion", discipline:"sm", image:"", link:"" },

    { title:"Hadestown", year:"2025", role:"Production Stage Manager",
      venue:"Northfield Mount Hermon", discipline:"sm", image:"", featured:true, link:"" },

    { title:"Mayfly · 蜉蝣", year:"2024", role:"Lighting Designer",
      venue:"", discipline:"creative", image:"", featured:true, link:"" },

    { title:"Twelfth Night", year:"2024", role:"Lighting Design · Technical Direction",
      venue:"Northfield Mount Hermon", discipline:"creative", image:"", link:"" },

    { title:"Ticking Chains", year:"2024", role:"Projection · New Media",
      venue:"", discipline:"creative", image:"", link:"" },

    /* ---------------- CS ---------------- */
    { title:"Stage Management Tool", year:"", role:"Live production tooling",
      venue:"", discipline:"cs", image:"", link:"" },

    { title:"AutoDub", year:"", role:"Automatic dubbing pipeline",
      venue:"SPICE Lab", discipline:"cs", image:"", link:"" },

    { title:"Post-Processing Pipeline", year:"", role:"Image aesthetics pipeline",
      venue:"", discipline:"cs", image:"", link:"" }

  ]
};
