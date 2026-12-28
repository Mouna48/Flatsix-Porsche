// All content that changes lives here, so you can edit it without touching the logic.

// key -> [Wikimedia Commons file name, fallback label, width]
const PHOTOS = {
  hero:  ['Porsche 992 Turbo S 1X7A0413.jpg', '911 Turbo S', 1920],
  p356:  ['Porsche 356 pre A coupes Classic-Gala 2021 1X7A0169.jpg', '356 Pre-A', 1920],
  p356b: ['1952 Porsche 356 1500 Super in Black (Greenwich), front right.jpg', '356 1500 Super', 960],
  p911:  ['1964 Porsche 911.jpg', '1964 911', 1920],
  t930:  ['Porsche 930 Turbo Toyo Tires.jpg', '930 Turbo', 1280],
  t964:  ['Porsche 911 (964) Turbo (10317085456).jpg', '964 Turbo', 1280],
  t993:  ['1998 Porsche 993 Turbo WLS2 in Polar Silver Metallic, front left.jpg', '993 Turbo', 1280],
  t992:  ['Porsche 992 Turbo S 1X7A0363.jpg', '992 Turbo S', 1280],
  l959:  ['1988 Porsche 959 Coupe.jpg', '959', 1920],
  lcgt:  ['Porsche Carrera GT Front 3-4.JPG', 'Carrera GT', 1920],
  l918:  ['Porsche 918 Spyder IAA 2013.jpg', '918 Spyder', 1920],
};

// Factory figures (rounded). Check them against Porsche's own pages before publishing.
const CARS = [
  { name: '911 (1964)',             power: 130, sprint: 9.1, top: 210 },
  { name: '930 Turbo (1975)',       power: 260, sprint: 5.5, top: 250 },
  { name: '964 Turbo (1991)',       power: 320, sprint: 5.0, top: 270 },
  { name: '993 Turbo (1995)',       power: 408, sprint: 4.5, top: 290 },
  { name: '959 (1986)',             power: 450, sprint: 3.7, top: 315 },
  { name: 'Carrera GT (2003)',      power: 612, sprint: 3.9, top: 330 },
  { name: '918 Spyder (2013)',      power: 887, sprint: 2.6, top: 345 },
  { name: '911 Turbo S (992.2)',    power: 711, sprint: 2.5, top: 322 },
];
