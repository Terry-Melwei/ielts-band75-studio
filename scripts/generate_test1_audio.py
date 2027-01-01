#!/usr/bin/env python3
"""
Generate 4 original multi-accent .m4a tracks for Band 7.5+ IELTS Studio
Listening Full Exam 1 using macOS native /usr/bin/say + /usr/bin/afconvert.
Matches web/full-listening-test1.js Q1-Q40 verbatim.
"""

import os
import subprocess
import tempfile
import wave
from pathlib import Path

OUT_DIR = Path(__file__).resolve().parent.parent / "web" / "audio"
OUT_DIR.mkdir(parents=True, exist_ok=True)

SAMPLE_RATE = 22050
SAMPLE_WIDTH = 2  # 16-bit signed PCM


def synth_turn(voice: str, rate: int, text: str, wav_path: Path) -> None:
    cmd = [
        "/usr/bin/say",
        "-v", voice,
        "-r", str(rate),
        "--data-format=LEI16@22050",
        "-o", str(wav_path),
        text,
    ]
    subprocess.run(cmd, check=True)


def concat_and_encode(turns, out_m4a: Path) -> None:
    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        combined_wav = tmp / "combined.wav"
        with wave.open(str(combined_wav), "wb") as out_w:
            out_w.setnchannels(1)
            out_w.setsampwidth(SAMPLE_WIDTH)
            out_w.setframerate(SAMPLE_RATE)
            for idx, (voice, rate, text, pause_sec) in enumerate(turns):
                part_wav = tmp / f"turn_{idx:03d}.wav"
                synth_turn(voice, rate, text, part_wav)
                with wave.open(str(part_wav), "rb") as in_w:
                    out_w.writeframes(in_w.readframes(in_w.getnframes()))
                silence_frames = int(SAMPLE_RATE * pause_sec)
                out_w.writeframes(b"\x00\x00" * silence_frames)
        cmd = [
            "/usr/bin/afconvert",
            "-f", "m4af",
            "-d", "aac",
            "-b", "32000",
            str(combined_wav),
            str(out_m4a),
        ]
        subprocess.run(cmd, check=True)


PART1_TURNS = [
    ("Daniel (English (UK))", 168, "Part One. You will hear a university student calling a campus health and dental clinic to register as a new patient. Listen carefully and answer questions one to ten.", 1.1),
    ("Daniel (English (UK))", 168, "Good morning, Northbridge Campus Health and Dental Clinic, Owen speaking. How can I help?", 0.4),
    ("Karen", 168, "Hi Owen, I'm a new postgraduate student and I'd like to register with the clinic and book an initial dental check-up.", 0.4),
    ("Daniel (English (UK))", 168, "Certainly. Let me open a new patient form. Could I take your surname first, please?", 0.35),
    ("Karen", 165, "Yes, it's Gallagher. That's G, A, L, L, A, G, H, E, R.", 0.5),
    ("Daniel (English (UK))", 168, "Got it, Gallagher. And your current hall or street postcode?", 0.35),
    ("Karen", 162, "I just moved from N W 2 yesterday, so my new postcode is W C 4, 8 M P.", 0.5),
    ("Daniel (English (UK))", 168, "Lovely, W C 4, 8 M P. Now, which day works best for your first dental check-up? We usually run new-patient slots on Tuesdays, though this Tuesday is completely booked out.", 0.35),
    ("Karen", 168, "What about later in the week? I have lab classes all Wednesday afternoon.", 0.35),
    ("Daniel (English (UK))", 168, "We have an opening on Friday morning at ten fifteen. Shall I reserve Friday for you?", 0.35),
    ("Karen", 168, "Friday works great. How much is the initial check-up? I saw sixty pounds on the external website.", 0.35),
    ("Daniel (English (UK))", 168, "Sixty pounds is the standard local resident rate. Because you're a full-time student, the subsidised student fee is thirty-eight pounds.", 0.45),
    ("Karen", 168, "Oh, thirty-eight pounds is much better! Do I need to bring my passport?", 0.35),
    ("Daniel (English (UK))", 168, "No need for a passport. Just bring your student card and a recent utility bill, or even simpler, your university accommodation letter. Actually, the student card alone is fine for the clinic, plus please bring your vaccination record if you have it.", 0.4),
    ("Karen", 168, "Right, I'll bring my vaccination record. Should I mention any allergies on the form?", 0.35),
    ("Daniel (English (UK))", 168, "Yes, please. Any medication or material allergies?", 0.35),
    ("Karen", 168, "I'm fine with penicillin, thankfully, but I have a mild allergy to latex, so I need non-latex gloves.", 0.45),
    ("Daniel (English (UK))", 168, "Noted — latex allergy. We'll flag latex-free gloves on your file. Now, you mentioned dental, would you also like to register with one of our general doctors?", 0.35),
    ("Karen", 168, "Yes please. Is the dental wing still on the ground floor of the Main Library?", 0.35),
    ("Daniel (English (UK))", 168, "We moved out of the Library last autumn. We're now located directly opposite the sports centre on Maple Avenue.", 0.45),
    ("Karen", 168, "Maple Avenue, got it. And how early should I arrive before my ten fifteen slot?", 0.35),
    ("Daniel (English (UK))", 168, "Please arrive at ten o'clock sharp so we can complete your digital health questionnaire before ten fifteen.", 0.4),
    ("Karen", 168, "Sure, ten o'clock. Do you also offer free flu vaccines or anything else for students?", 0.35),
    ("Daniel (English (UK))", 168, "Yes, students get free seasonal flu jabs in October, and we also lend out blood-pressure monitors and run weekly workshops on managing sleep.", 0.45),
    ("Karen", 168, "A workshop on sleep sounds useful! And if I ever need to cancel an appointment, how much notice do you require?", 0.35),
    ("Daniel (English (UK))", 168, "Just give us at least twenty-four hours notice to avoid a small missed-appointment charge. And remember to wear a mask if you ever visit with a cough.", 0.4),
    ("Karen", 168, "Twenty-four hours notice and a mask if I have a cough. Thanks so much, Owen!", 0.4),
    ("Daniel (English (UK))", 168, "You're very welcome. See you on Friday at ten. That is the end of Part One.", 0.8),
]

PART2_TURNS = [
    ("Moira (English (Ireland))", 164, "Part Two. You will hear an orientation guide introducing the newly renovated Harbourview Botanical Arboretum. Listen carefully and answer questions eleven to twenty.", 1.1),
    ("Moira (English (Ireland))", 164, "Welcome everyone to Harbourview Botanical Arboretum. Before you head out to explore our coastal collections, please unfold the site map in your brochure so I can point out six key facilities.", 0.5),
    ("Moira (English (Ireland))", 164, "We are standing right now at the South Gate at the bottom of your map, looking straight north toward the Central Pond in the middle of the grounds.", 0.45),
    ("Moira (English (Ireland))", 164, "Let's start with the Orchid Conservatory. If you walk straight north past the Central Pond and head all the way up to the north-west corner beside the Alpine Rockery, you'll find the Orchid Conservatory tucked right there in the corner.", 0.6),
    ("Moira (English (Ireland))", 164, "Next is the Seed Vault. It used to sit near the main entrance, which was far too damp. Last winter we relocated it to the far north-east corner, directly behind the Timber Pavilion.", 0.6),
    ("Moira (English (Ireland))", 164, "For anyone interested in native trees, the Bamboo Grove sits directly west of the Central Pond, right along the West Walk.", 0.6),
    ("Moira (English (Ireland))", 164, "If you're visiting with young children, the Sensory Garden is easy to reach: from the South Gate, turn right immediately and walk to the south-east corner overlooking the Coastal Promenade.", 0.6),
    ("Moira (English (Ireland))", 164, "Our Botanist Studio, where staff press herbarium specimens, lies on the eastern side of the grounds—specifically just south of the Timber Pavilion and directly east of the Central Pond.", 0.6),
    ("Moira (English (Ireland))", 164, "Finally, before you leave, don't miss the Plant Nursery. As soon as you step inside the South Gate, it sits immediately on your left on the south-west side.", 0.7),
    ("Moira (English (Ireland))", 164, "Now, a couple of quick updates about our Canopy Walkway and new seasonal services. First, the Canopy Walkway, which rises twelve metres above the eucalyptus grove. Many visitors assume it requires a separate five-pound ticket, as it did two years ago, but access is now completely included in standard admission. Please note, however, that pushchairs and strollers are not permitted on the suspended timber deck for safety reasons. The walkway remains open in light rain, though we do close it whenever wind speeds exceed forty kilometres per hour, and it does not stay open after dusk.", 0.7),
    ("Moira (English (Ireland))", 164, "Finally, what is genuinely new this season? Our free guided walks at eleven and two have been running for years, and the one-pound lockers near the gate are unchanged. What we have just launched this spring is a dedicated quiet photography hour every Tuesday morning before general admission, and our Terrace Kiosk now serves freshly baked herbal flatbreads alongside hot soup at lunchtime. Evening jazz concerts won't begin until next summer. Enjoy your walk! That is the end of Part Two.", 0.8),
]

PART3_TURNS = [
    ("Daniel (English (UK))", 168, "Part Three. You will hear two marine engineering students, Priya and Liam, discussing their dissertation project on estuarine tidal turbines. Listen carefully and answer questions twenty-one to thirty.", 1.1),
    ("Daniel (English (UK))", 168, "So Liam, we just got the flume-tank test results back for our twin-blade tidal turbine. What stood out to you most?", 0.4),
    ("Eddy (English (US))", 168, "Honestly, Priya, I expected the gearbox bearings to overheat after two hours, or the laser velocimeter to lose calibration, because both happened last month. Instead, they held up flawlessly. What really stunned me—and I think you too—was how quickly fine estuary silt built up along the blade tips and cut torque by almost twenty per cent.", 0.4),
    ("Daniel (English (UK))", 168, "Completely agree. I never imagined sediment abrasion would hit efficiency that fast. Speaking of literature, did you finish checking the 2022 Scottish estuary paper Dr. Alvarez recommended?", 0.4),
    ("Eddy (English (US))", 168, "Yes. Their acoustic fish-tracking hardware was super impressive, and their power-output equations were spotless. The flaw I spotted is that they only ran measurements during calm neap tides, so they completely missed the turbulence spikes during spring tides.", 0.4),
    ("Daniel (English (UK))", 168, "Good catch—we should definitely cite that gap in our literature review. Now, for Thursday's repeat trial in the tank, we need a blade coating to resist that silt buildup. Ceramic spray is durable, but it costs way over our department budget. Silicone gel peeled off in the control run.", 0.4),
    ("Eddy (English (US))", 168, "Right, so let's go with the textured polyurethane film. It's affordable, easy to apply, and marine shipbuilders already trust it.", 0.4),
    ("Daniel (English (UK))", 168, "Agreed—textured polyurethane it is. And how should we present our findings at Friday's engineering showcase? Bringing the wet mini-turbine risks dripping water near the power sockets, and a static poster won't show the vortex shedding clearly.", 0.4),
    ("Eddy (English (US))", 168, "Let's mount an interactive three-D flow simulation on a large monitor so judges can drag the tide speed slider themselves.", 0.4),
    ("Daniel (English (UK))", 168, "Brilliant idea. Now let's review each section of our draft dissertation and decide whether to expand it, cut it out, re-run the data, or leave it as written.", 0.4),
    ("Eddy (English (US))", 168, "Starting with the executive summary—Dr. Alvarez read it yesterday and said it hits every single marking criterion cleanly.", 0.35),
    ("Daniel (English (UK))", 168, "Great, let's keep the executive summary exactly as drafted. What about the four-page history of medieval watermills?", 0.35),
    ("Eddy (English (US))", 168, "Way too tangential—every reader knows basic waterwheels. Let's cut that section out completely.", 0.35),
    ("Daniel (English (UK))", 168, "Agreed. Next, our high-salinity corrosion chart. Remember the conductivity probe glitched halfway through run three?", 0.35),
    ("Eddy (English (US))", 168, "Yes, those numbers are suspect. We have to re-run that corrosion test in the lab tomorrow.", 0.35),
    ("Daniel (English (UK))", 168, "Okay, re-run it. What about the grid-connection cost breakdown?", 0.35),
    ("Eddy (English (US))", 168, "Right now it's just one thin paragraph. Examiners love commercial feasibility, so let's expand it with cable-laying estimates from the coastal council.", 0.35),
    ("Daniel (English (UK))", 168, "Good call. Then there's the blade-pitch angle calibration table. I noticed two transducers were swapped on channel B.", 0.35),
    ("Eddy (English (US))", 168, "Oh no, good thing you checked! We'll need to re-run the blade-pitch measurements too.", 0.35),
    ("Daniel (English (UK))", 168, "And finally, the appendix listing standard workshop safety rules?", 0.35),
    ("Eddy (English (US))", 168, "Totally redundant for a final-year dissertation—let's cut it out.", 0.4),
    ("Daniel (English (UK))", 168, "Done. That gives us a crisp plan for tomorrow. That is the end of Part Three.", 0.8),
]

PART4_TURNS = [
    ("Karen", 160, "Part Four. You will hear part of an urban climatology lecture on urban microclimates and passive street-canyon cooling. Listen carefully and answer questions thirty-one to forty.", 1.1),
    ("Karen", 160, "Good afternoon, everyone. Today we are examining urban microclimates—specifically why dense city centres stay dramatically warmer after sunset than nearby farmland, and how planners use passive architectural geometry to cool street canyons without increasing air-conditioning demand.", 0.6),
    ("Karen", 160, "Let's begin with the physics of heat storage. In open countryside, moist soil and vegetation release solar energy through evaporation. By contrast, dark rooftops and paved roads composed of concrete and asphalt absorb intense daytime radiation and slowly release it overnight as infrared heat. Even more importantly, tall glass towers flanking narrow avenues create what climatologists call a street canyon, which traps outgoing heat and blocks cooling breezes.", 0.65),
    ("Karen", 160, "Turning now to surface reflectivity. Planners measure how much sunlight a surface bounces back into space using a metric called albedo. Traditional black tar roofs have a very low albedo, absorbing over ninety per cent of incoming sunlight. Applying reflective white coatings or pale limestone paving can lower peak roof temperatures by up to twenty-five degrees Celsius. However, researchers warn that overly glossy street surfaces can create uncomfortable glare for pedestrians unless matte mineral pigments are chosen.", 0.65),
    ("Karen", 160, "Next, let's look at biological cooling strategies. Planting broad-canopy street trees cools urban corridors in two complementary ways: directly intercepting sunlight through shade, and releasing cool water vapour from their leaves through transpiration. In dry Mediterranean and Australian cities, however, maintaining thirsty ornamental lawns is unsustainable. Landscape architects are therefore shifting toward drought-tolerant native shrubs irrigated with captured rainwater stored in underground cisterns.", 0.65),
    ("Karen", 160, "A third lever is aerodynamic ventilation. Historic coastal cities from Cádiz to Muscat aligned narrow pedestrian alleys perpendicular to the shoreline to funnel cool afternoon sea breezes deep into residential quarters. Modern high-rise zoning sometimes accidentally builds solid waterfront walls of apartment blocks that choke off this natural airflow. To prevent stagnation, cities such as Stuttgart and Hong Kong now enforce statutory ventilation corridors—protected open strips along riverbeds and hillsides where tall construction is strictly restricted.", 0.65),
    ("Karen", 160, "Finally, let's consider social equity and measurement limits. Satellite thermal cameras map rooftop temperatures well, yet they often miss street-level heat felt by commuters waiting at unshaded bus stops. To capture real human exposure, municipal teams now mount compact mobile sensors onto public bicycles and delivery vans. Crucially, urban heat islands hit low-income neighbourhoods hardest, because older districts typically contain fewer parks and poorer building insulation. Passive cooling—combining reflective materials, shade trees, and wind pathways—therefore offers not only lower energy bills, but also vital protection for public health during extreme heatwaves. That is the end of Part Four.", 0.8),
]


def main() -> None:
    jobs = [
        ("practice_t1_part1_campus_clinic.m4a", PART1_TURNS),
        ("practice_t1_part2_harbour_arboretum.m4a", PART2_TURNS),
        ("practice_t1_part3_tidal_turbines.m4a", PART3_TURNS),
        ("practice_t1_part4_urban_microclimates.m4a", PART4_TURNS),
    ]
    for fname, turns in jobs:
        out_path = OUT_DIR / fname
        print(f"Generating {fname} ...")
        concat_and_encode(turns, out_path)
        size_kb = out_path.stat().st_size / 1024.0
        print(f"  -> OK ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()
