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
      venue:"Wirtz Center", discipline:"sm", id:"chalk-circle",
      image:"images/chalk-circle/hero.jpg",
      project:{
        keyart:"images/chalk-circle/keyart.jpg",
        keyartAlt:"The Caucasian Chalk Circle production artwork",
        eyebrow:"Wirtz Center · Winter 2026",
        sub:"Bertolt Brecht, translated by Alistair Beaton · Directed by Kathryn Walsh",
        hero:"images/chalk-circle/hero.jpg",
        heroAlt:"the chalk circle scene, the company pulling at the child",
        heroCap:"The chalk circle. Photo: Jonathan Kirn / Wirtz Center.",
        facts:[
          ["Playwright","Bertolt Brecht"],
          ["Translation","Alistair Beaton"],
          ["Director","Kathryn Walsh"],
          ["Role","Assistant Stage Manager"],
          ["Production Stage Manager","AJ Dickerson"],
          ["Venue","Josephine Louis Theater"],
          ["Season","Winter 2026"],
          ["Original music","Justin Cavazos"],
          ["Scenic design","A Inn Doo"],
          ["Lighting design","Rembrandt Pieplenbosch"],
          ["Costume design","Mackenzie Mitchell"],
          ["Puppet design","Liam Jeninga"],
          ["Photography","Jonathan Kirn / Wirtz Center"]
        ],
        statement:[
          "Assistant stage manager on Brecht's parable at the Josephine Louis Theater, directed by Kathryn Walsh. The show carried live original music, puppets, and a fly rail moving more than a dozen bars, run by a crew of eleven.",
          "I built and ran the master run sheet: every preset, fly move, scene shift and crew assignment from call through post-show, written so any one of eleven people could pick it up and know exactly what they owned. I adapted the props tracking plot from Marilena Kolokotsa's template to follow each object through its entrances, exits and hand-offs, and maintained the entrance and exit sheet tracking every actor against page numbers."
        ],
        blocks:[
          { type:"pair", heading:"In performance",
            items:[
              { src:"images/chalk-circle/lantern.jpg", cap:"Photo: Jonathan Kirn / Wirtz Center." },
              { src:"images/chalk-circle/elevated.jpg", cap:"Photo: Jonathan Kirn / Wirtz Center." }
            ] },
          { type:"full", src:"images/chalk-circle/company-dance.jpg",
            cap:"The full company. Photo: Jonathan Kirn / Wirtz Center." },
          { type:"pair", heading:"Master run sheet",
            items:[
              { src:"images/chalk-circle/run-1.jpg", cap:"Pre-show: generals, fly rail, stage right presets." },
              { src:"images/chalk-circle/run-2.jpg", cap:"Running the show, cue by cue against crew assignments." }
            ] },
          { type:"pair", heading:"Props tracking plot",
            items:[
              { src:"images/chalk-circle/props-1.jpg", cap:"Presets by actor and character, with location and hand-off notes." },
              { src:"images/chalk-circle/props-2.jpg", cap:"Tracking through the act: object, exit, entrance, where." }
            ] },
          { type:"scroll", heading:"Entrance and exit sheet",
            src:"images/chalk-circle/entrance-exit-full.jpg",
            label:"Entrance and exit sheet, scroll sideways",
            alt:"wide grid tracking every actor's entrances and exits against page numbers",
            cap:"Every actor down the side, every page of the script across the top. Scroll to the end of Act Two." },
          { type:"files", heading:"Paperwork",
            items:[
              { label:"Entrance and exit sheet", href:"files/ccc-entrance-exit-sheet.xlsx", meta:"XLSX · 24 actors × 125 pages" }
            ] },
          { type:"full", heading:"Company", src:"images/chalk-circle/company.jpg",
            cap:"Cast, crew and creative team. Photo: Jonathan Kirn / Wirtz Center." }
        ]
      } },

    { title:"Footloose · Dolphin DS83", year:"2026", role:"Assistant Technical Director",
      venue:"The Dolphin Show", discipline:"creative", image:"", featured:true, link:"" },

    { title:"The Mark of Han", year:"2025", role:"Stage Manager",
      venue:"Shanley Pavilion", discipline:"sm", image:"", link:"" },

    { title:"Hadestown", year:"2025", role:"Production Stage Manager",
      venue:"Northfield Mount Hermon", discipline:"sm", image:"", featured:true, link:"" },

    { title:"Mayfly · 蜉蝣", year:"2024", role:"Lighting Designer",
      venue:"", discipline:"creative", image:"", featured:true, link:"" },

    { title:"The Maids", year:"2024", role:"Scenic Designer",
      venue:"Lois Chiles Theater", discipline:"creative", id:"the-maids",
      image:"images/the-maids/hero.jpg",
      project:{
        eyebrow:"Deconstruction of the Power",
        sub:"Jean Genet · scenic design · 1:30 model",
        hero:"images/the-maids/hero.jpg",
        heroAlt:"lit 1:30 model, mirrored panels under magenta and blue",
        heroCap:"Final set under colour. Paper board, mirror sheet and fabric at 1:30.",
        facts:[
          ["Playwright","Jean Genet"],
          ["Role","Scenic Designer"],
          ["Scaled to","Lois Chiles Theater"],
          ["Model scale","1:30"],
          ["Materials","Paper board, mirror sheet, fabric"],
          ["Year","Summer 2024"],
          ["Photography & lighting","Alvin Wang"]
        ],
        statement:[
          "A reinterpretation of Jean Genet's The Maids for the stage. In the play power is fluid; in reality it stays fixed. In the eyes of the mistress the two maids remain slaves and appendages, their nature unchanged. Murder becomes more than killing: it is the only way left for them to overturn the order above them and take back a self of their own.",
          "Everything centres on the wardrobe. It is the focal point of the stage and the axis the narrative turns on, and it is also a psychological space for all three characters — the prison the maids live inside.",
          "Rather than build the room naturalistically, the design uses geometric abstraction for both the architecture and the furniture. The open, structured surfaces let light pass through the set instead of stopping at it, which is what carries the atmosphere."
        ],
        blocks:[
          { type:"trio", heading:"Three sets",
            items:[
              { src:"images/the-maids/set-1.jpg", title:"Set 1",
                text:"A diagonal view into the room with bed, cloakroom and dressing table. Twelve-foot flats mark the boundary and stretch the vertical, while the rest of the furniture spreads downstage to open the space. Mirrors and layered flats build depth and mystery as Claire changes." },
              { src:"images/the-maids/set-2.jpg", title:"Set 2",
                text:"A new angle through grand door frames at the proscenium, as if looking into the suite. Entrances and exits become visible to the audience. A screen isolates the living room from where Claire prepares the poisoned tea, splitting the space in two." },
              { src:"images/the-maids/set-3.jpg", title:"Set 3",
                text:"The climax. Everything but the bed vanishes and the void around it forms a vacuum, sharpening the characters' madness during the role-play. When Claire dies the turntable lifts the bed, pushing the finale outside the room." }
            ] },
          { type:"pair", heading:"Research and drawing",
            items:[
              { src:"images/the-maids/moodboard.jpg", cap:"Mood board." },
              { src:"images/the-maids/sketches.jpg", cap:"Plan of the room and design sketches, tracking the maid's path from bed to dressing table to mirrored hall." }
            ] },
          { type:"full", heading:"The model",
            src:"images/the-maids/wide-truss.jpg",
            cap:"The 1:30 model in the studio, dressed and rigged for photography." },
          { type:"grid",
            items:[
              { src:"images/the-maids/model-front.jpg", cap:"Front elevation: arches and grid flats." },
              { src:"images/the-maids/model-angle.jpg", cap:"Three-quarter view showing the platform break." },
              { src:"images/the-maids/model-arches.jpg", cap:"Arch wall alone." },
              { src:"images/the-maids/model-side.jpg", cap:"Side view: depth of the cloakroom." },
              { src:"images/the-maids/plan-overhead.jpg", cap:"Overhead, close to the ground plan." },
              { src:"images/the-maids/model-open.jpg", cap:"Opened out for the diagonal sightline." }
            ] },
          { type:"grid", heading:"Mirror and figures",
            items:[
              { src:"images/the-maids/mirror-dressed.jpg", cap:"Mirror sheet folded into faceted panels." },
              { src:"images/the-maids/mirror-detail.jpg", cap:"Detail: reflections multiply the room." },
              { src:"images/the-maids/model-figures.jpg", cap:"Scale figures set the sightlines." },
              { src:"images/the-maids/model-final.jpg", cap:"Dressed model, unlit." }
            ] },
          { type:"grid", heading:"Lighting studies",
            items:[
              { src:"images/the-maids/lit-magenta.jpg", cap:"Magenta wash through the grid flats." },
              { src:"images/the-maids/lit-violet.jpg", cap:"Low violet, single source." },
              { src:"images/the-maids/lit-crimson.jpg", cap:"Crimson: the climax state." },
              { src:"images/the-maids/lit-coral.jpg", cap:"Warm angle catching the mirror facets." }
            ] },
          { type:"full", heading:"Process",
            src:"images/the-maids/process-build.jpg",
            cap:"Lighting the model by hand on the bench." }
        ]
      } },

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
