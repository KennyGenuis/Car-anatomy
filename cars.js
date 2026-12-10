/* ============================================================================
   CAR ANATOMY — car configuration
   ----------------------------------------------------------------------------
   Every car on the site is one object in CAR_ANATOMY_CARS below. The page builds
   the Garage, Anatomy (3D + Inspect Mode), Performance, Sound Lab and Compare
   sections from this file, so adding a car means adding an object here and its
   asset files next to the page — no layout or interaction code changes.

   Only what a car provides is shown:
     • no `anatomy`            → no 3D section for that car
     • `anatomy` without `inspect` (or a view left out) → those Inspect buttons are hidden
     • `engine` without `engine.audio` (or its files are missing)
                                → Sound Lab runs silently with a clear "no recording" state
     • no `engine`             → no Sound Lab for that car
     • Compare appears once there are 2 or more cars.

   Units: 3D positions are in page units after loading (every model is scaled to
   ~6.6 units long by anatomy.fit, +Z = front, +X = driver side, +Y = up). Camera az/el are in
   degrees (az 0 = from the front, 90 = driver side, 180 = from behind).
   The Porsche entry is the smallest complete example for adding more cars.
   ========================================================================== */
window.CAR_ANATOMY_CARS = [
  {
    id: 'porsche-911-gt3-rs-992',
    featured: true,                         // shown on the homepage as "Featured car" and opened first
    make: 'Porsche',
    model: '911 GT3 RS',
    generation: '992',
    year: 2023,
    trim: '2023 Porsche 911 GT3 RS (992)',
    shortName: 'Porsche 911 GT3 RS',
    summary: 'A naturally aspirated flat-six behind the rear axle, a swan-neck wing and a radiator where the luggage used to be. This model includes the engine, gearbox and suspension.',
    drawing: 'gt3rs',

    specs: {
      power:     { value: 518, unit: 'hp', alt: '386 kW · 525 PS', at: '8,500 rpm' },
      torque:    { value: 465, unit: 'Nm', alt: '343 lb-ft', at: '6,300 rpm' },
      accel:     { value: 3.2, unit: 's', label: '0–100 km/h' },
      topSpeed:  { value: 296, unit: 'km/h', note: '' },
      engine:    '4.0 L naturally aspirated flat-6',
      layout:    'Flat-6 (boxer), rear-mounted',
      displacement: '3,996 cc',
      drivetrain: 'Rear-wheel drive',
      gearbox:   '7-speed PDK dual-clutch',
      redline:   '9,000 rpm'
    },

    anatomy: {
      model: 'porsche_911_gt3_rs.glb',
      label: '2023 PORSCHE 911 GT3 RS',
      fit: { length: 6.6 },        // the model is in metres; scale it to the page's units (the M4 is ~6.6 long) and stand it on the floor
      lengthMetres: 4.572,         // real length, for offsets given in metres
      // the windows were exported as two opaque, mirror-like layers on top of each other, which flicker white at the edges;
      // make both see-through tinted glass so they blend instead (name = material name in the .glb)
      materials: [
        { name: 'TwiXeR_992_glass.004',     color: '#1a1e22', opacity: 0.55, metalness: 0, roughness: 0.05 },   // outer tinted layer (also headlight + rear-light lenses)
        { name: 'TwiXeR_992_glass_int.001', color: '#20252a', opacity: 0.22, metalness: 0, roughness: 0.05 }    // inner layer + windscreen
      ],
      // lamps that glow in Night mode (see the M4 below). This model's material names don't match what they show, so go by node name.
      lights: {
        head: [ { node: /headlight[lr]led\S*(ledlights|headlighthigh|headlight1001)/, intensity: 2.2 },   // LED ring, high beam, 4-point DRL (brighter: they sit behind tinted glass)
                { node: /headlightglass[lr]led/, intensity: 0.12 } ],                                  // the lens itself glows faintly
        tail: [ { node: /fasciaglass\S*antichrome002/ },                                    // full-width light bar
                { node: /fasciamid\S*(brakelight|taillightrunning)/ } ]
      },
      // node names in this model all start with "TwiXeR_992_" (lower-cased + stripped: "twixer992…")
      parts: {
        wing:       { re: /gt3rscarbonwing|gt3rs(left|right)leg/,          dir: [0, 1, -0.25] },
        ducktail:   { re: /gt3rsspoiler/,                                 dir: [0, 0.5, -1] },
        engineLid:  { re: /gt3rstailgate/,                                dir: [0, 1, -0.15] },
        rearBumper: { re: /gt3rsbumperr|bumperbarr|fascia(glass|mid)/,    dir: [0, 0, -1] },
        tips:       { re: /exhausttip3/,                                  dir: [0, -0.1, -1] },
        frontBumper:{ re: /gt3rsbumperf|bumperbarf|radiatorssmall/,       dir: [0, 0, 1] },
        frontLid:   { re: /gt3rscarbonhood/,                              dir: [0, 1, 0.35] },
        lights:     { re: /headlight(glass)?[lr]led/,                     dir: [0, 0, 1] },
        roof:       { re: /gt3rscarbonroof/,                              dir: [0, 1, 0] },
        doors:      { re: /gt3rsdoor[lr]|door[lr](anti)?chromeend|doorpanel[lr]|doorglass[lr]/, dir: 'lateral', ghost: true },
        fenders:    { re: /gt3rsfender[lr]/,                              dir: 'lateral', ghost: true },
        mirrors:    { re: /mirror[lr]\d/,                                 dir: 'lateral' },
        skirts:     { re: /gt3rssideskirts[lr]/,                          dir: 'lateral' },

        seats:      { re: /seatf[lr]|seatsr/,                             dir: [0, 1, 0] },
        dash:       { re: /dash(9000|clock|noclock)|dashaccessories|gaugesscreen|needletacho/, dir: [0, 1, 0.3] },
        steering:   { re: /steer3|signalstalk/,                           dir: [0, 1, 0.15] },
        pedals:     { re: /(brake|clutch|gas)pedal/,                      dir: [0, 0.6, 0.6] },
        shifter:    { re: /shifter/,                                      dir: [0, 1, 0] },

        engine:     { re: /^twixer992engine\d/,                           dir: [0, 1, -0.3] },
        intake:     { re: /intakett/,                                     dir: [0, 1, -0.1] },
        exhaust:    { re: /^twixer992exhaust\d|exhausttt|heatshield/,    dir: [0, -0.3, -1] },
        mufflers:   { re: /muffler/,                                      dir: [0, -0.2, -1] },
        transaxle:  { re: /transaxle/,                                    dir: [0, 0.7, 0.3] },

        radiator:   { re: /^twixer992radiator\d/,                         dir: [0, 1, 0.4] },
        fuelTank:   { re: /fueltank/,                                     dir: [0, 0.8, -0.2] },

        suspFront:  { re: /subframef|lowerarmf|upperarmf|coiloverf|swaybarf|tierodf|steeringbox|hubf|halfshaft(e)?f|difff/, dir: [0, 0.35, 1] },
        suspRear:   { re: /subframer|lowerarmr|upperarmr|coiloverr|pushrod|swaybarr|trailingarmr|hubr|halfshaft(e)?r/,  dir: [0, 0.35, -1] },
        lines:      { re: /brakelines|coolantlines|fuellines|driveshaft/, dir: [0, 1.1, 0] },

        tire:       { re: /^object4\d+$/,                                 dir: 'lateral', ghost: true },
        rim:        { re: /chromewheels20x9/,                             dir: 'lateral', ghost: true },
        brakes:     { re: /brakedisc/,                                    dir: 'lateral' },

        // only ever fade, never move
        body:       { re: /^twixer992body/,                               dir: [0, 0, 0], ghost: true, still: true },
        glass:      { re: /windshield|quarterglass|backlighttint/,        dir: [0, 0, 0], ghost: true, still: true },
        floor:      { re: /underbodygt3rs/,                               dir: [0, 0, 0], ghost: true, still: true }
      },
      chapters: [
        {
          tag: '00 — WHOLE', title: 'Built for one lap.',
          body: 'A 911 that thinks like a race car. Anything that didn’t make it faster around a circuit was questioned, lightened or turned into downforce. Scroll slowly — this one hides an engine, a gearbox and a whole suspension under its skin.',
          rows: [['MODEL', '2023 PORSCHE 911 GT3 RS'], ['ENGINE', '4.0 L FLAT-6 · 9,000 RPM'], ['OUTPUT', '525 PS / 465 NM', 'text-[#CCFF00]']],
          cam: { az: 38, el: 11, d: 14, t: [0, 0.9, 0] }, side: -1, parts: {}, ghost: {},
          anchor: { part: 'wing' },
        },
        {
          tag: '01 — AIR', title: 'Pressed into the road.',
          body: 'The swan-neck wing hangs from above so the air under it stays clean. Wing and front flaps can flatten at the press of a button (DRS) for the straights. At 285 km/h the whole car generates up to 860 kg of downforce.',
          rows: [['WING', 'SWAN-NECK · DRS'], ['DOWNFORCE', '860 KG @ 285 KM/H'], ['PARTS', null]],
          cam: { az: 145, el: 18, d: 12, t: [0, 1.2, -1.5] }, side: 1,
          parts: { wing: 1.3, ducktail: 0.7, frontBumper: 1.1, frontLid: 0.8, lights: 0.6 }, ghost: {},
          anchor: { part: 'wing' },
        },
        {
          tag: '02 — SHELL', title: 'Carbon where it counts.',
          body: 'Doors, front wings, roof and front lid are carbon-fibre reinforced plastic. Less mass up high and at the corners, where the car feels it most when it changes direction.',
          rows: [['PANELS', 'CFRP DOORS, WINGS, ROOF, LID'], ['PARTS', null]],
          cam: { az: 62, el: 12, d: 12.5, t: [1.0, 0.9, 0.2] }, side: -1,
          parts: { doors: 1.6, fenders: 1.2, roof: 1.3, mirrors: 1.9, skirts: 1.0 }, ghost: {},
          anchor: { part: 'doors', pick: 'x+' },
        },
        {
          tag: '03 — COCKPIT', title: 'Nothing between you and the road.',
          body: 'Bucket seats, a wheel with paddles for the PDK and an analogue rev counter in the centre that reads to nine thousand. The cabin is built around one job: knowing exactly what the car is doing.',
          rows: [['TACHO', 'ANALOGUE, TO 9,000 RPM'], ['GEARBOX', '7-SPEED PDK'], ['PARTS', null]],
          cam: { az: 55, el: 30, d: 11, t: [0, 1.0, 0] }, side: 1,
          parts: { doors: 1.6, roof: 2.0, seats: 1.4, dash: 0.9, steering: 2.0, pedals: 0.9, shifter: 1.6 },
          ghost: { body: 1, glass: 1, doors: 1, fenders: 1 },
          anchor: { part: 'steering' },
        },
        {
          tag: '04 — HEART', title: 'Behind you, 9,000 rpm.',
          body: 'The engine sits behind the rear axle, as it has in every 911. Four litres, six horizontally opposed cylinders, no turbochargers. Its exhaust runs into silencers under the rear and leaves through two centre tailpipes.',
          rows: [['ENGINE', '4.0 L NA FLAT-6'], ['REDLINE', '9,000 RPM'], ['PARTS', null]],
          cam: { az: 150, el: 26, d: 11, t: [0, 1.0, -2.0] }, side: -1,
          parts: { wing: 1.6, ducktail: 1.2, engineLid: 1.4, rearBumper: 1.4, tips: 1.6, engine: 1.0, intake: 1.5, exhaust: 0.7, mufflers: 1.1, transaxle: 0.5 },
          ghost: { body: 1, glass: 1, fenders: 1 },
          anchor: { part: 'engine' },
        },
        {
          tag: '05 — NOSE', title: 'A radiator where the luggage was.',
          body: 'Most 911s carry luggage up front. The GT3 RS gives that space to one large central radiator, which frees the sides of the nose for aerodynamics. The fuel tank sits just behind it.',
          rows: [['COOLING', 'CENTRAL RADIATOR'], ['PARTS', null]],
          cam: { az: 28, el: 22, d: 10.5, t: [0, 0.9, 2.2] }, side: 1,
          parts: { frontLid: 1.4, frontBumper: 1.4, lights: 1.0, radiator: 0.9, fuelTank: 0.6 },
          ghost: { body: 1, glass: 1, fenders: 1 },
          anchor: { part: 'radiator' },
        },
        {
          tag: '06 — CHASSIS', title: 'Double wish -bones up front.',
          body: 'Under the skin: double wishbones at the front, a multi-link axle at the back, coil-over dampers and anti-roll bars at both ends. Brake, fuel and coolant lines run the length of the floor between them.',
          rows: [['FRONT', 'DOUBLE WISHBONE'], ['REAR', 'MULTI-LINK'], ['PARTS', null]],
          cam: { az: 50, el: 16, d: 13, t: [0, 0.6, 0] }, side: -1,
          parts: { suspFront: 1.2, suspRear: 1.2, lines: 0.9, engine: 0.4, transaxle: 0.6 },
          ghost: { body: 1, glass: 1, doors: 1, fenders: 1, floor: 1, tire: 1, rim: 1 },
          anchor: { part: 'suspFront' },
        },
        {
          tag: '07 — GRIP', title: 'Where it all meets the road.',
          body: 'Twenty-inch wheels at the front, twenty-one at the back, each held on by a single centre-lock nut. Behind them, 408 mm discs and six-piston calipers at the front turn speed into heat, lap after lap.',
          rows: [['WHEELS', '20" FRONT / 21" REAR'], ['FRONT BRAKES', '408 MM · 6-PISTON'], ['PARTS', null]],
          cam: { az: 68, el: 9, d: 9.5, t: [2.0, 0.5, 1.7] }, side: 1,
          parts: { tire: 2.1, rim: 1.5, brakes: 0.6 }, ghost: { tire: 1, rim: 1 },
          anchor: { part: 'brakes', pick: 'x+ z+' },
        },
        {
          tag: '08 — RETURN', title: 'Whole again.',
          body: 'Every part goes back to where it began. A race car with number plates — and now you know what’s underneath them.',
          rows: [['STATUS', 'REASSEMBLED', 'text-[#CCFF00]'], ['NEXT', 'PERFORMANCE']],
          cam: { az: -40, el: 12, d: 14.5, t: [0, 0.9, 0] }, side: -1, parts: {}, ghost: {},
          anchor: { part: 'wing' }, cta: true,
        },
      ],

      inspect: {
        home: { target: [0, 0.85, 0], az: 38, el: 12, distance: 13.5 },
        // Inspect → "Cinematic": slow beauty shots cut to this soundtrack (narration + music, ~41 s); remove to hide the button
        cinematic: { audio: 'audio/porsche-cinematic.m4a', title: 'Porsche 911 GT3 RS' },
        brakes: {
          wheelNodes: ['Object_4.003_25', 'TwiXeR_992_gt3rs_style_1_chrome_wheels_20x9_249'],   // front driver-side tyre + rim
          brakeNodes: ['amdb11_brakedisc_FR.003_14'],                                           // disc + caliper (one node)
          slide: 2.6,
          camera: { az: 50, el: 10, distance: 6.4 },
          hotspot: { label: 'Brakes', position: [1.36, 0.56, 1.79], normal: [1, 0, 0] },
          note: {
            kicker: 'BRAKES // FRONT AXLE', title: 'Lap after lap.',
            body: 'Press the pedal and the caliper’s pistons squeeze pads against the spinning disc, turning speed into heat. On a circuit that happens every few seconds, so the discs are big and ventilated to shed the heat before the next corner.',
            facts: ['DISC — 408 mm, ventilated', 'CALIPER — 6-piston, fixed to the hub', 'WHEEL — held by one centre-lock nut']
          }
        },
        cockpit: {
          // this model has no door animation, so the page swings these driver-door parts about a hinge on the door's front edge
          doorNodes: ['TwiXeR_992_gt3rs_door_L_217', 'TwiXeR_992_door_L_antichrome_end_115', 'TwiXeR_992_door_L_chrome_end_117',
                      'TwiXeR_992_doorglass_L_tint_124', 'TwiXeR_992_doorpanel_L_antichrome_139'],
          hinge: { edge: 'front', angle: 62 },              // degrees the door opens
          steeringWheelNode: 'TwiXeR_992_steer_3_379',
          eye: { up: 0.28, back: 0.6 },                     // metres above / behind the wheel centre
          hotspot: { label: 'Cockpit', position: null, normal: [1, 0, 0] },
          note: {
            kicker: 'COCKPIT // DRIVER SEAT', title: 'Nothing between you and the road.',
            body: 'Drag, use the arrow keys or swipe to look around: bucket seats, a wheel with PDK paddles and an analogue rev counter in the centre that reads to 9,000 rpm. Pinch, scroll or press + / − to zoom.'
          }
        },
        paint: {
          material: 'TwiXeR_992_carPaint.003',
          swatches: [
            { id: 'original', label: 'Original', swatch: '#7b858a', color: null },
            { id: 'burgundy', label: 'Burgundy', swatch: '#800020', color: '#4a0614' },
            { id: 'blue',  label: 'Blue',  swatch: '#1b6fb3', color: '#1b6fb3' },
            { id: 'black', label: 'Black', swatch: '#0c0d0f', color: '#0c0d0f' },
            { id: 'white', label: 'White', swatch: '#e2e2de', color: '#8c8d89' },
            { id: 'pink',  label: 'Pink',  swatch: '#e8559a', color: '#e8559a' }
          ],
          camera: { target: [0, 0.8, 0], az: 32, el: 15, distance: 12.5 },
          hotspot: { label: 'Paint', position: [0, 1.5, 1.98], normal: [0, 1, 0.35] },
          note: {
            kicker: 'PAINT // BODY PANELS', title: 'Choose a coat.',
            body: 'Only the painted panels change. The carbon roof, wing and front lid, the glass, lights and wheels keep their finish.'
          }
        },
        underbody: {
          parts: [
            { node: 'TwiXeR_992_engine_155', label: 'Flat-six' },
            { node: 'TwiXeR_992_exhaust_157', label: 'Exhaust' },
            { node: 'TwiXeR_992_muffler_custom_310', label: 'Silencers' },
            { node: 'TwiXeR_992_exhausttip_3_chrome_166', label: 'Centre tailpipes' }
          ],
          camera: { az: 240, el: -26, distance: 7.6 },     // from below, more side-on so the four labels spread out
          hotspot: { label: 'Underbody', position: [0, 0.51, -3.25], normal: [0, -0.15, -1] },
          note: {
            kicker: 'UNDERBODY // ENGINE + EXHAUST', title: 'Engine behind the axle.',
            facts: ['FLAT-SIX — 4.0 L, naturally aspirated', 'EXHAUST — one pipe per cylinder bank', 'TAILPIPES — two, in the centre']
          }
        }
      }
    },

    engine: {
      label: '4.0 L FLAT-6 · NA · 9,000 RPM',
      idleRpm: 720, redlineRpm: 9000, limiterKmh: 296,   // idle matches the parked recording (~700 rpm)
      gears: [0, 3.75, 2.38, 1.72, 1.34, 1.11, 0.96, 0.86],   // 7-speed PDK (approximate figures for the physics)
      finalDrive: 4.5, wheelRadius: 0.36, massKg: 1450,
      torqueCurve: [[0, 0], [1000, 250], [3000, 380], [6300, 465], [8500, 433], [9000, 410], [9500, 350]],
      // idle, start, stop and the 2,000 rpm loop come from a parked recording (911-gt3.wav); the higher rev loops from an on-board one (gt3.m4a).
      // Each loop was resampled to one steady engine speed, and `rpm` is that speed, measured from the
      // flat-six's firing frequency (rpm = Hz × 20)
      audio: {
        basePath: 'audio/',
        loops: [
          { file: 'gt3-idle.wav', rpm: 703 },
          { file: 'gt3-2000.wav', rpm: 2028 },   // from 911-gt3.wav (the parked recording), like idle/start/stop
          { file: 'gt3-3400.wav', rpm: 3393 },
          { file: 'gt3-4100.wav', rpm: 4102 },
          { file: 'gt3-6300.wav', rpm: 6301 }
        ],
        start: 'gt3-start.wav',        // crank, catch and flare, settling into idle (3.4 s)
        stop: 'gt3-stop.wav',          // last moment of idle, then the shut-off (1.4 s)
        startHandoff: 2.5,             // seconds into the start clip when the loops take over (it's at idle by then)
        flareRpm: 0,                   // the clip has its own flare, so no extra synthetic blip at hand-over
        startRpm: 720,                 // the clip ends at idle, so the loops pick up right at idle
        startSeconds: 1.1,
        volume: 0.9,
        maxPitch: 2                    // top loop (6,301 rpm) only needs ~1.4× to reach the 9,000 rpm redline
      }
    }
  }

  ,{
    id: 'bmw-m4-competition-g82',
    make: 'BMW',
    model: 'M4 Competition xDrive',
    generation: 'G82',
    year: 2024,
    trim: '2024 BMW M4 Competition xDrive Coupé (G82, AWD)',   // exact year + trim, used as the label everywhere
    shortName: 'BMW M4 Competition',
    summary: 'A twin-turbo straight-six, all-wheel drive that can switch to rear-wheel drive, and a carbon roof. This model includes the engine, the xDrive drivetrain and the suspension — take it apart in 3D, open the driver door and start the engine.',
    drawing: 'm4',                          // line drawing for the Garage card ('m4' or 'gt'; see CARS in the page)

    /* ---- Performance + Compare (same layout for every car) ---- */
    specs: {
      power:     { value: 503, unit: 'hp', alt: '375 kW · 510 PS', at: '6,250 rpm' },
      torque:    { value: 650, unit: 'Nm', alt: '479 lb-ft', at: '2,750–5,500 rpm' },
      accel:     { value: 3.5, unit: 's', label: '0–100 km/h' },
      topSpeed:  { value: 250, unit: 'km/h', note: 'electronically limited' },
      engine:    'S58 3.0 L twin-turbo',
      layout:    'Inline-6, front-mounted',
      displacement: '2,993 cc',
      drivetrain: 'M xDrive all-wheel drive (with 2WD mode)',
      gearbox:   '8-speed M Steptronic automatic',
      redline:   '7,200 rpm'
    },

    /* ---- Anatomy: 3D model, exploded-view story, Inspect Mode ---- */
    anatomy: {
      // "2024 BMW M4 Coupe Competition" by KOElkastasbers on Sketchfab (Sketchfab Standard licence).
      // Cleaned for the site: the alternative versions stacked in the original (5 caliper colours, 2 caliper designs,
      // 2 tyre brands, 4 disc types, 2 roofs, red/yellow running lights, CSL parts, a stray badge) were removed,
      // keeping red calipers, P Zero tyres, steel discs, the carbon roof and white running lights; then compressed.
      model: '2024_bmw_m4_competition_xdrive.glb',
      label: '2024 BMW M4 COMPETITION xDRIVE',   // shown in the 3D section's HUD
      fit: { length: 6.6 },        // the model is in metres; scale it to the page's units (~6.6 long) and stand it on the floor
      lengthMetres: 4.794,         // real length, for offsets given in metres
      // the body paint was exported as a perfect mirror (roughness 0), so it showed hard studio reflections and the
      // colour only in between; the same satin finish as the 911's paint (roughness 1) lets the colour spread evenly
      materials: [
        { name: 'M4_2024_paint', roughness: 1, metalness: 0 }
      ],
      // lamps that glow in Night mode. node: tested against the mesh's node names (lower-case, spaces/_/./- removed,
      // from the mesh up to the top-level node, joined with spaces); material: tested against the material name.
      lights: {
        head: [ { node: /headlight[lr]m42024blue/, intensity: 1.4 },  // the L-shaped light blades (blue-tinted by day)
                { node: /headlight[lr]m42024lowhighbeam/ } ],       // low / high beam units
        tail: [ { node: /taillight2025/ },                          // inner lamps on the boot lid
                { node: /taillight[lr]m42024(ls5|rs3)/ } ]          // outer lamps
      },
      // parts: top-level node names (lower-case, spaces/_/./- removed; they all start with "m42024") and the
      // direction each part moves
      parts: {
        // front
        headGlass:  { re: /^m42024headlightglass[lr]$/,                           dir: [0, 0, 1] },
        headHouse:  { re: /^m42024headlight[lr]$/,                                dir: [0, 0, 1] },
        leds:       { re: /^m42024led[lr]white$/,                                 dir: [0, 0, 1] },
        grille:     { re: /^m42024grillefcompeti$/,                               dir: [0, -0.05, 1] },
        bumperF:    { re: /^m42024bumper(bar)?f$/,                                dir: [0, -0.1, 1] },
        cooling:    { re: /^m42024(radiator|radsupport|radfan\d|intercooler)$/,   dir: [0, 0.25, 1] },

        // engine
        hood:       { re: /^m42024hood$/,                                         dir: [0, 1, 0.3], ghost: true },
        engineTop:  { re: /^m42024(enginecover|strutbracef)$/,                    dir: [0, 1, 0.1] },
        intake:     { re: /^m42024(intake|v8intake)$/,                            dir: [0, 1, 0] },
        engine:     { re: /^m42024(engine|v8block)$/,                             dir: [0, 0.6, 0] },

        // shell
        doors:      { re: /^m42024(door|doorpanel|doorglass)f[lr]$/,              dir: 'lateral', ghost: true },
        fenders:    { re: /^m42024fender(lettering)?[lr](comp)?$/,                dir: 'lateral', ghost: true },
        mirrors:    { re: /^m42024mirror[lr]$/,                                   dir: 'lateral' },
        roof:       { re: /^m42024roofcarbon$/,                                   dir: [0, 1, 0] },
        trunk:      { re: /^m42024(trunk|trunkint|trunklatches|letteringcomp)$/,  dir: [0, 0.7, -1] },

        // cabin
        seats:      { re: /^m42024seatf[lr]$/,                                    dir: [0, 1, 0] },
        rearSeats:  { re: /^m42024seatsr$/,                                       dir: [0, 1, -0.1] },
        steering:   { re: /^m42024(steercomp|turnsignalstalk)$/,                  dir: [0, 1, 0.15] },
        dash:       { re: /^m42024(dash|dashscreen|dashtach|speedui|needlespeedo|gearui)$/, dir: [0, 1, 0.3] },
        console:    { re: /^m42024(console|consolecarbon|shifterconsolea)$/,      dir: [0, 1, 0] },
        pedals:     { re: /^m42024(brake|gas)pedal$/,                             dir: [0, 0.6, 0.6] },
        mirrorIn:   { re: /^m42024mirrorm$/,                                      dir: [0, 1, 0.1] },

        // xDrive drivetrain + chassis
        gearbox:    { re: /^m42024transmission(support)?$/,                       dir: [0, 0.9, 0] },
        transfer:   { re: /^m42024transfercase$/,                                 dir: [0, 1.3, 0] },
        shafts:     { re: /^m42024driveshaft(f|r|rfawd)$/,                        dir: [0, 1.05, 0] },
        diffs:      { re: /^m42024diff(f)?$/,                                     dir: [0, 0.8, 0] },
        halfshafts: { re: /^m42024halfshaft[fr]$/,                                dir: [0, 0.6, 0] },
        suspFront:  { re: /^m42024(subframef|lowerarmf[ab]|strutf|swaybar(links)?f|tierodf|steeringbox|hubf)$/, dir: [0, 0.35, 1] },
        suspRear:   { re: /^m42024(subframer|lowerarmra?|upperarmra?|shockr|springr|swaybar(links)?r|tierodr|hubr)$/, dir: [0, 0.35, -1] },
        fuelTank:   { re: /^m42024fueltank$/,                                     dir: [0, 0.8, -0.2] },

        // wheels + brakes (one node per wheel)
        tire:       { re: /^m42024tirepzero\d*$/,                                 dir: 'lateral', ghost: true },
        rim:        { re: /^m42024wheelsmblack\d*$/,                              dir: 'lateral', ghost: true },
        disc:       { re: /^m42024brakediscf\d*$/,                                dir: 'lateral' },
        caliper:    { re: /^m42024caliperfl(red|yellow)\d*$/,                     dir: 'lateral' },

        // rear
        exhaust:    { re: /^m42024exhaustr$/,                                     dir: [0, 0.15, -1] },
        muffler:    { re: /^m42024exhmufflerr$/,                                  dir: [0, -0.1, -1] },
        tips:       { re: /^m42024exhaustdoublestraight$/,                        dir: [0, -0.05, -1] },
        diffuser:   { re: /^m42024diffuser$/,                                     dir: [0, -0.3, -1] },
        bumperR:    { re: /^m42024(bumperr|reinforcementr)$/,                     dir: [0, 0, -1] },
        tailLights: { re: /^m42024(taillight|taillightglass|taillightframe|tailgatelight|tailgatelightglass)[lr]$/, dir: [0, 0, -1] },

        // only ever fade, never move
        body:       { re: /^m42024(body|sideskirt|tailgateframe|fenderint|tubs|enginebay)$/, dir: [0, 0, 0], ghost: true, still: true },
        cabinShell: { re: /^m42024interior$/,                                     dir: [0, 0, 0], ghost: true, still: true },
        glass:      { re: /^m42024(windshield|backlight|sideglass[lr])$/,         dir: [0, 0, 0], ghost: true, still: true },
        floor:      { re: /^m42024(bodyground|undertray|heatshield)$/,            dir: [0, 0, 0], ghost: true, still: true }
      },
      // chapters: the scroll story. cam = camera for that chapter (az, el, d = distance, t = look-at point)
      chapters: [
        {
          tag: '00 — WHOLE', title: 'A machine shaped by wind.',
          body: 'Before it speaks, it waits. Thousands of small decisions hide inside this shape — every curve argued over, every edge sanded by air. Scroll slowly. We’re going to take it apart the way you’d read a letter you weren’t meant to find.',
          rows: [['MODEL', '2024 BMW M4 COMPETITION xDRIVE'], ['ENGINE', '3.0 L TWIN-TURBO I6'], ['OUTPUT', '503 HP / 650 NM', 'text-[#CCFF00]']],
          cam: { az: 38, el: 11, d: 14, t: [0, 0.9, 0] }, side: -1, parts: {}, ghost: {},
          anchor: { part: 'roof' },
        },
        {
          tag: '01 — LIGHT', title: 'It sees you first.',
          body: 'The night belongs to whoever arrives carrying a blade of light. Behind the glass, two thin LED lines cut the dark long before the engine says a word. Below them, the grille — tall, unapologetic — feeds air to the radiators and the intercooler behind it.',
          rows: [['INTAKE', 'KIDNEY GRILLE'], ['COOLING', 'RADIATOR + INTERCOOLER'], ['PARTS', null]],
          cam: { az: 30, el: 9, d: 10.5, t: [0, 0.75, 2.6] }, side: 1,
          parts: { headGlass: 1.3, headHouse: 0.85, leds: 0.55, grille: 1.25, bumperF: 0.9, cooling: 0.45 }, ghost: {},
          anchor: { part: 'grille' },
        },
        {
          tag: '02 — SHELL', title: 'Skin over steel.',
          body: 'Open the doors and the car exhales. A thin shell, drawn tight over a stiff skeleton, carries the whole argument: stay light, stay rigid, stay quiet until it’s time not to be. Even the roof above is carbon fibre — less weight exactly where you’d never notice it, and always feel it.',
          rows: [['ROOF', 'CARBON FIBRE'], ['PARTS', null]],
          cam: { az: 62, el: 12, d: 12.5, t: [1.0, 0.95, 0.2] }, side: -1,
          parts: { doors: 1.7, fenders: 1.1, mirrors: 1.8, roof: 0.55, trunk: 0.45 }, ghost: {},
          anchor: { part: 'doors', pick: 'x+' },
        },
        {
          tag: '03 — COCKPIT', title: 'A room built for one question.',
          body: 'Lift the skin away and the cabin becomes a cockpit. Seats that hold you like a hand. A wheel with two red buttons, two moods you can save for later. Everything is placed to ask one thing only: how fast are you willing to be?',
          rows: [['STEERING', 'M1 / M2 BUTTONS'], ['PARTS', null]],
          cam: { az: 55, el: 30, d: 12.5, t: [0, 1.1, -0.2] }, side: 1,
          parts: { doors: 1.7, roof: 0.9, seats: 0.85, rearSeats: 0.65, steering: 1.3, dash: 0.5, console: 0.7, pedals: 0.6, mirrorIn: 1.3 },
          ghost: { body: 1, glass: 1, doors: 1, fenders: 1 },
          anchor: { part: 'steering' },
        },
        {
          tag: '04 — HEART', title: 'Six in a row, two turbos.',
          body: 'Under the bonnet, three litres and six cylinders standing in a straight line, breathing through two turbochargers. Hot air leaves the turbos, cools in the intercooler up front and comes back denser — so every bang is a little bigger than the last.',
          rows: [['ENGINE', 'S58 3.0 L TWIN-TURBO I6'], ['REDLINE', '7,200 RPM'], ['PARTS', null]],
          cam: { az: 35, el: 34, d: 12, t: [0, 0.9, 1.6] }, side: -1,
          parts: { hood: 0.45, engineTop: 0.8, intake: 0.7, engine: 0.3, cooling: 0.45, bumperF: 0.45, grille: 0.45 },
          ghost: { body: 1, fenders: 1, hood: 1 },
          anchor: { part: 'engine' },
        },
        {
          tag: '05 — xDRIVE', title: 'Four wheels, one choice.',
          body: 'Behind the gearbox, a transfer case decides how much drive goes forward through a second propshaft. M xDrive sends power mostly to the rear and adds the front only when it’s needed — or, at the press of a button, turns itself into a rear-wheel-drive car.',
          rows: [['DRIVE', 'M xDRIVE AWD / 2WD MODE'], ['GEARBOX', '8-SPEED M STEPTRONIC'], ['PARTS', null]],
          cam: { az: 58, el: 22, d: 15, t: [0, 0.7, 0.2] }, side: 1,
          parts: { gearbox: 0.9, transfer: 1.1, shafts: 1.0, diffs: 0.9, halfshafts: 0.7, suspFront: 1.0, suspRear: 1.0, fuelTank: 0.8, engine: 0.4 },
          ghost: { body: 1, glass: 1, doors: 1, fenders: 1, floor: 1, cabinShell: 1, tire: 1, rim: 1 },
          anchor: { part: 'transfer' },
        },
        {
          tag: '06 — GRIP', title: 'Four small promises.',
          body: 'Nineteen inches at the front, twenty at the back — different sizes, one purpose. This is where six hundred and fifty newton-metres meet the earth. Behind each wheel, a steel disc and a red caliper wait to turn all of it back into heat.',
          rows: [['WHEELS', '19" FRONT / 20" REAR'], ['BRAKES', 'M COMPOUND · 6-PISTON'], ['PARTS', null]],
          cam: { az: 66, el: 10, d: 9.5, t: [1.55, 0.5, 1.95] }, side: -1,
          parts: { tire: 2.1, rim: 1.5, disc: 0.45, caliper: 0.9 }, ghost: { tire: 1, rim: 1 },
          anchor: { part: 'caliper', pick: 'x+ z+' },
        },
        {
          tag: '07 — VOICE', title: 'And then, the sound.',
          body: 'Everything until now was silence. Three litres, six cylinders, two turbochargers, one decision — send it all down a single pipe, through the silencer and out of four tips. Five hundred and three horsepower. It doesn’t shout. It clears its throat.',
          rows: [['EXHAUST', 'M SPORT / QUAD TIP'], ['PARTS', null]],
          cam: { az: 150, el: 14, d: 10.5, t: [0, 0.8, -3.4] }, side: 1,
          parts: { exhaust: 0.8, muffler: 1.0, tips: 1.5, diffuser: 1.0, bumperR: 1.1, tailLights: 0.8, trunk: 0.35 }, ghost: {},
          anchor: { part: 'tips' },
        },
        {
          tag: '08 — RETURN', title: 'Whole again.',
          body: 'Every part goes back to where it began, but you’ll never see it as one thing again. A machine is a long conversation between thousands of small, stubborn decisions. This one is still talking.',
          rows: [['STATUS', 'REASSEMBLED', 'text-[#CCFF00]'], ['NEXT', 'PERFORMANCE']],
          cam: { az: -40, el: 12, d: 14.5, t: [0, 0.9, 0] }, side: -1, parts: {}, ghost: {},
          anchor: { part: 'roof' }, cta: true,
        },
      ],

      inspect: {
        home: { target: [0, 0.85, 0], az: 38, el: 12, distance: 13.5 },
        // Inspect → "Cinematic": narration over music (~47 s, not in the repo). cuts = [start, end] of each shot in seconds:
        // shot 2 lands on "This is the BMW M4 Competition" (8.8 s), shot 6 on the beat drop (33 s)
        cinematic: {
          audio: 'audio/bmw-cinematic.m4a', title: 'BMW M4 Competition',
          cuts: [[0, 8.3], [8.8, 14.2], [15.2, 20.6], [21.6, 26.9], [27.9, 32.6], [33.0, 39.4], [40.2, 46.6]],
        },
        // node names as in the .glb (case, spaces, _ . - don't matter). hotspot.position left out = placed from the nodes.
        brakes: {
          wheelNodes: ['M4_2024_tire_pzero', 'M4_2024_wheels_m_black'],         // front driver-side tyre + rim
          brakeNodes: ['M4_2024_brakedisc_F', 'M4_2024_caliper_FL_red'],         // disc + caliper that stay put
          slide: 2.6,
          camera: { az: 50, el: 10, distance: 6.4 },
          hotspot: { label: 'Brakes', normal: [1, 0, 0] },
          note: {
            kicker: 'BRAKES // FRONT AXLE', title: 'Heat is the job.',
            body: 'Press the pedal and brake fluid pushes the caliper’s pistons. They squeeze friction pads against the spinning disc, turning the car’s speed into heat.',
            facts: ['DISC — spins with the wheel, sheds heat', 'CALIPER — fixed to the hub, clamps the pads', 'M COMPOUND — 6-piston fixed caliper, 380 mm front disc']
          }
        },
        cockpit: {
          // this model has no door animation, so the page swings these driver-door parts about a hinge on the door's front edge
          doorNodes: ['M4_2024_door_FL', 'M4_2024_doorpanel_FL', 'M4_2024_doorglass_FL'],
          hinge: { edge: 'front', angle: 62 },              // degrees the door opens
          steeringWheelNode: 'M4_2024_steer_comp',          // the driver's eye point is placed relative to it
          eye: { up: 0.28, back: 0.6 },                     // metres above / behind the wheel centre
          hotspot: { label: 'Cockpit', normal: [1, 0, 0] },
          note: {
            kicker: 'COCKPIT // DRIVER SEAT', title: 'A room built for one question.',
            body: 'Drag, use the arrow keys or swipe to look around the cabin. Pinch, scroll or press + / − to zoom.'
          }
        },
        paint: {
          material: 'M4_2024_paint',                        // the body-paint material shared by the painted panels
          default: 'black',                                 // the car loads in this colour (a swatch id); "Original" is the model's own grey
          swatches: [
            { id: 'original', label: 'Original', swatch: '#5d6064', color: null },
            { id: 'black', label: 'Black', swatch: '#0c0d0f', color: '#0c0d0f' },
            { id: 'blue',  label: 'Blue',  swatch: '#1f4fa6', color: '#1f4fa6' },
            { id: 'burgundy', label: 'Burgundy', swatch: '#800020', color: '#4a0614' },
            { id: 'white', label: 'White', swatch: '#e2e2de', color: '#8c8d89' }
          ],
          camera: { target: [0, 0.8, 0], az: 32, el: 15, distance: 12.5 },
          hotspot: { label: 'Paint', normal: [0, 1, 0.35] },
          note: {
            kicker: 'PAINT // BODY PANELS', title: 'Choose a coat.',
            body: 'Only the painted body panels change. The carbon roof, glass, trim, wheels and lights keep their finish.'
          }
        },
        underbody: {
          parts: [
            { node: 'M4_2024_diff', label: 'Rear diff' },
            { node: 'M4_2024_exh_muffler_R', label: 'Muffler' },
            { node: 'M4_2024_exhaust_double_straight', label: 'Quad tips' }
          ],
          camera: { az: 205, el: -30, distance: 7.2 },      // target = centre of the parts above
          hotspot: { label: 'Underbody', normal: [0, -0.15, -1] },
          note: {
            kicker: 'UNDERBODY // REAR AXLE + EXHAUST', title: 'Where the voice leaves.',
            facts: ['REAR DIFF — splits drive between the rear wheels', 'MUFFLER — rear silencer box', 'QUAD TIPS — the exit, two per side']
          }
        }
      }
    },

    /* ---- Sound Lab: engine simulation + recordings ---- */
    engine: {
      label: 'S58 · 3.0 L TWIN-TURBO I6',
      idleRpm: 750, redlineRpm: 7200, limiterKmh: 250,
      gears: [0, 5.00, 3.20, 2.14, 1.72, 1.31, 1.00, 0.82, 0.64],  // index 0 = neutral; 8-speed automatic
      finalDrive: 3.154, wheelRadius: 0.34, massKg: 1775,          // approximate figures for the physics
      torqueCurve: [[0, 0], [800, 250], [1500, 450], [2750, 650], [5500, 650], [6250, 573], [7200, 520], [8000, 400]],  // [rpm, Nm]
      // audio: leave it out (or list no files) and the Sound Lab shows "no recording" and runs silently.
      // loops = steady-rpm seamless loops; `rpm` = the engine speed each clip was recorded at (at least 2 needed).
      audio: {
        basePath: 'audio/',
        loops: [
          { file: 'm4-idle.wav', rpm: 750 },
          { file: 'm4-rev.wav', rpm: 1070 },
          { file: 'm4-2000.wav', rpm: 2000 },     // optional — missing files are skipped
          { file: 'm4-3500.wav', rpm: 3500 },
          { file: 'm4-5000.wav', rpm: 5000 },
          { file: 'm4-6500.wav', rpm: 6500 }
        ],
        // Used by the Sound Lab ("Rev in place" and "Simulated drive") and the compare race, in place of `loops` above.
        // The upper loops are cut from three full-throttle pulls in bmwM4.wav: the slices passing each rpm,
        // pitch-flattened and joined.
        labLoops: [
          { file: 'm4-idle.wav', rpm: 750 },
          { file: 'm4-rev.wav', rpm: 1070 },
          { file: 'm4-lab-1500.wav', rpm: 1500 },
          { file: 'm4-lab-2000.wav', rpm: 2000 },
          { file: 'm4-lab-2600.wav', rpm: 2600 },
          { file: 'm4-lab-3200.wav', rpm: 3200 },
          { file: 'm4-lab-3800.wav', rpm: 3800 },
          { file: 'm4-lab-4400.wav', rpm: 4400 },
          { file: 'm4-lab-5000.wav', rpm: 5000 },
          { file: 'm4-lab-5450.wav', rpm: 5450 }   // the pulls top out ~5,500 rpm; the redline is reached at ≤1.32× pitch
        ],
        labMaxPitch: 2,
        start: 'm4-start.wav',                    // optional one-shot: cranking + fire-up
        stop: 'm4-stop.wav',                      // optional one-shot: shut-off
        startSeconds: 1.3,                        // cranking time when there is no start clip
        volume: 0.9,
        maxPitch: 7                               // how far (×) a loop may be pitched up to reach redline
      }
    }
  }

  /* ---------------------------------------------------------------------------
     ADDING ANOTHER CAR: copy the Porsche block (the first car) (it's the smallest complete
     example), give it a new id, and change the values. Leave out any block you
     don't have assets for — the page hides what a car can't support:
       • no anatomy.model → no 3D section     • no inspect.<view> → that Inspect button is hidden
       • no engine        → no Sound Lab      • no engine.audio   → Sound Lab says "no recording"
     Cockpit: give cockpit.doorNode when the model animates its door, or doorNodes + hinge when it doesn't.
     Use anatomy.fit when the model isn't in the same units as the M4 (e.g. metres), and anatomy.materials
     to adjust a material that was exported badly (opacity, colour, metalness, roughness, or hide: true).
     hotspot.position: [x, y, z] in page units, or null to place it from the nodes.
  --------------------------------------------------------------------------- */
];
