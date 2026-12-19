// Centred, unpainted outlines so printed ink and applied metal can share a die.
export function omegaLogo(y, scale = 1) {
  return `<g aria-label="OMEGA" fill-rule="evenodd" transform="translate(0 ${y}) scale(${scale})">
    <path d="M-12 -4.4H-10.5L-9.6 -3H-5.8C-15.5 -11.2 -9.6 -23.5 0 -23.5S15.5 -11.2 5.8 -3H9.6L10.5 -4.4H12L10.9 0H2.5V-2.8C10.7 -7 9.5 -21 0 -21S-10.7 -7 -2.5 -2.8V0H-10.9Z"/>
    <path d="M-31 2.7A7.6 7.6 0 1 0 -31 17.9A7.6 7.6 0 1 0 -31 2.7M-31 5.1A5.2 5.2 0 1 0 -31 15.5A5.2 5.2 0 1 0 -31 5.1
      M-22.8 17.5L-19.8 2.4L-14.4 12.8L-9 2.4L-6 17.5H-8.6L-10.1 9.2L-14.4 17.9L-18.7 9.2L-20.2 17.5Z
      M-4.1 3.1H5.4V5.4H-1.6V9H4.4V11.3H-1.6V15.2H5.4V17.5H-4.1Z
      M21 5.5L19.2 7.1A5.2 5.2 0 1 0 19.8 11.7H14.6V9.4H22.4A7.65 7.65 0 1 1 21 5.5Z
      M23 17.5L30.7 2.4L38.4 17.5H35.5L33.9 14.2H27.5L25.9 17.5ZM28.6 12H32.8L30.7 7.7Z"/>
  </g>`;
}

export function longinesWordmark(y) {
  const n = "M0 0H3.5L11 7.7V1.2H9V0H14V1.2H12.5V11.2H11L3 3V9.8H5V11H0V9.8H1.5V1.2H0Z";
  return `<g aria-label="LONGINES" fill="#fff" transform="translate(0 ${y})" fill-rule="evenodd">
    <g transform="translate(-51.5 0)">
      <path d="M0 0H6V1.2H4V9.8H9L10 7H11V11H0V9.8H1.5V1.2H0Z"/>
      <path transform="translate(19 5.5)" d="M-6.5 0A6.5 5.7 0 1 0 6.5 0A6.5 5.7 0 1 0 -6.5 0M-4 0A4 4.5 0 1 0 4 0A4 4.5 0 1 0 -4 0"/>
      <path transform="translate(27 0)" d="${n}"/>
      <path transform="translate(42 0)" d="M12 0V4H10.7C10 -.1 2.5 .3 2.5 5.5Q2.5 11 10 9.2V6.8H6.7V5.5H12.5V11H11L10.4 10.1C6 12.5 0 10.8 0 5.5C0 .8 5 -1.5 10.7 .9Z"/>
      <path transform="translate(57 0)" d="M0 0H6V1.2H4.2V9.8H6V11H0V9.8H1.8V1.2H0Z"/>
      <path transform="translate(65 0)" d="${n}"/>
      <path transform="translate(80 0)" d="M0 0H11V3.5H10L9 1.2H4V4.9H7V3.5H8V7.5H7V6.1H4V9.8H9L10 7.5H11V11H0V9.8H1.5V1.2H0Z"/>
      <path transform="translate(93 0)" d="M9 0V3.5H8C6 0 1.5 1 1.5 2.5C1.5 4.5 10 3.5 10 7.8Q10 12.5 1 10.5L0 11V7H1C2 10.5 8 10.7 8 8.5C8 6 0 7.5 0 3Q0 -1 8 .6Z"/>
    </g>
  </g>`;
}

export function wingedHourglass(y) {
  const wing = `<path d="M4 -5L7 -6.5H39Q36 -3 32 -3L30 -1H25L22 1H17L14 3H10L8 4H4Z"/>
    <path d="M27 -4H33M18 -2H24M9 0H15" stroke="#222630" stroke-width=".85" stroke-linecap="round"/>`;
  return `<g transform="translate(0 ${y})">
    ${wing}<g transform="scale(-1 1)">${wing}</g>
    <path d="M-5 -6H5V7H-5Z"/>
    <path d="M-3.5 -4.8H3.5L-3.5 5.8H3.5Z" fill="none" stroke="#191d25" stroke-width="1.2" stroke-linejoin="round"/>
  </g>`;
}

export const orisLogo = `<g aria-label="ORIS" transform="translate(0 -71)" fill-rule="evenodd">
  <path d="M-28 -10.5A11 10.5 0 1 0 -28 10.5A11 10.5 0 1 0 -28 -10.5M-28 -6.4A6.4 6.4 0 1 0 -28 6.4A6.4 6.4 0 1 0 -28 -6.4
    M-14 -10H-4C5 -10 6 .5 0 3L5 10H-.5L-5 4H-9.5V10H-14ZM-9.5 -6V0H-4.5C0 0 0 -6 -4.5 -6Z
    M8 -10H12.6V10H8Z
    M33 -7.5L30.5 -4.2C27 -7 21 -7.5 21 -4.8C21 -1.6 34 -3.2 34 4.1C34 12.2 22 12.1 15.7 7L18.4 3.8C23 7.3 29.3 7.6 29.3 4.6C29.3 1.5 16.4 3.1 16.4 -4.1C16.4 -11.2 26.4 -12.6 33 -7.5Z" transform="translate(2.5 0)"/>
</g>`;

export const tudorLogo = `<g aria-label="TUDOR" fill-rule="evenodd">
  <path d="M-7.5 -96Q0 -93.8 7.5 -96V-87Q7.5 -81 0 -76Q-7.5 -81 -7.5 -87ZM-5.8 -94V-90H-.9V-93.4ZM5.8 -94V-90H.9V-93.4ZM-5.8 -88Q-6 -82.6 0 -78Q6 -82.6 5.8 -88Z"/>
  <path transform="translate(0 -72)" d="M-36 0H-23V4H-24.5L-25.3 1.6H-28V11.4H-26V13H-33V11.4H-31V1.6H-33.7L-34.5 4H-36Z
    M-22 0H-15V1.5H-17V8C-17 13 -10.8 12.4 -10.8 8V1.5H-12.5V0H-7V1.5H-8.8V8C-8.8 15 -20 15.2 -20 8V1.5H-22Z
    M-6 0H.8C10.8 0 10.8 13 .8 13H-6V11.5H-4.2V1.5H-6ZM-1.2 1.6V11.4H.6C6.2 11.4 6.2 1.6 .6 1.6Z
    M15.5 -.3A7 6.8 0 1 0 15.5 13.3A7 6.8 0 1 0 15.5 -.3M15.5 1.3A3.8 5.2 0 1 0 15.5 11.7A3.8 5.2 0 1 0 15.5 1.3
    M23 0H30.5C37 0 37.2 6 32 7L35.8 11.5H37V13H32.9L28.6 7.4H27.8V11.5H29.5V13H23V11.5H24.8V1.5H23ZM27.8 1.5V6H29.5C33 6 33 1.5 29.5 1.5Z"/>
</g>`;
