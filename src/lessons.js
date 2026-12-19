export const models = [
  [
    "Omega",
    "Speedmaster",
    "3861",
    50,
    3,
    "A hand-wound chronograph. Wind the crown to power the watch, then try timing an event with the two pushers.",
    "31030425004001",
  ],
  [
    "Omega",
    "Aqua Terra",
    "8800",
    55,
    3.5,
    "The 38 mm Aqua Terra Shades has a sun-brushed terracotta dial and a framed date at six. Tilt the watch to catch the light, or flip it and tap the rotor to wind the mainspring.",
    "22010382013003",
  ],
  [
    "Tudor",
    "Black Bay Pro",
    "MT5652",
    70,
    4,
    "A traveller’s GMT. The yellow hand tracks home time on the 24-hour bezel. Jump the local hour without losing track of home.",
    "m79470-0003",
  ],
  [
    "Oris",
    "Big Crown Pointer Date",
    "754-1",
    41,
    4,
    "The Bullseye’s red tip points to today’s date on the outer scale. Unlock the oversized crown, pull it out one click and turn it to advance the pointer.",
    "01 754 7779 4061-07 5 19 25",
  ],
  [
    "Longines",
    "Conquest",
    "L888.5",
    72,
    3.5,
    "Look through the window at six. White numerals on a blue disc match the sunray dial. Turn the crown at the first click to change the date.",
    "L3.720.4.92.6",
  ],
  [
    "Grand Seiko",
    "Snowflake",
    "9R65",
    72,
    null,
    "Watch the blue seconds hand glide over the textured dial. Wind the crown and follow the small power reserve hand at eight.",
    "SBGA211",
  ],
  [
    "Longines",
    "HydroConquest",
    "L888.5",
    72,
    3.5,
    "Drag the black bezel counterclockwise until its triangle lines up with the minute hand. Read elapsed minutes on the bezel. Tap for a single click, or flip the 39 mm watch for a cutaway view.",
    "L3.779.4.56.6",
  ],
  [
    "Tudor",
    "Black Bay 54",
    "MT5400",
    70,
    4,
    "The 37 mm Black Bay 54 pairs a gilt minute track with a rotating dive bezel. Tap the crown to unlock it, then pull once to set the time. Watch the lollipop seconds hand stop.",
    "m79000n-0001",
  ],
];
export function lessons(i) {
  const omega = i < 2;
  return [
    ["Overview", "", ""],
    [
      "Winding",
      "winding",
      i
        ? "Turn the crown to wind by hand. A slipping bridle lets the spring slide against the barrel wall once fully wound. The rotor can wind the watch for you, too."
        : "Turn the crown. The winding gears turn the barrel arbor, tightening the coiled mainspring. It can store about 50 hours of energy. On a real hand-wound watch, stop when you feel firm resistance.",
    ],
    [
      "Gear train",
      "train",
      "The mainspring slowly turns the barrel. Each large wheel drives a smaller pinion on the next shaft. The train trades torque for speed until the fourth wheel turns once a minute to drive the seconds hand.",
    ],
    ...(i === 5
      ? [
          [
            "Glide wheel",
            "glide",
            "The mainspring spins the gold glide wheel eight times a second. Its magnet generates electricity in the copper coil. A circuit compares the wheel’s speed with a quartz reference and applies an electromagnetic brake when it runs too fast. Try slow motion.",
          ],
          [
            "Power reserve",
            "reserve",
            "Tap the locked crown once, then drag up to wind. The small hand swings left as the mainspring fills. It points up when empty and left at a full 72 hours. Flip the watch and spin the rotor to add two hours in this simulation.",
          ],
        ]
      : [
          [
            "Escapement",
            "escape",
            omega
              ? "The Co-Axial escapement releases the train one step at a time. On alternate swings the escape wheel gives the balance a push directly, then through the lever. These impulses keep the balance swinging."
              : "The lever rocks between two positions. One pallet unlocks the escape wheel, a tooth pushes the pallet, and the fork passes that impulse to the balance. The opposite pallet catches the next tooth.",
          ],
          [
            "Balance",
            "balance",
            `The hairspring pulls the balance back toward centre. Its ${models[i][4]} full swings per second give the watch ${models[i][4] * 2} beats per second. Each beat lets the gear train advance a precise step.`,
          ],
        ]),
    ...(i
      ? [
          [
            "Rotor",
            "auto",
            i === 5
              ? "Tap the rotor. As it turns, an eccentric pin rocks the two arms of the Magic Lever. One pushes and the other pulls the winding wheel, so either direction winds the mainspring."
              : i === 7
                ? "Tap the left or right side of the rotor to spin it in either direction. The reversing gears keep winding the mainspring the same way. Hide the decorative plate to see them turn."
                : "As your wrist moves, the weighted rotor swings around its bearing. Reversing gears convert either direction of rotation into winding in one direction. Click the rotor to spin it and wind the mainspring.",
          ],
          i === 7 ? [
            "Dive bezel",
            "bezel",
            "Drag the bezel counterclockwise until the triangle meets the minute hand. Tap once to move the triangle back one minute. The hand now reads one minute elapsed. Each silver bar marks five minutes.",
          ] : [
            i === 3 ? "Pointer date" : "Date",
            "date",
            i === 3
              ? "Follow the red tip around the dial. Tap the crown twice from locked, then drag up to advance one day at a time. Watch the pointer cross from 31 to 1 while the hour and minute hands stay put."
              : i === 5
                ? "The date appears at three. From locked, tap the crown twice and drag up. The disc advances by one day at a time while the blue seconds hand continues to glide."
                : i === 1 || i === 4 || i === 6
                  ? `Tap the crown twice from locked and drag up. A jumper holds each of the 31 numbers in the window at ${i === 6 ? "three" : "six"}. After a short month, advance past the unused dates to reach 1.`
                  : "Set local time to 23:45 and turn the crown slowly. In this simulation, a finger nudges the date ring halfway to the next day by midnight. It snaps into place at 00:01. Turn back to reverse it. The ring has 31 positions, so shorter months need a correction.",
          ],
          ...(i === 2
            ? [
                [
                  "GMT",
                  "gmt",
                  "Read the yellow hand against the fixed outer scale. It circles once a day, so 12 is at the bottom and 24 at the top. Jump the short snowflake hand to local time. The date follows local time.",
                ],
              ]
            : []),
        ]
      : [
          [
            "Chronograph",
            "chrono",
            "The upper pusher turns a cam that moves the clutch wheel into mesh with the central stopwatch wheel. Stop to disengage it. Reset drops hammers onto heart-shaped cams, returning the seconds, 30-minute and 12-hour hands to zero.",
          ],
        ]),
  ];
}
