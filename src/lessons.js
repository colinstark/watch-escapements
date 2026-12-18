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
    "8900",
    60,
    3.5,
    "An automatic watch with a date at six. Flip the watch and tap the rotor to wind the twin barrels, or jump the hour hand across midnight.",
    "22010412101002",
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
    ...(i
      ? [
          [
            "Rotor",
            "auto",
            "As your wrist moves, the weighted rotor swings around its bearing. Reversing gears convert either direction of rotation into winding in one direction. Click the rotor to spin it and wind the mainspring.",
          ],
          [
            i === 3 ? "Pointer date" : "Date",
            "date",
            i === 3
              ? "Follow the red tip around the dial. Tap the crown twice from locked, then drag up to advance one day at a time. Watch the pointer cross from 31 to 1 while the hour and minute hands stay put."
              : i === 4
                ? "Tap the crown twice from locked and drag up. A jumper holds each of the 31 numbers in the window at six. After a short month, advance past the unused dates to reach 1."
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
