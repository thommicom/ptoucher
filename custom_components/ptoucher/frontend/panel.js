// P-Toucher – Seitenleiste "P-Toucher"
// Icons fuers Label: Material Design Icons (Pictogrammers, Apache 2.0), Name -> [Bezeichnung, SVG-Pfad]
const ICONS = {"emoticon-happy-outline": ["Smiley", "M20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12M22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12M10,9.5C10,10.3 9.3,11 8.5,11C7.7,11 7,10.3 7,9.5C7,8.7 7.7,8 8.5,8C9.3,8 10,8.7 10,9.5M17,9.5C17,10.3 16.3,11 15.5,11C14.7,11 14,10.3 14,9.5C14,8.7 14.7,8 15.5,8C16.3,8 17,8.7 17,9.5M12,17.23C10.25,17.23 8.71,16.5 7.81,15.42L9.23,14C9.68,14.72 10.75,15.23 12,15.23C13.25,15.23 14.32,14.72 14.77,14L16.19,15.42C15.29,16.5 13.75,17.23 12,17.23Z"], "emoticon-sad-outline": ["Traurig", "M20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12M22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12M15.5,8C16.3,8 17,8.7 17,9.5C17,10.3 16.3,11 15.5,11C14.7,11 14,10.3 14,9.5C14,8.7 14.7,8 15.5,8M10,9.5C10,10.3 9.3,11 8.5,11C7.7,11 7,10.3 7,9.5C7,8.7 7.7,8 8.5,8C9.3,8 10,8.7 10,9.5M12,14C13.75,14 15.29,14.72 16.19,15.81L14.77,17.23C14.32,16.5 13.25,16 12,16C10.75,16 9.68,16.5 9.23,17.23L7.81,15.81C8.71,14.72 10.25,14 12,14Z"], "emoticon-cool-outline": ["Cool", "M19,10C19,11.38 16.88,12.5 15.5,12.5C14.12,12.5 12.75,11.38 12.75,10H11.25C11.25,11.38 9.88,12.5 8.5,12.5C7.12,12.5 5,11.38 5,10H4.25C4.09,10.64 4,11.31 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,11.31 19.91,10.64 19.75,10H19M12,4C9.04,4 6.45,5.61 5.07,8H18.93C17.55,5.61 14.96,4 12,4M22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12M12,17.23C10.25,17.23 8.71,16.5 7.81,15.42L9.23,14C9.68,14.72 10.75,15.23 12,15.23C13.25,15.23 14.32,14.72 14.77,14L16.19,15.42C15.29,16.5 13.75,17.23 12,17.23Z"], "heart": ["Herz", "M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"], "star": ["Stern", "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z"], "home": ["Haus", "M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z"], "lightbulb": ["Lampe", "M12,2A7,7 0 0,0 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H15A1,1 0 0,0 16,17V14.74C17.81,13.47 19,11.38 19,9A7,7 0 0,0 12,2M9,21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9V21Z"], "ceiling-light": ["Deckenlampe", "M8,9H11V4H13V9H16L20,17H4L8,9M14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18H14Z"], "lamp": ["Stehlampe", "M8,2H16L20,14H4L8,2M11,15H13V20H18V22H6V20H11V15Z"], "flash": ["Blitz", "M7,2V13H10V22L17,10H13L17,2H7Z"], "power-plug": ["Stecker", "M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z"], "power-socket-de": ["Steckdose", "M4.22 2A2.22 2.22 0 0 0 2 4.22V19.78C2 21 3 22 4.22 22H19.78A2.22 2.22 0 0 0 22 19.78V4.22C22 3 21 2 19.78 2H4.22M11 4.07V6H13V4.07A8 8 0 0 1 20 12A8 8 0 0 1 13 19.93V18H11V19.93A8 8 0 0 1 4 12A8 8 0 0 1 11 4.07M7.5 10.5A1.5 1.5 0 0 0 6 12C6 12.83 6.66 13.5 7.5 13.5A1.5 1.5 0 0 0 9 12A1.5 1.5 0 0 0 7.5 10.5M16.5 10.5A1.5 1.5 0 0 0 15 12A1.5 1.5 0 0 0 16.5 13.5A1.5 1.5 0 0 0 18 12A1.5 1.5 0 0 0 16.5 10.5Z"], "light-switch": ["Schalter", "M8 6V18H16V6H8M14 10H10V8H14V10M19.4 1.6C19 1.2 18.5 1 18 1H6C5.5 1 5 1.2 4.6 1.6C4.2 2 4 2.5 4 3V21C4 21.5 4.2 22 4.6 22.4C5 22.8 5.5 23 6 23H18C18.5 23 19 22.8 19.4 22.4C19.8 22 20 21.5 20 21V3C20 2.5 19.8 2 19.4 1.6M18 21H6V3H18V21Z"], "fire": ["Feuer", "M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z"], "water": ["Wasser", "M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z"], "water-pump": ["Pumpe", "M19,14.5C19,14.5 21,16.67 21,18A2,2 0 0,1 19,20A2,2 0 0,1 17,18C17,16.67 19,14.5 19,14.5M5,18V9A2,2 0 0,1 3,7A2,2 0 0,1 5,5V4A2,2 0 0,1 7,2H9A2,2 0 0,1 11,4V5H19A2,2 0 0,1 21,7V9L21,11A1,1 0 0,1 22,12A1,1 0 0,1 21,13H17A1,1 0 0,1 16,12A1,1 0 0,1 17,11V9H11V18H12A2,2 0 0,1 14,20V22H2V20A2,2 0 0,1 4,18H5Z"], "thermometer": ["Thermometer", "M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z"], "snowflake": ["Schnee", "M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z"], "radiator": ["Heizkörper", "M7.95,3L6.53,5.19L7.95,7.4H7.94L5.95,10.5L4.22,9.6L5.64,7.39L4.22,5.19L6.22,2.09L7.95,3M13.95,2.89L12.53,5.1L13.95,7.3L13.94,7.31L11.95,10.4L10.22,9.5L11.64,7.3L10.22,5.1L12.22,2L13.95,2.89M20,2.89L18.56,5.1L20,7.3V7.31L18,10.4L16.25,9.5L17.67,7.3L16.25,5.1L18.25,2L20,2.89M2,22V14A2,2 0 0,1 4,12H20A2,2 0 0,1 22,14V22H20V20H4V22H2M6,14A1,1 0 0,0 5,15V17A1,1 0 0,0 6,18A1,1 0 0,0 7,17V15A1,1 0 0,0 6,14M10,14A1,1 0 0,0 9,15V17A1,1 0 0,0 10,18A1,1 0 0,0 11,17V15A1,1 0 0,0 10,14M14,14A1,1 0 0,0 13,15V17A1,1 0 0,0 14,18A1,1 0 0,0 15,17V15A1,1 0 0,0 14,14M18,14A1,1 0 0,0 17,15V17A1,1 0 0,0 18,18A1,1 0 0,0 19,17V15A1,1 0 0,0 18,14Z"], "fan": ["Lüfter", "M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z"], "air-conditioner": ["Klima", "M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z"], "solar-power": ["Solar", "M11.45,2V5.55L15,3.77L11.45,2M10.45,8L8,10.46L11.75,11.71L10.45,8M2,11.45L3.77,15L5.55,11.45H2M10,2H2V10C2.57,10.17 3.17,10.25 3.77,10.25C7.35,10.26 10.26,7.35 10.27,3.75C10.26,3.16 10.17,2.57 10,2M17,22V16H14L19,7V13H22L17,22Z"], "battery": ["Batterie", "M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z"], "ev-station": ["Ladestation", "M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7.03 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14A2,2 0 0,0 15,12H14V5A2,2 0 0,0 12,3H6A2,2 0 0,0 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M8,18V13.5H6L10,6V11H12L8,18Z"], "wifi": ["WLAN", "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z"], "bluetooth": ["Bluetooth", "M14.88,16.29L13,18.17V14.41M13,5.83L14.88,7.71L13,9.58M17.71,7.71L12,2H11V9.58L6.41,5L5,6.41L10.59,12L5,17.58L6.41,19L11,14.41V22H12L17.71,16.29L13.41,12L17.71,7.71Z"], "zigbee": ["Zigbee", "M4.06,6.15C3.97,6.17 3.88,6.22 3.8,6.28C2.66,7.9 2,9.87 2,12A10,10 0 0,0 12,22C15,22 17.68,20.68 19.5,18.6L17,18.85C14.25,19.15 11.45,19.19 8.66,18.96C7.95,18.94 7.24,18.76 6.59,18.45C5.73,18.06 5.15,17.23 5.07,16.29C5.06,16.13 5.12,16 5.23,15.87L7.42,13.6L15.03,5.7V5.6H10.84C8.57,5.64 6.31,5.82 4.06,6.15M20.17,17.5C20.26,17.47 20.35,17.44 20.43,17.39C21.42,15.83 22,14 22,12A10,10 0 0,0 12,2C9.22,2 6.7,3.13 4.89,4.97H5.17C8.28,4.57 11.43,4.47 14.56,4.65C15.5,4.64 16.45,4.82 17.33,5.17C18.25,5.53 18.89,6.38 19,7.37C19,7.53 18.93,7.7 18.82,7.82L9.71,17.19L9,17.95V18.06H13.14C15.5,18 17.84,17.81 20.17,17.5Z"], "router-wireless": ["Router", "M20.2,5.9L21,5.1C19.6,3.7 17.8,3 16,3C14.2,3 12.4,3.7 11,5.1L11.8,5.9C13,4.8 14.5,4.2 16,4.2C17.5,4.2 19,4.8 20.2,5.9M19.3,6.7C18.4,5.8 17.2,5.3 16,5.3C14.8,5.3 13.6,5.8 12.7,6.7L13.5,7.5C14.2,6.8 15.1,6.5 16,6.5C16.9,6.5 17.8,6.8 18.5,7.5L19.3,6.7M19,13H17V9H15V13H5A2,2 0 0,0 3,15V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V15A2,2 0 0,0 19,13M8,18H6V16H8V18M11.5,18H9.5V16H11.5V18M15,18H13V16H15V18Z"], "server": ["Server", "M4,1H20A1,1 0 0,1 21,2V6A1,1 0 0,1 20,7H4A1,1 0 0,1 3,6V2A1,1 0 0,1 4,1M4,9H20A1,1 0 0,1 21,10V14A1,1 0 0,1 20,15H4A1,1 0 0,1 3,14V10A1,1 0 0,1 4,9M4,17H20A1,1 0 0,1 21,18V22A1,1 0 0,1 20,23H4A1,1 0 0,1 3,22V18A1,1 0 0,1 4,17M9,5H10V3H9V5M9,13H10V11H9V13M9,21H10V19H9V21M5,3V5H7V3H5M5,11V13H7V11H5M5,19V21H7V19H5Z"], "lan": ["Netzwerk", "M10,2C8.89,2 8,2.89 8,4V7C8,8.11 8.89,9 10,9H11V11H2V13H6V15H5C3.89,15 3,15.89 3,17V20C3,21.11 3.89,22 5,22H9C10.11,22 11,21.11 11,20V17C11,15.89 10.11,15 9,15H8V13H16V15H15C13.89,15 13,15.89 13,17V20C13,21.11 13.89,22 15,22H19C20.11,22 21,21.11 21,20V17C21,15.89 20.11,15 19,15H18V13H22V11H13V9H14C15.11,9 16,8.11 16,7V4C16,2.89 15.11,2 14,2H10M10,4H14V7H10V4M5,17H9V20H5V17M15,17H19V20H15V17Z"], "television": ["Fernseher", "M21,17H3V5H21M21,3H3A2,2 0 0,0 1,5V17A2,2 0 0,0 3,19H8V21H16V19H21A2,2 0 0,0 23,17V5A2,2 0 0,0 21,3Z"], "speaker": ["Lautsprecher", "M12,12A3,3 0 0,0 9,15A3,3 0 0,0 12,18A3,3 0 0,0 15,15A3,3 0 0,0 12,12M12,20A5,5 0 0,1 7,15A5,5 0 0,1 12,10A5,5 0 0,1 17,15A5,5 0 0,1 12,20M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8C10.89,8 10,7.1 10,6C10,4.89 10.89,4 12,4M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2Z"], "music": ["Musik", "M21,3V15.5A3.5,3.5 0 0,1 17.5,19A3.5,3.5 0 0,1 14,15.5A3.5,3.5 0 0,1 17.5,12C18.04,12 18.55,12.12 19,12.34V6.47L9,8.6V17.5A3.5,3.5 0 0,1 5.5,21A3.5,3.5 0 0,1 2,17.5A3.5,3.5 0 0,1 5.5,14C6.04,14 6.55,14.12 7,14.34V6L21,3Z"], "cctv": ["Kamera", "M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z"], "motion-sensor": ["Bewegung", "M10,0.2C9,0.2 8.2,1 8.2,2C8.2,3 9,3.8 10,3.8C11,3.8 11.8,3 11.8,2C11.8,1 11,0.2 10,0.2M15.67,1A7.33,7.33 0 0,0 23,8.33V7A6,6 0 0,1 17,1H15.67M18.33,1C18.33,3.58 20.42,5.67 23,5.67V4.33C21.16,4.33 19.67,2.84 19.67,1H18.33M21,1A2,2 0 0,0 23,3V1H21M7.92,4.03C7.75,4.03 7.58,4.06 7.42,4.11L2,5.8V11H3.8V7.33L5.91,6.67L2,22H3.8L6.67,13.89L9,17V22H10.8V15.59L8.31,11.05L9.04,8.18L10.12,10H15V8.2H11.38L9.38,4.87C9.08,4.37 8.54,4.03 7.92,4.03Z"], "door": ["Tür", "M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z"], "window-closed-variant": ["Fenster", "M21 20V2H3V20H1V23H23V20M19 4V11H13V4M5 4H11V11H5M5 20V13H11V20M13 20V13H19V20Z"], "garage": ["Garage", "M19,20H17V11H7V20H5V9L12,5L19,9V20M8,12H16V14H8V12M8,15H16V17H8V15M16,18V20H8V18H16Z"], "lock": ["Schloss", "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z"], "key": ["Schlüssel", "M7 14C5.9 14 5 13.1 5 12S5.9 10 7 10 9 10.9 9 12 8.1 14 7 14M12.6 10C11.8 7.7 9.6 6 7 6C3.7 6 1 8.7 1 12S3.7 18 7 18C9.6 18 11.8 16.3 12.6 14H16V18H20V14H23V10H12.6Z"], "bell": ["Klingel", "M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21"], "alert": ["Warnung", "M13 14H11V9H13M13 18H11V16H13M1 21H23L12 2L1 21Z"], "information": ["Info", "M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"], "check-circle": ["OK", "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z"], "close-circle": ["Nein", "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z"], "recycle": ["Recycling", "M21.82,15.42L19.32,19.75C18.83,20.61 17.92,21.06 17,21H15V23L12.5,18.5L15,14V16H17.82L15.6,12.15L19.93,9.65L21.73,12.77C22.25,13.54 22.32,14.57 21.82,15.42M9.21,3.06H14.21C15.19,3.06 16.04,3.63 16.45,4.45L17.45,6.19L19.18,5.19L16.54,9.6L11.39,9.69L13.12,8.69L11.71,6.24L9.5,10.09L5.16,7.59L6.96,4.47C7.37,3.64 8.22,3.06 9.21,3.06M5.05,19.76L2.55,15.43C2.06,14.58 2.13,13.56 2.64,12.79L3.64,11.06L1.91,10.06L7.05,10.14L9.7,14.56L7.97,13.56L6.56,16H11V21H7.4C6.47,21.07 5.55,20.61 5.05,19.76Z"], "trash-can": ["Mülleimer", "M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M9,8H11V17H9V8M13,8H15V17H13V8Z"], "washing-machine": ["Waschmaschine", "M14.83,11.17C16.39,12.73 16.39,15.27 14.83,16.83C13.27,18.39 10.73,18.39 9.17,16.83L14.83,11.17M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8Z"], "fridge": ["Kühlschrank", "M7,2H17A2,2 0 0,1 19,4V9H5V4A2,2 0 0,1 7,2M19,19A2,2 0 0,1 17,21V22H15V21H9V22H7V21A2,2 0 0,1 5,19V10H19V19M8,5V7H10V5H8M8,12V15H10V12H8Z"], "stove": ["Herd", "M6,14H8L11,17H9L6,14M4,4H5V3A1,1 0 0,1 6,2H10A1,1 0 0,1 11,3V4H13V3A1,1 0 0,1 14,2H18A1,1 0 0,1 19,3V4H20A2,2 0 0,1 22,6V19A2,2 0 0,1 20,21V22H17V21H7V22H4V21A2,2 0 0,1 2,19V6A2,2 0 0,1 4,4M18,7A1,1 0 0,1 19,8A1,1 0 0,1 18,9A1,1 0 0,1 17,8A1,1 0 0,1 18,7M14,7A1,1 0 0,1 15,8A1,1 0 0,1 14,9A1,1 0 0,1 13,8A1,1 0 0,1 14,7M20,6H4V10H20V6M4,19H20V12H4V19M6,7A1,1 0 0,1 7,8A1,1 0 0,1 6,9A1,1 0 0,1 5,8A1,1 0 0,1 6,7M13,14H15L18,17H16L13,14Z"], "coffee": ["Kaffee", "M2,21H20V19H2M20,8H18V5H20M20,3H4V13A4,4 0 0,0 8,17H14A4,4 0 0,0 18,13V10H20A2,2 0 0,0 22,8V5C22,3.89 21.1,3 20,3Z"], "silverware-fork-knife": ["Essen", "M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z"], "sofa": ["Sofa", "M12.5 7C12.5 5.89 13.39 5 14.5 5H18C19.1 5 20 5.9 20 7V9.16C18.84 9.57 18 10.67 18 11.97V14H12.5V7M6 11.96V14H11.5V7C11.5 5.89 10.61 5 9.5 5H6C4.9 5 4 5.9 4 7V9.15C5.16 9.56 6 10.67 6 11.96M20.66 10.03C19.68 10.19 19 11.12 19 12.12V15H5V12C5 10.9 4.11 10 3 10S1 10.9 1 12V17C1 18.1 1.9 19 3 19V21H5V19H19V21H21V19C22.1 19 23 18.1 23 17V12C23 10.79 21.91 9.82 20.66 10.03Z"], "bed": ["Bett", "M19,7H11V14H3V5H1V20H3V17H21V20H23V11A4,4 0 0,0 19,7M7,13A3,3 0 0,0 10,10A3,3 0 0,0 7,7A3,3 0 0,0 4,10A3,3 0 0,0 7,13Z"], "shower": ["Dusche", "M21,14V15C21,16.91 19.93,18.57 18.35,19.41L19,22H17L16.5,20C16.33,20 16.17,20 16,20H8C7.83,20 7.67,20 7.5,20L7,22H5L5.65,19.41C4.07,18.57 3,16.91 3,15V14H2V12H20V5A1,1 0 0,0 19,4C18.5,4 18.12,4.34 18,4.79C18.63,5.33 19,6.13 19,7H13A3,3 0 0,1 16,4C16.06,4 16.11,4 16.17,4C16.58,2.84 17.69,2 19,2A3,3 0 0,1 22,5V14H21V14M19,14H5V15A3,3 0 0,0 8,18H16A3,3 0 0,0 19,15V14Z"], "toilet": ["WC", "M9,22H17V19.5C19.41,17.87 21,15.12 21,12V4A2,2 0 0,0 19,2H15C13.89,2 13,2.9 13,4V12H3C3,15.09 5,18 9,19.5V22M5.29,14H18.71C18.14,15.91 16.77,17.5 15,18.33V20H11V18.33C9,18 5.86,15.91 5.29,14M15,4H19V12H15V4M16,5V8H18V5H16Z"], "car": ["Auto", "M5,11L6.5,6.5H17.5L19,11M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M18.92,6C18.72,5.42 18.16,5 17.5,5H6.5C5.84,5 5.28,5.42 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V19H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6Z"], "bicycle": ["Fahrrad", "M19 10C18.44 10 17.91 10.11 17.41 10.28L14.46 4.5H11V6H13.54L14.42 7.72L12 13.13L10.23 8.95C10.5 8.85 10.74 8.58 10.74 8.25C10.74 7.84 10.41 7.5 10 7.5H8C7.58 7.5 7.24 7.84 7.24 8.25S7.58 9 8 9H8.61L10.86 14.25H9.92C9.56 11.85 7.5 10 5 10C2.24 10 0 12.24 0 15S2.24 20 5 20C7.5 20 9.56 18.15 9.92 15.75H12.5L15.29 9.43L16.08 10.96C14.82 11.87 14 13.34 14 15C14 17.76 16.24 20 19 20S24 17.76 24 15 21.76 10 19 10M5 18.5C3.07 18.5 1.5 16.93 1.5 15S3.07 11.5 5 11.5C6.67 11.5 8.07 12.68 8.41 14.25H4V15.75H8.41C8.07 17.32 6.67 18.5 5 18.5M19 18.5C17.07 18.5 15.5 16.93 15.5 15C15.5 13.92 16 12.97 16.77 12.33L18.57 15.85L19.89 15.13L18.1 11.63C18.39 11.56 18.69 11.5 19 11.5C20.93 11.5 22.5 13.07 22.5 15S20.93 18.5 19 18.5Z"], "dog": ["Hund", "M18,4C16.29,4 15.25,4.33 14.65,4.61C13.88,4.23 13,4 12,4C11,4 10.12,4.23 9.35,4.61C8.75,4.33 7.71,4 6,4C3,4 1,12 1,14C1,14.83 2.32,15.59 4.14,15.9C4.78,18.14 7.8,19.85 11.5,20V15.72C10.91,15.35 10,14.68 10,14C10,13 12,13 12,13C12,13 14,13 14,14C14,14.68 13.09,15.35 12.5,15.72V20C16.2,19.85 19.22,18.14 19.86,15.9C21.68,15.59 23,14.83 23,14C23,12 21,4 18,4M4.15,13.87C3.65,13.75 3.26,13.61 3,13.5C3.25,10.73 5.2,6.4 6.05,6C6.59,6 7,6.06 7.37,6.11C5.27,8.42 4.44,12.04 4.15,13.87M9,12A1,1 0 0,1 8,11C8,10.46 8.45,10 9,10A1,1 0 0,1 10,11C10,11.56 9.55,12 9,12M15,12A1,1 0 0,1 14,11C14,10.46 14.45,10 15,10A1,1 0 0,1 16,11C16,11.56 15.55,12 15,12M19.85,13.87C19.56,12.04 18.73,8.42 16.63,6.11C17,6.06 17.41,6 17.95,6C18.8,6.4 20.75,10.73 21,13.5C20.75,13.61 20.36,13.75 19.85,13.87Z"], "cat": ["Katze", "M12,8L10.67,8.09C9.81,7.07 7.4,4.5 5,4.5C5,4.5 3.03,7.46 4.96,11.41C4.41,12.24 4.07,12.67 4,13.66L2.07,13.95L2.28,14.93L4.04,14.67L4.18,15.38L2.61,16.32L3.08,17.21L4.53,16.32C5.68,18.76 8.59,20 12,20C15.41,20 18.32,18.76 19.47,16.32L20.92,17.21L21.39,16.32L19.82,15.38L19.96,14.67L21.72,14.93L21.93,13.95L20,13.66C19.93,12.67 19.59,12.24 19.04,11.41C20.97,7.46 19,4.5 19,4.5C16.6,4.5 14.19,7.07 13.33,8.09L12,8M9,11A1,1 0 0,1 10,12A1,1 0 0,1 9,13A1,1 0 0,1 8,12A1,1 0 0,1 9,11M15,11A1,1 0 0,1 16,12A1,1 0 0,1 15,13A1,1 0 0,1 14,12A1,1 0 0,1 15,11M11,14H13L12.3,15.39C12.5,16.03 13.06,16.5 13.75,16.5A1.5,1.5 0 0,0 15.25,15H15.75A2,2 0 0,1 13.75,17C13,17 12.35,16.59 12,16V16H12C11.65,16.59 11,17 10.25,17A2,2 0 0,1 8.25,15H8.75A1.5,1.5 0 0,0 10.25,16.5C10.94,16.5 11.5,16.03 11.7,15.39L11,14Z"], "flower": ["Blume", "M3,13A9,9 0 0,0 12,22C12,17 7.97,13 3,13M12,5.5A2.5,2.5 0 0,1 14.5,8A2.5,2.5 0 0,1 12,10.5A2.5,2.5 0 0,1 9.5,8A2.5,2.5 0 0,1 12,5.5M5.6,10.25A2.5,2.5 0 0,0 8.1,12.75C8.63,12.75 9.12,12.58 9.5,12.31C9.5,12.37 9.5,12.43 9.5,12.5A2.5,2.5 0 0,0 12,15A2.5,2.5 0 0,0 14.5,12.5C14.5,12.43 14.5,12.37 14.5,12.31C14.88,12.58 15.37,12.75 15.9,12.75C17.28,12.75 18.4,11.63 18.4,10.25C18.4,9.25 17.81,8.4 16.97,8C17.81,7.6 18.4,6.74 18.4,5.75C18.4,4.37 17.28,3.25 15.9,3.25C15.37,3.25 14.88,3.41 14.5,3.69C14.5,3.63 14.5,3.56 14.5,3.5A2.5,2.5 0 0,0 12,1A2.5,2.5 0 0,0 9.5,3.5C9.5,3.56 9.5,3.63 9.5,3.69C9.12,3.41 8.63,3.25 8.1,3.25A2.5,2.5 0 0,0 5.6,5.75C5.6,6.74 6.19,7.6 7.03,8C6.19,8.4 5.6,9.25 5.6,10.25M12,22A9,9 0 0,0 21,13C16,13 12,17 12,22Z"], "leaf": ["Blatt", "M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"], "tree": ["Baum", "M11,21V16.74C10.53,16.91 10.03,17 9.5,17C7,17 5,15 5,12.5C5,11.23 5.5,10.09 6.36,9.27C6.13,8.73 6,8.13 6,7.5C6,5 8,3 10.5,3C12.06,3 13.44,3.8 14.25,5C14.33,5 14.41,5 14.5,5A5.5,5.5 0 0,1 20,10.5A5.5,5.5 0 0,1 14.5,16C14,16 13.5,15.93 13,15.79V21H11Z"], "weather-sunny": ["Sonne", "M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z"], "weather-night": ["Mond", "M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z"], "gift": ["Geschenk", "M9.06,1.93C7.17,1.92 5.33,3.74 6.17,6H3A2,2 0 0,0 1,8V10A1,1 0 0,0 2,11H11V8H13V11H22A1,1 0 0,0 23,10V8A2,2 0 0,0 21,6H17.83C19,2.73 14.6,0.42 12.57,3.24L12,4L11.43,3.22C10.8,2.33 9.93,1.94 9.06,1.93M9,4C9.89,4 10.34,5.08 9.71,5.71C9.08,6.34 8,5.89 8,5A1,1 0 0,1 9,4M15,4C15.89,4 16.34,5.08 15.71,5.71C15.08,6.34 14,5.89 14,5A1,1 0 0,1 15,4M2,12V20A2,2 0 0,0 4,22H20A2,2 0 0,0 22,20V12H13V20H11V12H2Z"], "cake-variant": ["Kuchen", "M12,6C13.11,6 14,5.1 14,4C14,3.62 13.9,3.27 13.71,2.97L12,0L10.29,2.97C10.1,3.27 10,3.62 10,4A2,2 0 0,0 12,6M16.6,16L15.53,14.92L14.45,16C13.15,17.29 10.87,17.3 9.56,16L8.5,14.92L7.4,16C6.75,16.64 5.88,17 4.96,17C4.23,17 3.56,16.77 3,16.39V21A1,1 0 0,0 4,22H20A1,1 0 0,0 21,21V16.39C20.44,16.77 19.77,17 19.04,17C18.12,17 17.25,16.64 16.6,16M18,9H13V7H11V9H6A3,3 0 0,0 3,12V13.54C3,14.62 3.88,15.5 4.96,15.5C5.5,15.5 6,15.3 6.34,14.93L8.5,12.8L10.61,14.93C11.35,15.67 12.64,15.67 13.38,14.93L15.5,12.8L17.65,14.93C18,15.3 18.5,15.5 19.03,15.5C20.11,15.5 21,14.62 21,13.54V12A3,3 0 0,0 18,9Z"], "baby-face-outline": ["Baby", "M14.5,9.25A1.25,1.25 0 0,1 15.75,10.5A1.25,1.25 0 0,1 14.5,11.75A1.25,1.25 0 0,1 13.25,10.5A1.25,1.25 0 0,1 14.5,9.25M9.5,9.25A1.25,1.25 0 0,1 10.75,10.5A1.25,1.25 0 0,1 9.5,11.75A1.25,1.25 0 0,1 8.25,10.5A1.25,1.25 0 0,1 9.5,9.25M7.5,14H16.5C15.74,15.77 14,17 12,17C10,17 8.26,15.77 7.5,14M1,12C1,10.19 2.2,8.66 3.86,8.17C5.29,5.11 8.4,3 12,3C15.6,3 18.71,5.11 20.15,8.17C21.8,8.66 23,10.19 23,12C23,13.81 21.8,15.34 20.15,15.83C18.71,18.89 15.6,21 12,21C8.4,21 5.29,18.89 3.86,15.83C2.2,15.34 1,13.81 1,12M12,5C8.82,5 6.14,7.12 5.28,10H5A2,2 0 0,0 3,12A2,2 0 0,0 5,14H5.28C6.14,16.88 8.82,19 12,19C15.18,19 17.86,16.88 18.72,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H18.72C17.86,7.12 15.18,5 12,5Z"], "pill": ["Medikament", "M4.22,11.29L11.29,4.22C13.64,1.88 17.43,1.88 19.78,4.22C22.12,6.56 22.12,10.36 19.78,12.71L12.71,19.78C10.36,22.12 6.56,22.12 4.22,19.78C1.88,17.43 1.88,13.64 4.22,11.29M5.64,12.71C4.59,13.75 4.24,15.24 4.6,16.57L10.59,10.59L14.83,14.83L18.36,11.29C19.93,9.73 19.93,7.2 18.36,5.64C16.8,4.07 14.27,4.07 12.71,5.64L5.64,12.71Z"], "medical-bag": ["Erste Hilfe", "M10,3L8,5V7H5C3.85,7 3.12,8 3,9L2,19C1.88,20 2.54,21 4,21H20C21.46,21 22.12,20 22,19L21,9C20.88,8 20.06,7 19,7H16V5L14,3H10M10,5H14V7H10V5M11,10H13V13H16V15H13V18H11V15H8V13H11V10Z"], "phone": ["Telefon", "M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z"], "email": ["Post", "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z"], "printer": ["Drucker", "M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z"], "cog": ["Zahnrad", "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"], "wrench": ["Werkzeug", "M22.7,19L13.6,9.9C14.5,7.6 14,4.9 12.1,3C10.1,1 7.1,0.6 4.7,1.7L9,6L6,9L1.6,4.7C0.4,7.1 0.9,10.1 2.9,12.1C4.8,14 7.5,14.5 9.8,13.6L18.9,22.7C19.3,23.1 19.9,23.1 20.3,22.7L22.6,20.4C23.1,20 23.1,19.3 22.7,19Z"], "hammer": ["Hammer", "M2 19.63L13.43 8.2L12.72 7.5L14.14 6.07L12 3.89C13.2 2.7 15.09 2.7 16.27 3.89L19.87 7.5L18.45 8.91H21.29L22 9.62L18.45 13.21L17.74 12.5V9.62L16.27 11.04L15.56 10.33L4.13 21.76L2 19.63Z"], "package-variant-closed": ["Paket", "M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L10.11,5.22L16,8.61L17.96,7.5L12,4.15M6.04,7.5L12,10.85L13.96,9.75L8.08,6.35L6.04,7.5M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z"], "calendar": ["Kalender", "M19,19H5V8H19M16,1V3H8V1H6V3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3H18V1M17,12H12V17H17V12Z"], "clock-outline": ["Uhr", "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"]};
const POSL = { left: "Links (davor)", right: "Rechts (dahinter)", top: "Oben (darüber)", bottom: "Unten (darunter)", both: "Beidseitig (an beiden Enden)" };
// Freie Zusatzzeilen fuer Geraetelabels (Zeile 5 bis 12)
const XFIELDS = [5, 6, 7, 8, 9, 10, 11, 12].map((i) => "x" + i);
const FIELDS = [
  ["name", "Name"],
  ["entity", "Entitäts-ID"],
  ["area", "Bereich"],
  ["integration", "Integration"],
  ["app", "App"],
  ["qr", "QR-Code"],
];


const TR = {"en": {"Neue Geräte": "New devices", "Gedruckt": "Printed", "Suche": "Search", "Ausgeblendet": "Hidden", "Eigenes Label": "Custom label", "Warteschlange": "Queue", "Einstellungen": "Settings", "Name": "Name", "Bereich": "Area", "Hersteller / Modell": "Manufacturer / model", "Apps und Integration": "Apps and integration", "Integration": "Integration", "Hinzugefügt": "Added", "Label drucken": "Print label", "Erneut drucken": "Print again", "Gerät": "Device", "Ausblenden": "Hide", "Einblenden": "Unhide", "Jetzt drucken": "Print now", "Abbrechen": "Cancel", "Aufs Label:": "On the label:", "Entitäts-ID": "Entity ID", "QR-Code": "QR code", "Eine Namensänderung hier benennt das Gerät in Home Assistant um.": "Changing the name here renames the device in Home Assistant.", "Abweichender Text nur fürs Label (leer = wie oben):": "Different text for the label only (empty = as above):", "– kein Bereich –": "– no area –", "nur Standardname – gegebenenfalls umbenennen": "default name only – rename if needed", "Keine neuen Geräte.": "No new devices.", "Noch keine gedruckten Geräte.": "No printed devices yet.", "Keine ausgeblendeten Geräte.": "No hidden devices.", "Keine Treffer.": "No results.", "Suchbegriff eingeben.": "Enter a search term.", "Suchen": "Search", "10 weitere anzeigen": "Show 10 more", "Status prüfen": "Check status", "Die Warteschlange ist leer.": "The queue is empty.", "Warteschlange leeren": "Clear queue", "Nr.": "No.", "Inhalt": "Content", "Status": "Status", "Zeit": "Time", "Erneut": "Retry", "Löschen": "Delete", "wartet": "waiting", "druckt": "printing", "fertig": "done", "Fehler": "error", "Schriftart": "Font", "Ausrichtung": "Orientation", "Standardmäßig aufs Label": "On the label by default", "Schneiden und Band": "Cutting and tape", "Allgemein": "General", "Automatisch abschneiden": "Cut automatically", "Halbschnitt (Trägerband bleibt ganz)": "Half cut (backing stays intact)", "Kettendruck (Band sparen, letztes Label nicht abschneiden)": "Chain printing (save tape, last label not cut)", "Rand vorn und hinten (mm)": "Margin front and back (mm)", "Kopien pro Druck": "Copies per print", "Zusätzlicher Rand hinten zum Zentrieren (mm)": "Extra trailing margin for centering (mm)", "Der Drucker lässt vorne immer etwas Band frei (Abstand Druckkopf–Messer). Den gleichen Wert hier eintragen, dann sitzt der Inhalt mittig.": "The printer always leaves some blank tape at the front (print head to cutter). Enter the same value here to center the content.", "Bei neuen Geräten nachfragen": "Ask when new devices appear", "In der Seitenleiste anzeigen": "Show in sidebar", "So sieht das Label aus (12-mm-Band, Beispiel):": "This is how the label looks (12 mm tape, example):", "Horizontal (Text entlang des Bands)": "Horizontal (text along the tape)", "Vertikal (Text quer zum Band)": "Vertical (text across the tape)", "Bis zu drei Zeilen freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Up to three lines of free text, optionally with a QR code (e.g. a web address or a Wi-Fi code).", "Zeile 1": "Line 1", "Zeile 2": "Line 2", "Zeile 3": "Line 3", "QR-Code dazu": "Add QR code", "QR-Inhalt": "QR content", "Vorschau": "Preview", "Drucken": "Print", "Zuletzt gedruckt": "Recently printed", "Auswahl aufheben": "Clear selection", "Alle auswählen": "Select all", "Lade Einstellungen ...": "Loading settings ...", "Gespeichert.": "Saved.", "Prüfe Drucker ...": "Checking printer ...", "Drucker": "Printer", "Name oder Bereich, z. B. Küche": "Name or area, e.g. kitchen", "Bitte Text oder QR-Inhalt eingeben.": "Please enter text or QR content.", "Mindestens ein Feld muss aktiv bleiben.": "At least one field must stay enabled.", "Bitte mindestens ein Feld auswählen.": "Please select at least one field.", "Erneut in die Warteschlange gestellt.": "Queued again.", "Ausgeblendet. Zu finden unter „Ausgeblendet“.": "Hidden. You can find it under “Hidden”.", "Wieder eingeblendet.": "Shown again.", "Alle offenen Aufträge aus der Warteschlange löschen?": "Delete all open jobs from the queue?", "Sprache": "Language", "Automatisch (Home Assistant)": "Automatic (Home Assistant)", "Name hier ändern = Umbenennung in Home Assistant; nur fürs Label ändern geht im Druckdialog oder unter „Eigenes Label“.": "Changing the name here renames it in Home Assistant; to change it for the label only, use the print dialog or “Custom label”.", "⟳ Status prüfen": "⟳ Check status", "Adresse im QR-Code": "Address in the QR code", "Eigene Adresse": "Custom address", "Vorgefüllt mit der externen Adresse von Home Assistant.": "Prefilled with Home Assistant's external address.", "Erneut versuchen": "Retry", "Kabellabel": "Cable label", "Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt.": "Flag: text at both ends, the middle goes around the cable and the ends are stuck together. Wrap: text repeated, the label is wrapped around the cable.", "Text": "Text", "Kabeldurchmesser (mm)": "Cable diameter (mm)", "Art": "Type", "Fahne": "Flag", "Umwickeln": "Wrap", "Bitte Text fürs Kabellabel eingeben.": "Please enter text for the cable label.", "Maximale Labellänge (mm)": "Maximum label length (mm)", "leer = ohne Begrenzung": "empty = no limit", "Leer lassen = Labels wie bisher. Mit Zahl wird der Inhalt verkleinert, bis das Label samt Rändern höchstens so lang ist.": "Leave empty = labels as before. With a number, the content is shrunk until the label including margins is at most that long.", "Senkrecht (Buchstaben untereinander)": "Stacked (letters one below the other)", "Alle Optionen ▾": "All options ▾", "Optionen ausblenden ▴": "Hide options ▴", "Aufs Label": "On the label", "Schrift und Ausrichtung": "Font and orientation", "Mit diesen Optionen drucken": "Print with these options", "Vorbelegt mit den Einstellungen. Gilt nur für diesen Druck.": "Prefilled from the settings. Applies to this print only.", "Speichern": "Save", "Ungespeicherte Änderungen": "Unsaved changes", "Änderungen wurden übernommen.": "Changes have been applied.", "Ungespeicherte Änderungen verwerfen?": "Discard unsaved changes?", "Standard wie früher (keine eigene Schrift gewählt)": "Default as before (no font chosen)", "Änderungen sind noch nicht gespeichert – bitte „Speichern“ drücken.": "Changes are not saved yet – please press “Save”.", "Gedruckt am": "Printed on", "Textfeld leer = wird so gedruckt, wie es grau darin steht.": "Empty text field = printed as shown in grey.", "Neue Geräte sofort automatisch drucken": "Print new devices automatically right away", "Achtung: Dann wird für jedes neue Gerät sofort und ohne Nachfrage ein Label gedruckt. Nur einschalten, wenn dir das klar ist – sonst kostet es viel Band.": "Warning: a label is then printed immediately and without asking for every new device. Only turn this on if you really mean it – otherwise it uses a lot of tape.", "Drucker an diesem Browser (USB)": "Printer on this browser (USB)", "Über diesen Browser per USB drucken": "Print via USB from this browser", "Drucker auswählen …": "Choose printer …", "Noch kein Drucker freigegeben.": "No printer allowed yet.", "Gilt nur für diesen Browser. Gedruckt wird nur, solange die P-Toucher-Seite offen ist. Automationen und das automatische Drucken neuer Geräte nutzen weiter den Drucker in Home Assistant.": "Applies to this browser only. Printing only works while the P-Toucher page is open. Automations and automatic printing of new devices keep using the printer in Home Assistant.", "Beim P-Touch muss „Editor Lite“ aus sein. Unter Windows kann der Brother-Druckertreiber den Drucker belegen.": "“Editor Lite” must be off on the P-Touch. On Windows, the Brother printer driver may hold the printer.", "Dieser Browser kann nicht per USB drucken (nur Chrome oder Edge, über HTTPS).": "This browser cannot print via USB (Chrome or Edge only, over HTTPS).", "Kein Drucker ausgewählt.": "No printer chosen.", "Drucker in Home Assistant": "Printer in Home Assistant", "Geräteseite öffnen": "Open device page", "Dort stehen die Knöpfe, Schalter und Sensoren des Druckers, z. B. Status, Bandbreite und Warteschlange.": "It shows the printer's buttons, switches and sensors, e.g. status, tape width and queue.", "Bei der Einrichtung wurde „USB am Webbrowser“ gewählt: P-Toucher druckt immer über einen Browser, in dem diese Seite offen ist – auch Aufträge aus Automationen.": "“USB on the web browser” was chosen during setup: P-Toucher always prints through a browser that has this page open – including jobs from automations.", "Für den Drucker am Browser ist noch kein Drucker freigegeben – Einstellungen → „Drucker auswählen …“, oder beim ersten Druck auswählen.": "No printer has been allowed for the browser printer yet – Settings → “Choose printer …”, or choose it on the first print.", "Drucken über den Browser geht nur über HTTPS – diese Seite ist gerade über http:// geöffnet.": "Printing via the browser only works over HTTPS – this page is currently open over http://.", "Geräte suchen": "Search devices", "Schmal (Standard)": "Narrow (default)", "DejaVu Sans (breit)": "DejaVu Sans (wide)", "Das Gerät aus der Benachrichtigung wurde nicht gefunden.": "The device from the notification was not found.", "Mit ▲ ▼ die Reihenfolge der Zeilen festlegen. Der QR-Code steht immer am Ende.": "Use ▲ ▼ to set the order of the lines. The QR code always comes last.", "Nach oben": "Move up", "Nach unten": "Move down", "Standarddrucker": "Default printer", "„Jetzt drucken“, Benachrichtigungen, automatisches Drucken und Automationen ohne Angabe nutzen den Standarddrucker. Im Druckdialog unter „Alle Optionen“ lässt sich ein anderer wählen.": "“Print now”, notifications, automatic printing and automations without a printer set use the default printer. Another one can be chosen in the print dialog under “All options”.", "Drucker am Browser nicht eingesteckt.": "Browser printer not plugged in.", "Drucker neu auswählen …": "Choose another printer …", "Entweder ganzer Schnitt oder Halbschnitt – nur eins von beiden. Kettendruck geht mit beidem.": "Either full cut or half cut – only one of the two. Chain printing works with both.", "Nachfrage aufs Handy mit Knopf „Drucken“ an:": "Ask on the phone, with a “Print” button, on:", "Kein Handy mit der Home-Assistant-App gefunden.": "No phone with the Home Assistant app found.", "Ohne Auswahl kommt die Nachfrage nur in Home Assistant unter Benachrichtigungen, dort ohne Knopf, mit Link zum Druckdialog.": "Without a selection, the question only appears in Home Assistant under notifications, without a button but with a link to the print dialog.", "Entweder nachfragen oder sofort drucken – nur eins von beiden.": "Either ask or print right away – only one of the two.", "Label-Inhalt": "Label content", "Aussehen": "Appearance", "Schnitt": "Cutting", "Band und Ränder": "Tape and margins", "Gerät, Entität, Bereich, Hersteller oder Modell – z. B. Küche": "Device, entity, area, manufacturer or model – e.g. kitchen", "Gerätename": "Device name", "Entitäten": "Entities", "Aufräumen": "Clean-up", "Was wann von selbst aus den Listen verschwindet. 0 = nie.": "What disappears from the lists by itself, and when. 0 = never.", "Neue Geräte wandern nach … Stunden nach „Ausgeblendet“": "New devices move to “Hidden” after … hours", "Ausgeblendete werden nach … Tagen gelöscht": "Hidden ones are deleted after … days", "Gedruckte werden nach … Tagen gelöscht": "Printed ones are deleted after … days", "Offene Druckaufträge werden nach … Tagen gelöscht": "Open print jobs are deleted after … days", "Gelöscht wird nur aus den P-Toucher-Listen, die Geräte in Home Assistant bleiben.": "Only the P-Toucher lists are cleaned up, the devices stay in Home Assistant.", "Bei jedem neuen Gerät in Home Assistant fragt P-Toucher, ob ein Label gedruckt werden soll – auf den ausgewählten Handys mit Knopf „Drucken“, sonst in den Benachrichtigungen.": "For every new device in Home Assistant, P-Toucher asks whether to print a label – on the selected phones with a “Print” button, otherwise in the notifications.", "Jedes neue Gerät druckt sofort ohne Nachfrage ein Label auf dem Standarddrucker.": "Every new device prints a label right away on the default printer, without asking.", "Nach jedem Label schneidet der Drucker das Band komplett ab.": "The printer cuts the tape completely after every label.", "Nur das Label wird durchgeschnitten, das Trägerband bleibt ganz – die Labels hängen als Streifen zusammen und lassen sich leicht abziehen.": "Only the label is cut, the backing stays whole – labels stay together as a strip and peel off easily.", "Nach dem letzten Label kein Vorschub und kein Schnitt. Spart Band beim nächsten Druck, das letzte Label kommt aber erst mit dem nächsten Druck heraus.": "No feed and no cut after the last label. Saves tape on the next print, but the last label only comes out with the next print.", "Leerer Rand vor und hinter dem Inhalt des Labels.": "Blank margin before and after the label content.", "Extra Rand am Ende, damit der Inhalt mittig sitzt – der Drucker lässt vorne immer etwas Band frei.": "Extra margin at the end so the content is centred – the printer always leaves some tape blank at the front.", "Wie oft jedes Label gedruckt wird.": "How many times each label is printed.", "Welche Adresse im QR-Code steht. Er öffnet die Geräteseite in Home Assistant.": "Which address goes into the QR code. It opens the device page in Home Assistant.", "Richtung des Textes auf dem Band.": "Direction of the text on the tape.", "Auf diesem Drucker landen „Jetzt drucken“, Benachrichtigungen und Automationen ohne Druckerangabe.": "“Print now”, notifications and automations without a printer set go to this printer.", "Sprache der P-Toucher-Seite, der Benachrichtigungen und der Einrichtung.": "Language of the P-Toucher page, notifications and setup.", "Zeigt P-Toucher in der Seitenleiste von Home Assistant.": "Shows P-Toucher in the Home Assistant sidebar.", "Neue Geräte, um die sich niemand kümmert, wandern nach dieser Zeit nach „Ausgeblendet“. 0 = nie.": "New devices nobody deals with move to “Hidden” after this time. 0 = never.", "Ausgeblendete Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.": "Hidden entries are deleted from the list after this time. 0 = never.", "Druckaufträge, die nie gedruckt wurden, verschwinden nach dieser Zeit aus der Warteschlange. 0 = nie.": "Print jobs that never printed disappear from the queue after this time. 0 = never.", "Druckt über einen P-Touch, der per USB an diesem Rechner hängt. Nur in Chrome oder Edge über HTTPS.": "Prints through a P-Touch plugged into this computer via USB. Chrome or Edge over HTTPS only.", "Drucker am Webbrowser – noch nicht geprüft": "Printer on the web browser – not checked yet", "Wie in den Einstellungen": "As in the settings", "Die ausgewählten Labels kommen als ein Streifen in einem Durchgang heraus – das spart Band.": "The selected labels come out as one strip in a single pass – that saves tape.", "QR-Code (optional)": "QR code (optional)", "z. B. Zielport, Patchfeld oder Webadresse – leer = kein QR-Code": "e.g. target port, patch panel or web address – empty = no QR code", "Aus der Liste entfernen": "Remove from list", "Eigene Schrift hinzufügen (TTF oder OTF)": "Add your own font (TTF or OTF)", " · eigene Schrift": " · your font", "Arimo (wie Arial)": "Arimo (like Arial)", "Bebas Neue (nur Großbuchstaben)": "Bebas Neue (capitals only)", "Comic Neue (wie Comic Sans)": "Comic Neue (like Comic Sans)", "Caveat (Handschrift)": "Caveat (handwriting)", "Courier Prime (Schreibmaschine)": "Courier Prime (typewriter)", "DejaVu Sans schmal": "DejaVu Sans condensed", "Rahmen": "Frame", "Ohne Rahmen": "No frame", "Dünne Linie": "Thin line", "Dicke Linie": "Thick line", "Doppelte Linie": "Double line", "Abgerundete Ecken": "Rounded corners", "Gestrichelt": "Dashed", "Gepunktet": "Dotted", "Nur Eckwinkel": "Corner marks only", "Druckoptionen": "Print options", "Gilt für „Eigenes Label“ und „Kabellabel“. Vorbelegt mit den Einstellungen.": "Applies to “Custom label” and “Cable label”. Prefilled from the settings.", "Verlauf": "History", "Eigene Labels bleiben hier, bis du sie löschst.": "Custom labels stay here until you delete them.", "Übernehmen": "Use", "Aus dem Verlauf löschen?": "Delete from history?", "Rahmen ums Label. Hier der Standard; beim einzelnen Druck lässt er sich unter den Optionen ändern.": "Frame around the label. This is the default; it can be changed for a single print in the options.", "Druckerfunktionen": "Printer features", "Hohe Auflösung (360 dpi entlang des Bands, langsamer)": "High resolution (360 dpi along the tape, slower)", "Spiegelschrift (z. B. für Band hinter Glas)": "Mirror printing (e.g. for tape behind glass)", "Was ein Drucker nicht kann, ist ausgegraut und wird bei ihm nicht verwendet.": "What a printer can't do is greyed out and not used with it.", "Kann dieser Drucker nicht": "This printer can't do this", "Kann keiner deiner Drucker": "None of your printers can do this", "Der Drucker druckt entlang des Bands doppelt so fein (360 statt 180 dpi). Schrift und QR-Code werden schärfer, der Druck dauert etwas länger.": "The printer prints twice as finely along the tape (360 instead of 180 dpi). Text and QR code get sharper, printing takes a little longer.", "Druckt alles spiegelverkehrt – für durchsichtiges Band, das von innen auf Glas geklebt wird.": "Prints everything mirrored – for clear tape stuck on the inside of glass.", "Schnittstellen": "Interfaces", "Druckaufträge über MQTT annehmen": "Accept print jobs via MQTT", "MQTT-Thema": "MQTT topic", "Nutzt den MQTT-Broker von Home Assistant. Andere Programme (z. B. Node-RED, ioBroker, openHAB oder ein Skript) schicken an:": "Uses Home Assistant's MQTT broker. Other programs (e.g. Node-RED, ioBroker, openHAB or a script) send to:", "Rückmeldung zu jedem Auftrag kommt auf": "Feedback for every job comes on", "(queued, printed, error). Mit \"ref\" im Auftrag lässt sich die Rückmeldung zuordnen, mit \"options\" lassen sich Druckoptionen setzen (z. B. {\"frame\": \"round\"}).": "(queued, printed, error). Add \"ref\" to a job to match the feedback, and \"options\" to set print options (e.g. {\"frame\": \"round\"}).", "Andere Programme können über MQTT Labels drucken lassen. Braucht die MQTT-Integration in Home Assistant.": "Other programs can print labels via MQTT. Needs the MQTT integration in Home Assistant.", "Anfang aller MQTT-Themen von P-Toucher, Standard „ptoucher“.": "Prefix of all P-Toucher MQTT topics, default “ptoucher”.", "Zeile 4": "Line 4", "Zeile 5": "Line 5", "Ab vier Zeilen wird die Schrift auf 12-mm-Band sehr klein.": "From four lines on, the text gets very small on 12 mm tape.", "Freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Free text, optionally with a QR code (e.g. a web address or a Wi-Fi code).", "Passt nicht aufs eingelegte Band": "Doesn't fit on the loaded tape", "Passt nicht mehr aufs eingelegte Band": "No more room on the loaded tape", "Zeile 6": "Line 6", "Zeile 7": "Line 7", "Zeile 8": "Line 8", "Zeile 9": "Line 9", "Wie viele Zeilen passen, hängt von der Bandbreite ab (jede Zeile braucht etwa 2 mm): 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Durchgestrichene Bandbreiten kann dieser Drucker nicht. Was nicht aufs eingelegte Band passt, ist ausgegraut. Ab vier Zeilen auf 12-mm-Band wird die Schrift sehr klein.": "How many lines fit depends on the tape width (each line needs about 2 mm): 3.5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Crossed-out widths are not supported by this printer. Whatever doesn't fit on the loaded tape is greyed out. From four lines on, the text gets very small on 12 mm tape.", "Band noch nicht erkannt („Status prüfen“) – bis dahin gilt 12 mm: bis 5 Zeilen.": "Tape not detected yet (“Check status”) – until then 12 mm applies: up to 5 lines.", "Empfohlene Zeilen:": "Recommended lines:", "Empfehlung je Bandbreite. Mehr Zeilen gehen auch, die Schrift wird dann aber sehr klein und schwer lesbar. Ausgegraute Bandbreiten kann dieser Drucker nicht, das eingelegte Band ist hervorgehoben.": "Recommendation per tape width. More lines work too, but the text then gets very small and hard to read. Greyed-out widths are not supported by this printer; the loaded tape is highlighted.", "Mehr Zeilen als für dieses Band empfohlen – die Schrift wird sehr klein.": "More lines than recommended for this tape – the text will be very small.", "Empfohlene Zeilen je Bandbreite: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (nur größere Geräte). Bis zu 12 Zeilen gehen immer, auf schmalem Band wird die Schrift dann aber sehr klein und schwer lesbar.": "Recommended lines per tape width: 3.5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (larger devices only). Up to 12 lines always work, but on narrow tape the text then gets very small and hard to read.", "Weitere Zeilen (freier Text)": "More lines (free text)", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen.": "Ticked lines with text go below the other lines.", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen – bei mehreren Geräten auf jedes Label.": "Ticked lines with text go below the other lines – with several devices, on every label.", "Zeile 10": "Line 10", "Zeile 11": "Line 11", "Zeile 12": "Line 12", "– „Alle Optionen“ zeigt und ändert sie.": "– “All options” shows and changes them.", "Auf Standard zurücksetzen": "Reset to defaults", "Vorbelegt mit den Optionen vom letzten Druck. Gilt nur für diesen Druck.": "Prefilled with the options from the last print. Applies to this print only.", "Eigener Text …": "Custom text …", "1 Entität": "1 entity", "Invertiert (weiße Schrift auf schwarzem Grund)": "Inverted (white text on black)", "Alle Einstellungen auf Werkszustand zurücksetzen": "Reset all settings to factory defaults", "Drucker und Standarddrucker bleiben erhalten, ebenso Verlauf und Warteschlange.": "Printers and the default printer are kept, as are history and queue.", "Wirklich alle Einstellungen auf Werkszustand zurücksetzen? Drucker, Verlauf und Warteschlange bleiben erhalten.": "Really reset all settings to factory defaults? Printers, history and queue are kept.", "Einstellungen auf Werkszustand zurückgesetzt.": "Settings reset to factory defaults.", "Bild und Anordnung": "Image and layout", "Bild": "Image", "Kein Bild": "No image", "Bild hochladen …": "Upload image …", "Icon wählen …": "Choose icon …", "Lage des Bildes": "Image position", "Lage des QR-Codes": "QR code position", "Automatisch": "Automatic", "Links (davor)": "Left (before)", "Rechts (dahinter)": "Right (after)", "Oben (darüber)": "Top (above)", "Unten (darunter)": "Bottom (below)", "Bibliothek (hochgeladene Bilder und gewählte Icons):": "Library (uploaded images and chosen icons):", "Bild aus der Bibliothek löschen?": "Delete image from the library?", "Automatisch ausschalten": "Automatic power off", "Nie": "Never", "10 Minuten": "10 minutes", "20 Minuten": "20 minutes", "30 Minuten": "30 minutes", "40 Minuten": "40 minutes", "50 Minuten": "50 minutes", "1 Stunde": "1 hour", "Am Netzteil oder USB": "On AC adapter or USB", "Mit Akku": "On battery", "Vom Drucker lesen": "Read from printer", "Am Drucker speichern": "Save on printer", "Der Drucker muss eingeschaltet sein. Gespeichert wird die Zeit im Drucker selbst. Brother beschreibt diese Einstellung nicht offiziell; getestet ist sie nur mit dem PT-P710BT.": "The printer must be switched on. The time is stored in the printer itself. Brother does not document this setting officially; it has only been tested with the PT-P710BT.", "Geht nur bei Druckern am Home-Assistant-Server.": "Only possible for printers on the Home Assistant server.", "Für dieses Modell noch nicht möglich.": "Not yet possible for this model.", "Wird gelesen …": "Reading …", "Wird gespeichert …": "Saving …", "Gespeichert und geprüft.": "Saved and checked.", "Der Drucker meldet andere Werte zurück.": "The printer reports different values back.", "Läuft über die USB-Verbindung dieses Browsers; der Drucker muss hier eingesteckt sein.": "Runs over this browser's USB connection; the printer must be plugged in here.", "Drucker am Browser nicht ausgewählt oder nicht eingesteckt": "Printer on the browser not selected or not plugged in", "Drucker antwortet nicht": "Printer does not respond", "Ungültige Abschaltzeit": "Invalid power-off time", "Standard aus den Einstellungen übernehmen": "Use defaults from the settings", "Drucker am Browser nicht eingesteckt oder nicht freigegeben": "Printer on the browser not plugged in or not allowed", "Bitte oben einen anderen Drucker wählen.": "Please choose another printer above.", "Unter „Alle Optionen“ einen anderen Drucker wählen.": "Choose another printer under “All options”.", "Bitte den Drucker einschalten oder einstecken.": "Please switch on or plug in the printer.", "nicht erreichbar": "not reachable", "Drucken …": "Print …", "Ziel: Gerät und Port": "Destination: device and port", "Gerät suchen": "Find a device", "Name, Bereich oder Integration – z. B. Fritz, UniFi, Switch Flur": "Name, area or integration – e.g. Fritz, UniFi, hallway switch", "Gewählt:": "Selected:", "Entfernen": "Remove", "Port": "Port", "– kein Port –": "– no port –", "Eigene Angabe …": "Own entry …", "z. B. 5 oder LAN 2": "e.g. 5 or LAN 2", "Sonstige": "Other", "Optional: So steht auf dem Kabellabel auch, wohin das Kabel führt – etwa „Switch Flur · Port 5“ beim Netzwerkkabel oder „Steckdose Küche“ beim Stromkabel. Das Ziel wird hinter den Text gesetzt.": "Optional: this puts on the cable label where the cable goes – e.g. “Hallway switch · Port 5” for a network cable or “Kitchen socket” for a power cable. The destination is added after the text.", "Weitere Zeilen (5 bis 12)": "More lines (5 to 12)", "Anderes Gerät": "Other device", "Ziel: Gerät, Port und QR-Code": "Destination: device, port and QR code", "Kein QR-Code": "No QR code", "Link zur Geräteseite des Ziels": "Link to the destination's device page", "Eigener Inhalt …": "Own content …", "z. B. Zielport, Patchfeld oder Webadresse": "e.g. target port, patch panel or web address", "Der QR-Code öffnet die Seite des Geräts in Home Assistant – wie bei den Gerätelabels.": "The QR code opens the device's page in Home Assistant – like on device labels.", "Link zum Ziel in Home Assistant": "Link to the destination in Home Assistant", "Der QR-Code öffnet in Home Assistant den gewählten Port.": "The QR code opens the selected port in Home Assistant.", "Bitte Text, QR-Inhalt oder ein Bild eingeben.": "Please enter text, QR content or an image.", "Erst das Ziel wählen – Gerät und Port landen dann von selbst im Text. Den Text kannst du danach noch ändern.": "Choose the destination first – device and port then go into the text by themselves. You can still change the text afterwards.", "Text auf dem Label": "Text on the label", "z. B. Server oder USW Flur · Port 5": "e.g. Server or USW Hallway · Port 5", "Selbst geändert – ein neues Ziel überschreibt den Text nicht mehr.": "Changed by hand – a new destination no longer overwrites the text.", "Wird aus Ziel und Port vorbelegt.": "Prefilled from destination and port.", "Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt. Aus dem Durchmesser ergibt sich die Länge.": "Flag: text at both ends, the middle goes around the cable and the ends are stuck together. Wrap: text repeated, the label is wrapped around the cable. The length follows from the diameter.", "Bitte Text, QR-Code oder ein Bild fürs Kabellabel angeben.": "Please enter text, a QR code or an image for the cable label.", "Ohne Text – aufs Label kommen nur QR-Code und Bild.": "No text – only QR code and image go on the label.", "Geräte": "Devices", "📷 Geräte-QR-Code scannen": "📷 Scan device QR code", "Geräte-QR-Code scannen": "Scan device QR code", "Liest den QR-Code auf dem Gerät, zum Beispiel ein Gerätelabel von P-Toucher.": "Reads the QR code on the device, for example a P-Toucher device label.", "Halte die Kamera auf den QR-Code am Gerät.": "Point the camera at the QR code on the device.", "Das ist kein QR-Code.": "That is not a QR code.", "Dieser Browser kann keine QR-Codes lesen. Nimm die Home-Assistant-App auf dem Handy oder Chrome.": "This browser cannot read QR codes. Use the Home Assistant app on your phone or Chrome.", "Keine Kamera verfügbar.": "No camera available.", "Die Kamera ließ sich nicht öffnen. Bitte den Zugriff auf die Kamera erlauben.": "The camera could not be opened. Please allow camera access.", "Kein QR-Code gelesen.": "No QR code read.", "Kein passendes Gerät gefunden. Der gelesene Inhalt steht jetzt im Suchfeld.": "No matching device found. The scanned content is now in the search field.", "z. B. Server oder USW Flur – neue Zeile mit der Eingabetaste": "e.g. Server or USW hallway – press Enter for a new line", "Leer lassen, dann kommt kein QR-Code aufs Label.": "Leave empty for no QR code on the label.", "Text löschen": "Clear text", "Alles zurücksetzen": "Reset everything", "Alles zurückgesetzt.": "Everything reset.", "Kabellabel ganz zurücksetzen? Ziel, Text, QR-Code, Form sowie Bild und Anordnung werden geleert bzw. auf die Einstellungen zurückgesetzt.": "Reset the whole cable label? Destination, text, QR code, shape and image and layout are cleared or set back to the settings.", "Eigenes Label ganz zurücksetzen? Alle Zeilen, QR-Code sowie Bild und Anordnung werden geleert bzw. auf die Einstellungen zurückgesetzt.": "Reset the whole custom label? All lines, QR code and image and layout are cleared or set back to the settings.", "✂ Vorschub und Schnitt": "✂ Feed and cut", "Schneidet das hängende Label ab, etwa nach Kettendruck.": "Cuts off the hanging label, e.g. after chain printing.", "Vorschau …": "Preview …", "Gerätelabels": "Device labels", "Eigene Labels und Kabellabel": "Custom and cable labels", "Noch keine eigenen Labels oder Kabellabel gedruckt.": "No custom or cable labels printed yet.", "Dieses Label aus der Liste löschen?": "Delete this label from the list?", "Noch nichts gedruckt.": "Nothing printed yet.", "nur QR-Code": "QR code only", "Vorschaubilder in den Listen anzeigen": "Show previews in the lists", "Zeigt unter „Gedruckt“ und im Verlauf eigener Labels zu jedem Label ein kleines Vorschaubild. Jedes Bild berechnet Home Assistant einmal – bei schwacher Hardware lieber ausschalten.": "Shows a small preview for each label under “Printed” and in the custom label history. Home Assistant renders each image once – better switch it off on weak hardware.", "Vorschau laden": "Load previews", "Expertenmodus": "Expert mode", "Alle Einstellungen sind sichtbar.": "All settings are visible.", "Schnitt, Ränder, Druckerfunktionen, Abschaltzeit, Aufräumen, Schnittstellen und Werkszustand sind ausgeblendet. Sie gelten trotzdem weiter.": "Cutting, margins, printer functions, auto power-off, clean-up, interfaces and factory reset are hidden. They still apply.", "Achtung: Im Expertenmodus kannst du wirklich alles einstellen – Schnitt, Ränder, Druckerfunktionen, Abschaltzeit und mehr. Falsche Werte können Band verschwenden oder Labels unbrauchbar machen. Expertenmodus einschalten?": "Warning: in expert mode you can really change everything – cutting, margins, printer functions, auto power-off and more. Wrong values can waste tape or ruin labels. Turn on expert mode?", "Ab Werk aus. Dann zeigt P-Toucher nur das Nötigste: Labels auswählen, Vorschau, Drucken. Im Expertenmodus siehst du alle Feineinstellungen.": "Off by default. P-Toucher then shows only the essentials: pick labels, preview, print. Expert mode shows all fine settings.", "Für jedes Gerät in Home Assistant ein Label drucken – auch für ältere, die nicht mehr unter den neuen stehen.": "Print a label for any device in Home Assistant – including older ones that are no longer listed as new.", "Achtung: Jetzt lässt sich wirklich alles einstellen. Falsche Werte können Band verschwenden oder Labels unbrauchbar machen.": "Warning: now you can really change everything. Wrong values can waste tape or ruin labels.", "Erkannte Geräte": "Detected devices", "Liste leeren": "Clear list", "Alle erkannten Geräte ausblenden – sie lassen sich unter „Labels“ → „Ausgeblendet“ wieder einblenden": "Hide all detected devices – you can show them again under “Labels” → “Hidden”", "Beidseitig (an beiden Enden)": "Both sides (at both ends)", "Höchstlänge des Labels. Ist der Inhalt länger, werden nur Text und Bilder (auch Icons) verkleinert – zuerst der Text, dann das Bild, beides im Seitenverhältnis. Der QR-Code wird nie verkleinert oder gestaucht. Leer = keine Begrenzung.": "Maximum label length. If the content is longer, only text and images (icons too) are shrunk – text first, then the image, both keeping their aspect ratio. The QR code is never shrunk or squeezed. Empty = no limit.", "Beim Kabellabel ergibt sich die Länge aus dem Kabeldurchmesser.": "For cable labels, the length follows from the cable diameter.", "Interne Adresse (Standard)": "Internal address (default)", "Standard": "default", "Nach einem Neustart angehalten – mit „Erneut“ drucken.": "Held after a restart – print with “Retry”.", "Gedruckte Einträge unter „Gedruckt“ – Gerätelabels, eigene Labels und Kabellabel – werden nach dieser Zeit aus der Liste gelöscht. Der Verlauf beim eigenen Label bleibt. 0 = nie.": "Entries under “Printed” – device labels, custom labels and cable labels – are removed from the list after this time. The custom label history stays. 0 = never.", "Oben und unten teilen sich die Bandhöhe mit dem Text – auf schmalem Band wird alles klein.": "Top and bottom share the tape height with the text – on narrow tape everything gets small.", "Oben und unten teilen sich die Bandhöhe mit dem Text. Neben dem QR-Code bleibt immer ein freier Rand, damit er lesbar bleibt.": "Top and bottom share the tape height with the text. A free margin always stays next to the QR code so it remains readable.", "Bild sowie Lage von Bild und QR-Code gelten für eigenes Label und Kabellabel gemeinsam. Bei der Fahne wird das zweite Ende gespiegelt angeordnet.": "The image and the position of image and QR code apply to the custom label and the cable label together. With a flag, the second end is arranged mirrored.", "Ausgewählte Aufträge gelöscht.": "Selected jobs deleted.", "Seitenleiste öffnen": "Open sidebar"}, "fr": {"Neue Geräte": "Nouveaux appareils", "Gedruckt": "Imprimés", "Suche": "Recherche", "Ausgeblendet": "Masqués", "Eigenes Label": "Étiquette libre", "Warteschlange": "File d'attente", "Einstellungen": "Paramètres", "Name": "Nom", "Bereich": "Pièce", "Hersteller / Modell": "Fabricant / modèle", "Apps und Integration": "Applications et intégration", "Integration": "Intégration", "Hinzugefügt": "Ajouté", "Label drucken": "Imprimer l'étiquette", "Erneut drucken": "Réimprimer", "Gerät": "Appareil", "Ausblenden": "Masquer", "Einblenden": "Afficher", "Jetzt drucken": "Imprimer maintenant", "Abbrechen": "Annuler", "Aufs Label:": "Sur l'étiquette :", "Entitäts-ID": "ID d'entité", "QR-Code": "Code QR", "Eine Namensänderung hier benennt das Gerät in Home Assistant um.": "Modifier le nom ici renomme l'appareil dans Home Assistant.", "Abweichender Text nur fürs Label (leer = wie oben):": "Texte différent uniquement pour l'étiquette (vide = comme ci-dessus) :", "– kein Bereich –": "– aucune pièce –", "nur Standardname – gegebenenfalls umbenennen": "nom par défaut – renommer si besoin", "Keine neuen Geräte.": "Aucun nouvel appareil.", "Noch keine gedruckten Geräte.": "Aucun appareil imprimé pour l'instant.", "Keine ausgeblendeten Geräte.": "Aucun appareil masqué.", "Keine Treffer.": "Aucun résultat.", "Suchbegriff eingeben.": "Saisir un terme de recherche.", "Suchen": "Rechercher", "10 weitere anzeigen": "Afficher 10 de plus", "Status prüfen": "Vérifier l'état", "Die Warteschlange ist leer.": "La file d'attente est vide.", "Warteschlange leeren": "Vider la file d'attente", "Nr.": "N°", "Inhalt": "Contenu", "Status": "État", "Zeit": "Heure", "Erneut": "Réessayer", "Löschen": "Supprimer", "wartet": "en attente", "druckt": "impression", "fertig": "terminé", "Fehler": "erreur", "Schriftart": "Police", "Ausrichtung": "Orientation", "Standardmäßig aufs Label": "Sur l'étiquette par défaut", "Schneiden und Band": "Coupe et ruban", "Allgemein": "Général", "Automatisch abschneiden": "Couper automatiquement", "Halbschnitt (Trägerband bleibt ganz)": "Demi-coupe (support intact)", "Kettendruck (Band sparen, letztes Label nicht abschneiden)": "Impression en chaîne (économise le ruban, dernière étiquette non coupée)", "Rand vorn und hinten (mm)": "Marge avant et arrière (mm)", "Kopien pro Druck": "Copies par impression", "Zusätzlicher Rand hinten zum Zentrieren (mm)": "Marge arrière supplémentaire pour centrer (mm)", "Der Drucker lässt vorne immer etwas Band frei (Abstand Druckkopf–Messer). Den gleichen Wert hier eintragen, dann sitzt der Inhalt mittig.": "L'imprimante laisse toujours un peu de ruban vierge à l'avant (tête – lame). Indiquez la même valeur ici pour centrer le contenu.", "Bei neuen Geräten nachfragen": "Demander pour les nouveaux appareils", "In der Seitenleiste anzeigen": "Afficher dans la barre latérale", "So sieht das Label aus (12-mm-Band, Beispiel):": "Aperçu de l'étiquette (ruban 12 mm, exemple) :", "Horizontal (Text entlang des Bands)": "Horizontal (texte le long du ruban)", "Vertikal (Text quer zum Band)": "Vertical (texte en travers du ruban)", "Bis zu drei Zeilen freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Jusqu'à trois lignes de texte libre, avec code QR en option (p. ex. une adresse web ou un code Wi-Fi).", "Zeile 1": "Ligne 1", "Zeile 2": "Ligne 2", "Zeile 3": "Ligne 3", "QR-Code dazu": "Ajouter un code QR", "QR-Inhalt": "Contenu du QR", "Vorschau": "Aperçu", "Drucken": "Imprimer", "Zuletzt gedruckt": "Imprimés récemment", "Auswahl aufheben": "Annuler la sélection", "Alle auswählen": "Tout sélectionner", "Lade Einstellungen ...": "Chargement des paramètres ...", "Gespeichert.": "Enregistré.", "Prüfe Drucker ...": "Vérification de l'imprimante ...", "Drucker": "Imprimante", "Name oder Bereich, z. B. Küche": "Nom ou pièce, p. ex. cuisine", "Bitte Text oder QR-Inhalt eingeben.": "Veuillez saisir un texte ou un contenu QR.", "Mindestens ein Feld muss aktiv bleiben.": "Au moins un champ doit rester actif.", "Bitte mindestens ein Feld auswählen.": "Veuillez choisir au moins un champ.", "Erneut in die Warteschlange gestellt.": "Remis en file d'attente.", "Ausgeblendet. Zu finden unter „Ausgeblendet“.": "Masqué. Visible sous « Masqués ».", "Wieder eingeblendet.": "Affiché à nouveau.", "Alle offenen Aufträge aus der Warteschlange löschen?": "Supprimer toutes les tâches en attente ?", "Sprache": "Langue", "Automatisch (Home Assistant)": "Automatique (Home Assistant)", "Name hier ändern = Umbenennung in Home Assistant; nur fürs Label ändern geht im Druckdialog oder unter „Eigenes Label“.": "Modifier le nom ici le renomme dans Home Assistant ; pour l'étiquette seulement, passez par la fenêtre d'impression ou « Étiquette libre ».", "⟳ Status prüfen": "⟳ Vérifier l'état", "Adresse im QR-Code": "Adresse dans le code QR", "Eigene Adresse": "Adresse personnalisée", "Vorgefüllt mit der externen Adresse von Home Assistant.": "Préremplie avec l'adresse externe de Home Assistant.", "Erneut versuchen": "Réessayer", "Kabellabel": "Étiquette de câble", "Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt.": "Drapeau : texte aux deux extrémités, le milieu entoure le câble et les extrémités sont collées. Enroulé : texte répété, l'étiquette s'enroule autour du câble.", "Text": "Texte", "Kabeldurchmesser (mm)": "Diamètre du câble (mm)", "Art": "Type", "Fahne": "Drapeau", "Umwickeln": "Enroulé", "Bitte Text fürs Kabellabel eingeben.": "Veuillez saisir un texte pour l'étiquette de câble.", "Maximale Labellänge (mm)": "Longueur maximale de l'étiquette (mm)", "leer = ohne Begrenzung": "vide = sans limite", "Leer lassen = Labels wie bisher. Mit Zahl wird der Inhalt verkleinert, bis das Label samt Rändern höchstens so lang ist.": "Laisser vide = étiquettes comme avant. Avec un nombre, le contenu est réduit jusqu'à ce que l'étiquette, marges comprises, ne dépasse pas cette longueur.", "Senkrecht (Buchstaben untereinander)": "Empilé (lettres les unes sous les autres)", "Alle Optionen ▾": "Toutes les options ▾", "Optionen ausblenden ▴": "Masquer les options ▴", "Aufs Label": "Sur l'étiquette", "Schrift und Ausrichtung": "Police et orientation", "Mit diesen Optionen drucken": "Imprimer avec ces options", "Vorbelegt mit den Einstellungen. Gilt nur für diesen Druck.": "Prérempli avec les paramètres. Valable pour cette impression uniquement.", "Speichern": "Enregistrer", "Ungespeicherte Änderungen": "Modifications non enregistrées", "Änderungen wurden übernommen.": "Les modifications ont été appliquées.", "Ungespeicherte Änderungen verwerfen?": "Abandonner les modifications non enregistrées ?", "Standard wie früher (keine eigene Schrift gewählt)": "Par défaut comme avant (aucune police choisie)", "Änderungen sind noch nicht gespeichert – bitte „Speichern“ drücken.": "Les modifications ne sont pas encore enregistrées – appuyez sur « Enregistrer ».", "Gedruckt am": "Imprimé le", "Textfeld leer = wird so gedruckt, wie es grau darin steht.": "Champ vide = imprimé tel qu'affiché en gris.", "Neue Geräte sofort automatisch drucken": "Imprimer automatiquement les nouveaux appareils", "Achtung: Dann wird für jedes neue Gerät sofort und ohne Nachfrage ein Label gedruckt. Nur einschalten, wenn dir das klar ist – sonst kostet es viel Band.": "Attention : une étiquette est alors imprimée immédiatement et sans demande pour chaque nouvel appareil. N'activez cette option qu'en connaissance de cause – sinon elle consomme beaucoup de ruban.", "Drucker an diesem Browser (USB)": "Imprimante sur ce navigateur (USB)", "Über diesen Browser per USB drucken": "Imprimer en USB depuis ce navigateur", "Drucker auswählen …": "Choisir l'imprimante …", "Noch kein Drucker freigegeben.": "Aucune imprimante autorisée pour l'instant.", "Gilt nur für diesen Browser. Gedruckt wird nur, solange die P-Toucher-Seite offen ist. Automationen und das automatische Drucken neuer Geräte nutzen weiter den Drucker in Home Assistant.": "Valable pour ce navigateur uniquement. L'impression ne fonctionne que tant que la page P-Toucher est ouverte. Les automatisations et l'impression automatique des nouveaux appareils utilisent toujours l'imprimante de Home Assistant.", "Beim P-Touch muss „Editor Lite“ aus sein. Unter Windows kann der Brother-Druckertreiber den Drucker belegen.": "« Editor Lite » doit être désactivé sur la P-Touch. Sous Windows, le pilote d'imprimante Brother peut occuper l'imprimante.", "Dieser Browser kann nicht per USB drucken (nur Chrome oder Edge, über HTTPS).": "Ce navigateur ne peut pas imprimer en USB (Chrome ou Edge uniquement, en HTTPS).", "Kein Drucker ausgewählt.": "Aucune imprimante choisie.", "Drucker in Home Assistant": "Imprimante dans Home Assistant", "Geräteseite öffnen": "Ouvrir la page de l'appareil", "Dort stehen die Knöpfe, Schalter und Sensoren des Druckers, z. B. Status, Bandbreite und Warteschlange.": "On y trouve les boutons, interrupteurs et capteurs de l'imprimante, p. ex. état, largeur du ruban et file d'attente.", "Bei der Einrichtung wurde „USB am Webbrowser“ gewählt: P-Toucher druckt immer über einen Browser, in dem diese Seite offen ist – auch Aufträge aus Automationen.": "« USB sur le navigateur web » a été choisi lors de la configuration : P-Toucher imprime toujours via un navigateur où cette page est ouverte – y compris les tâches des automatisations.", "Für den Drucker am Browser ist noch kein Drucker freigegeben – Einstellungen → „Drucker auswählen …“, oder beim ersten Druck auswählen.": "Aucune imprimante n'est encore autorisée pour l'imprimante du navigateur – Paramètres → « Choisir l'imprimante … », ou choisissez-la à la première impression.", "Drucken über den Browser geht nur über HTTPS – diese Seite ist gerade über http:// geöffnet.": "L'impression via le navigateur ne fonctionne qu'en HTTPS – cette page est ouverte en http://.", "Geräte suchen": "Rechercher des appareils", "Schmal (Standard)": "Étroite (par défaut)", "DejaVu Sans (breit)": "DejaVu Sans (large)", "Das Gerät aus der Benachrichtigung wurde nicht gefunden.": "L'appareil de la notification est introuvable.", "Mit ▲ ▼ die Reihenfolge der Zeilen festlegen. Der QR-Code steht immer am Ende.": "Utilisez ▲ ▼ pour définir l'ordre des lignes. Le code QR est toujours à la fin.", "Nach oben": "Monter", "Nach unten": "Descendre", "Standarddrucker": "Imprimante par défaut", "„Jetzt drucken“, Benachrichtigungen, automatisches Drucken und Automationen ohne Angabe nutzen den Standarddrucker. Im Druckdialog unter „Alle Optionen“ lässt sich ein anderer wählen.": "« Imprimer maintenant », les notifications, l'impression automatique et les automatisations sans imprimante indiquée utilisent l'imprimante par défaut. Une autre peut être choisie dans la fenêtre d'impression sous « Toutes les options ».", "Drucker am Browser nicht eingesteckt.": "Imprimante du navigateur non branchée.", "Drucker neu auswählen …": "Choisir une autre imprimante …", "Entweder ganzer Schnitt oder Halbschnitt – nur eins von beiden. Kettendruck geht mit beidem.": "Soit coupe complète, soit demi-coupe – une seule des deux. L'impression en chaîne fonctionne avec les deux.", "Nachfrage aufs Handy mit Knopf „Drucken“ an:": "Demander sur le téléphone, avec un bouton « Imprimer », sur :", "Kein Handy mit der Home-Assistant-App gefunden.": "Aucun téléphone avec l'application Home Assistant trouvé.", "Ohne Auswahl kommt die Nachfrage nur in Home Assistant unter Benachrichtigungen, dort ohne Knopf, mit Link zum Druckdialog.": "Sans sélection, la question n'apparaît que dans les notifications de Home Assistant, sans bouton mais avec un lien vers la fenêtre d'impression.", "Entweder nachfragen oder sofort drucken – nur eins von beiden.": "Soit demander, soit imprimer tout de suite – une seule des deux.", "Label-Inhalt": "Contenu de l'étiquette", "Aussehen": "Apparence", "Schnitt": "Coupe", "Band und Ränder": "Ruban et marges", "Gerät, Entität, Bereich, Hersteller oder Modell – z. B. Küche": "Appareil, entité, pièce, fabricant ou modèle – p. ex. cuisine", "Gerätename": "Nom de l'appareil", "Entitäten": "Entités", "Aufräumen": "Nettoyage", "Was wann von selbst aus den Listen verschwindet. 0 = nie.": "Ce qui disparaît tout seul des listes, et quand. 0 = jamais.", "Neue Geräte wandern nach … Stunden nach „Ausgeblendet“": "Les nouveaux appareils passent dans « Masqués » après … heures", "Ausgeblendete werden nach … Tagen gelöscht": "Les masqués sont supprimés après … jours", "Gedruckte werden nach … Tagen gelöscht": "Les imprimés sont supprimés après … jours", "Offene Druckaufträge werden nach … Tagen gelöscht": "Les tâches en attente sont supprimées après … jours", "Gelöscht wird nur aus den P-Toucher-Listen, die Geräte in Home Assistant bleiben.": "Seules les listes P-Toucher sont nettoyées, les appareils restent dans Home Assistant.", "Bei jedem neuen Gerät in Home Assistant fragt P-Toucher, ob ein Label gedruckt werden soll – auf den ausgewählten Handys mit Knopf „Drucken“, sonst in den Benachrichtigungen.": "Pour chaque nouvel appareil dans Home Assistant, P-Toucher demande s'il faut imprimer une étiquette – sur les téléphones choisis avec un bouton « Imprimer », sinon dans les notifications.", "Jedes neue Gerät druckt sofort ohne Nachfrage ein Label auf dem Standarddrucker.": "Chaque nouvel appareil imprime aussitôt une étiquette sur l'imprimante par défaut, sans demander.", "Nach jedem Label schneidet der Drucker das Band komplett ab.": "L'imprimante coupe complètement le ruban après chaque étiquette.", "Nur das Label wird durchgeschnitten, das Trägerband bleibt ganz – die Labels hängen als Streifen zusammen und lassen sich leicht abziehen.": "Seule l'étiquette est coupée, le support reste entier – les étiquettes restent en bande et se décollent facilement.", "Nach dem letzten Label kein Vorschub und kein Schnitt. Spart Band beim nächsten Druck, das letzte Label kommt aber erst mit dem nächsten Druck heraus.": "Pas d'avance ni de coupe après la dernière étiquette. Économise du ruban, mais la dernière étiquette ne sort qu'à l'impression suivante.", "Leerer Rand vor und hinter dem Inhalt des Labels.": "Marge vide avant et après le contenu de l'étiquette.", "Extra Rand am Ende, damit der Inhalt mittig sitzt – der Drucker lässt vorne immer etwas Band frei.": "Marge supplémentaire à la fin pour centrer le contenu – l'imprimante laisse toujours un peu de ruban vierge à l'avant.", "Wie oft jedes Label gedruckt wird.": "Nombre d'exemplaires de chaque étiquette.", "Welche Adresse im QR-Code steht. Er öffnet die Geräteseite in Home Assistant.": "Adresse placée dans le code QR. Il ouvre la page de l'appareil dans Home Assistant.", "Richtung des Textes auf dem Band.": "Sens du texte sur le ruban.", "Auf diesem Drucker landen „Jetzt drucken“, Benachrichtigungen und Automationen ohne Druckerangabe.": "« Imprimer maintenant », les notifications et les automatisations sans imprimante indiquée vont sur cette imprimante.", "Sprache der P-Toucher-Seite, der Benachrichtigungen und der Einrichtung.": "Langue de la page P-Toucher, des notifications et de la configuration.", "Zeigt P-Toucher in der Seitenleiste von Home Assistant.": "Affiche P-Toucher dans la barre latérale de Home Assistant.", "Neue Geräte, um die sich niemand kümmert, wandern nach dieser Zeit nach „Ausgeblendet“. 0 = nie.": "Les nouveaux appareils non traités passent dans « Masqués » après ce délai. 0 = jamais.", "Ausgeblendete Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.": "Les entrées masquées sont supprimées de la liste après ce délai. 0 = jamais.", "Druckaufträge, die nie gedruckt wurden, verschwinden nach dieser Zeit aus der Warteschlange. 0 = nie.": "Les tâches jamais imprimées disparaissent de la file après ce délai. 0 = jamais.", "Druckt über einen P-Touch, der per USB an diesem Rechner hängt. Nur in Chrome oder Edge über HTTPS.": "Imprime via une P-Touch branchée en USB sur cet ordinateur. Chrome ou Edge en HTTPS uniquement.", "Drucker am Webbrowser – noch nicht geprüft": "Imprimante sur le navigateur – pas encore vérifiée", "Wie in den Einstellungen": "Comme dans les paramètres", "Die ausgewählten Labels kommen als ein Streifen in einem Durchgang heraus – das spart Band.": "Les étiquettes sélectionnées sortent en une seule bande, en un seul passage – cela économise du ruban.", "QR-Code (optional)": "Code QR (facultatif)", "z. B. Zielport, Patchfeld oder Webadresse – leer = kein QR-Code": "p. ex. port cible, panneau de brassage ou adresse web – vide = pas de code QR", "Aus der Liste entfernen": "Retirer de la liste", "Eigene Schrift hinzufügen (TTF oder OTF)": "Ajouter votre police (TTF ou OTF)", " · eigene Schrift": " · votre police", "Arimo (wie Arial)": "Arimo (comme Arial)", "Bebas Neue (nur Großbuchstaben)": "Bebas Neue (majuscules uniquement)", "Comic Neue (wie Comic Sans)": "Comic Neue (comme Comic Sans)", "Caveat (Handschrift)": "Caveat (manuscrite)", "Courier Prime (Schreibmaschine)": "Courier Prime (machine à écrire)", "DejaVu Sans schmal": "DejaVu Sans étroite", "Rahmen": "Cadre", "Ohne Rahmen": "Sans cadre", "Dünne Linie": "Trait fin", "Dicke Linie": "Trait épais", "Doppelte Linie": "Double trait", "Abgerundete Ecken": "Coins arrondis", "Gestrichelt": "Tirets", "Gepunktet": "Pointillés", "Nur Eckwinkel": "Coins seulement", "Druckoptionen": "Options d'impression", "Gilt für „Eigenes Label“ und „Kabellabel“. Vorbelegt mit den Einstellungen.": "S'applique à « Étiquette libre » et « Étiquette de câble ». Prérempli avec les paramètres.", "Verlauf": "Historique", "Eigene Labels bleiben hier, bis du sie löschst.": "Les étiquettes libres restent ici jusqu'à ce que vous les supprimiez.", "Übernehmen": "Reprendre", "Aus dem Verlauf löschen?": "Supprimer de l'historique ?", "Rahmen ums Label. Hier der Standard; beim einzelnen Druck lässt er sich unter den Optionen ändern.": "Cadre autour de l'étiquette. Valeur par défaut ; modifiable pour une impression dans les options.", "Druckerfunktionen": "Fonctions de l'imprimante", "Hohe Auflösung (360 dpi entlang des Bands, langsamer)": "Haute résolution (360 dpi le long du ruban, plus lent)", "Spiegelschrift (z. B. für Band hinter Glas)": "Impression miroir (p. ex. ruban derrière une vitre)", "Was ein Drucker nicht kann, ist ausgegraut und wird bei ihm nicht verwendet.": "Ce qu'une imprimante ne sait pas faire est grisé et n'est pas utilisé avec elle.", "Kann dieser Drucker nicht": "Cette imprimante ne le peut pas", "Kann keiner deiner Drucker": "Aucune de vos imprimantes ne le peut", "Der Drucker druckt entlang des Bands doppelt so fein (360 statt 180 dpi). Schrift und QR-Code werden schärfer, der Druck dauert etwas länger.": "L'imprimante imprime deux fois plus finement le long du ruban (360 au lieu de 180 dpi). Texte et code QR sont plus nets, l'impression est un peu plus lente.", "Druckt alles spiegelverkehrt – für durchsichtiges Band, das von innen auf Glas geklebt wird.": "Imprime tout en miroir – pour un ruban transparent collé à l'intérieur d'une vitre.", "Schnittstellen": "Interfaces", "Druckaufträge über MQTT annehmen": "Accepter des impressions via MQTT", "MQTT-Thema": "Sujet MQTT", "Nutzt den MQTT-Broker von Home Assistant. Andere Programme (z. B. Node-RED, ioBroker, openHAB oder ein Skript) schicken an:": "Utilise le broker MQTT de Home Assistant. D'autres programmes (p. ex. Node-RED, ioBroker, openHAB ou un script) envoient à :", "Rückmeldung zu jedem Auftrag kommt auf": "Le retour de chaque tâche arrive sur", "(queued, printed, error). Mit \"ref\" im Auftrag lässt sich die Rückmeldung zuordnen, mit \"options\" lassen sich Druckoptionen setzen (z. B. {\"frame\": \"round\"}).": "(queued, printed, error). Avec \"ref\" dans la tâche, le retour peut être associé ; avec \"options\", on règle les options d'impression (p. ex. {\"frame\": \"round\"}).", "Andere Programme können über MQTT Labels drucken lassen. Braucht die MQTT-Integration in Home Assistant.": "D'autres programmes peuvent imprimer des étiquettes via MQTT. Nécessite l'intégration MQTT dans Home Assistant.", "Anfang aller MQTT-Themen von P-Toucher, Standard „ptoucher“.": "Préfixe de tous les sujets MQTT de P-Toucher, par défaut « ptoucher ».", "Zeile 4": "Ligne 4", "Zeile 5": "Ligne 5", "Ab vier Zeilen wird die Schrift auf 12-mm-Band sehr klein.": "À partir de quatre lignes, le texte devient très petit sur un ruban de 12 mm.", "Freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Texte libre, avec code QR en option (p. ex. une adresse web ou un code Wi-Fi).", "Passt nicht aufs eingelegte Band": "Ne tient pas sur le ruban chargé", "Passt nicht mehr aufs eingelegte Band": "Plus de place sur le ruban chargé", "Zeile 6": "Ligne 6", "Zeile 7": "Ligne 7", "Zeile 8": "Ligne 8", "Zeile 9": "Ligne 9", "Wie viele Zeilen passen, hängt von der Bandbreite ab (jede Zeile braucht etwa 2 mm): 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Durchgestrichene Bandbreiten kann dieser Drucker nicht. Was nicht aufs eingelegte Band passt, ist ausgegraut. Ab vier Zeilen auf 12-mm-Band wird die Schrift sehr klein.": "Le nombre de lignes dépend de la largeur du ruban (environ 2 mm par ligne) : 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Les largeurs barrées ne sont pas prises en charge par cette imprimante. Ce qui ne tient pas sur le ruban chargé est grisé. À partir de quatre lignes, le texte devient très petit sur un ruban de 12 mm.", "Band noch nicht erkannt („Status prüfen“) – bis dahin gilt 12 mm: bis 5 Zeilen.": "Ruban pas encore détecté (« Vérifier l'état ») – en attendant, 12 mm : jusqu'à 5 lignes.", "Empfohlene Zeilen:": "Lignes recommandées :", "Empfehlung je Bandbreite. Mehr Zeilen gehen auch, die Schrift wird dann aber sehr klein und schwer lesbar. Ausgegraute Bandbreiten kann dieser Drucker nicht, das eingelegte Band ist hervorgehoben.": "Recommandation par largeur de ruban. Plus de lignes sont possibles, mais le texte devient alors très petit et difficile à lire. Les largeurs grisées ne sont pas prises en charge par cette imprimante ; le ruban chargé est mis en évidence.", "Mehr Zeilen als für dieses Band empfohlen – die Schrift wird sehr klein.": "Plus de lignes que recommandé pour ce ruban – le texte sera très petit.", "Empfohlene Zeilen je Bandbreite: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (nur größere Geräte). Bis zu 12 Zeilen gehen immer, auf schmalem Band wird die Schrift dann aber sehr klein und schwer lesbar.": "Lignes recommandées par largeur de ruban : 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (appareils plus grands uniquement). Jusqu'à 12 lignes sont toujours possibles, mais sur un ruban étroit le texte devient très petit et difficile à lire.", "Weitere Zeilen (freier Text)": "Lignes supplémentaires (texte libre)", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen.": "Les lignes cochées avec du texte s'ajoutent sous les autres.", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen – bei mehreren Geräten auf jedes Label.": "Les lignes cochées avec du texte s'ajoutent sous les autres – avec plusieurs appareils, sur chaque étiquette.", "Zeile 10": "Ligne 10", "Zeile 11": "Ligne 11", "Zeile 12": "Ligne 12", "– „Alle Optionen“ zeigt und ändert sie.": "– « Toutes les options » les affiche et les modifie.", "Auf Standard zurücksetzen": "Rétablir les valeurs par défaut", "Vorbelegt mit den Optionen vom letzten Druck. Gilt nur für diesen Druck.": "Prérempli avec les options de la dernière impression. Ne vaut que pour cette impression.", "Eigener Text …": "Texte libre …", "1 Entität": "1 entité", "Invertiert (weiße Schrift auf schwarzem Grund)": "Inversé (texte blanc sur fond noir)", "Alle Einstellungen auf Werkszustand zurücksetzen": "Rétablir tous les paramètres d'usine", "Drucker und Standarddrucker bleiben erhalten, ebenso Verlauf und Warteschlange.": "Les imprimantes et l'imprimante par défaut sont conservées, ainsi que l'historique et la file.", "Wirklich alle Einstellungen auf Werkszustand zurücksetzen? Drucker, Verlauf und Warteschlange bleiben erhalten.": "Vraiment rétablir tous les paramètres d'usine ? Imprimantes, historique et file sont conservés.", "Einstellungen auf Werkszustand zurückgesetzt.": "Paramètres d'usine rétablis.", "Bild und Anordnung": "Image et disposition", "Bild": "Image", "Kein Bild": "Pas d'image", "Bild hochladen …": "Importer une image …", "Icon wählen …": "Choisir une icône …", "Lage des Bildes": "Position de l'image", "Lage des QR-Codes": "Position du code QR", "Automatisch": "Automatique", "Links (davor)": "À gauche (avant)", "Rechts (dahinter)": "À droite (après)", "Oben (darüber)": "En haut (au-dessus)", "Unten (darunter)": "En bas (en dessous)", "Bibliothek (hochgeladene Bilder und gewählte Icons):": "Bibliothèque (images importées et icônes choisies) :", "Bild aus der Bibliothek löschen?": "Supprimer l'image de la bibliothèque ?", "Automatisch ausschalten": "Arrêt automatique", "Nie": "Jamais", "10 Minuten": "10 minutes", "20 Minuten": "20 minutes", "30 Minuten": "30 minutes", "40 Minuten": "40 minutes", "50 Minuten": "50 minutes", "1 Stunde": "1 heure", "Am Netzteil oder USB": "Sur adaptateur secteur ou USB", "Mit Akku": "Sur batterie", "Vom Drucker lesen": "Lire depuis l'imprimante", "Am Drucker speichern": "Enregistrer sur l'imprimante", "Der Drucker muss eingeschaltet sein. Gespeichert wird die Zeit im Drucker selbst. Brother beschreibt diese Einstellung nicht offiziell; getestet ist sie nur mit dem PT-P710BT.": "L'imprimante doit être allumée. Le délai est enregistré dans l'imprimante elle-même. Brother ne documente pas officiellement ce réglage ; il n'a été testé qu'avec la PT-P710BT.", "Geht nur bei Druckern am Home-Assistant-Server.": "Possible uniquement pour les imprimantes sur le serveur Home Assistant.", "Für dieses Modell noch nicht möglich.": "Pas encore possible pour ce modèle.", "Wird gelesen …": "Lecture …", "Wird gespeichert …": "Enregistrement …", "Gespeichert und geprüft.": "Enregistré et vérifié.", "Der Drucker meldet andere Werte zurück.": "L'imprimante renvoie d'autres valeurs.", "Läuft über die USB-Verbindung dieses Browsers; der Drucker muss hier eingesteckt sein.": "Passe par la connexion USB de ce navigateur ; l'imprimante doit y être branchée.", "Drucker am Browser nicht ausgewählt oder nicht eingesteckt": "Imprimante du navigateur non sélectionnée ou non branchée", "Drucker antwortet nicht": "L'imprimante ne répond pas", "Ungültige Abschaltzeit": "Délai d'arrêt invalide", "Standard aus den Einstellungen übernehmen": "Reprendre les valeurs par défaut des paramètres", "Drucker am Browser nicht eingesteckt oder nicht freigegeben": "Imprimante du navigateur non branchée ou non autorisée", "Bitte oben einen anderen Drucker wählen.": "Veuillez choisir une autre imprimante ci-dessus.", "Unter „Alle Optionen“ einen anderen Drucker wählen.": "Choisissez une autre imprimante sous « Toutes les options ».", "Bitte den Drucker einschalten oder einstecken.": "Veuillez allumer ou brancher l'imprimante.", "nicht erreichbar": "injoignable", "Drucken …": "Imprimer …", "Ziel: Gerät und Port": "Destination : appareil et port", "Gerät suchen": "Rechercher un appareil", "Name, Bereich oder Integration – z. B. Fritz, UniFi, Switch Flur": "Nom, pièce ou intégration – p. ex. Fritz, UniFi, switch couloir", "Gewählt:": "Sélectionné :", "Entfernen": "Retirer", "Port": "Port", "– kein Port –": "– aucun port –", "Eigene Angabe …": "Saisie libre …", "z. B. 5 oder LAN 2": "p. ex. 5 ou LAN 2", "Sonstige": "Autres", "Optional: So steht auf dem Kabellabel auch, wohin das Kabel führt – etwa „Switch Flur · Port 5“ beim Netzwerkkabel oder „Steckdose Küche“ beim Stromkabel. Das Ziel wird hinter den Text gesetzt.": "Facultatif : l'étiquette indique aussi où mène le câble – p. ex. « Switch couloir · Port 5 » pour un câble réseau ou « Prise cuisine » pour un câble d'alimentation. La destination est ajoutée après le texte.", "Weitere Zeilen (5 bis 12)": "Lignes supplémentaires (5 à 12)", "Anderes Gerät": "Autre appareil", "Ziel: Gerät, Port und QR-Code": "Destination : appareil, port et code QR", "Kein QR-Code": "Pas de code QR", "Link zur Geräteseite des Ziels": "Lien vers la page de l'appareil de destination", "Eigener Inhalt …": "Contenu libre …", "z. B. Zielport, Patchfeld oder Webadresse": "p. ex. port cible, panneau de brassage ou adresse web", "Der QR-Code öffnet die Seite des Geräts in Home Assistant – wie bei den Gerätelabels.": "Le code QR ouvre la page de l'appareil dans Home Assistant – comme sur les étiquettes d'appareils.", "Link zum Ziel in Home Assistant": "Lien vers la destination dans Home Assistant", "Der QR-Code öffnet in Home Assistant den gewählten Port.": "Le code QR ouvre le port choisi dans Home Assistant.", "Bitte Text, QR-Inhalt oder ein Bild eingeben.": "Veuillez saisir un texte, un contenu QR ou une image.", "Erst das Ziel wählen – Gerät und Port landen dann von selbst im Text. Den Text kannst du danach noch ändern.": "Choisis d'abord la destination – l'appareil et le port s'inscrivent alors dans le texte. Tu peux ensuite modifier le texte.", "Text auf dem Label": "Texte sur l'étiquette", "z. B. Server oder USW Flur · Port 5": "p. ex. Serveur ou USW Couloir · Port 5", "Selbst geändert – ein neues Ziel überschreibt den Text nicht mehr.": "Modifié à la main – une nouvelle destination n'écrase plus le texte.", "Wird aus Ziel und Port vorbelegt.": "Prérempli à partir de la destination et du port.", "Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt. Aus dem Durchmesser ergibt sich die Länge.": "Drapeau : texte aux deux extrémités, le milieu entoure le câble et les extrémités sont collées. Enroulé : texte répété, l'étiquette est enroulée autour du câble. La longueur découle du diamètre.", "Bitte Text, QR-Code oder ein Bild fürs Kabellabel angeben.": "Veuillez indiquer un texte, un code QR ou une image pour l'étiquette de câble.", "Ohne Text – aufs Label kommen nur QR-Code und Bild.": "Sans texte – seuls le code QR et l'image vont sur l'étiquette.", "Geräte": "Appareils", "📷 Geräte-QR-Code scannen": "📷 Scanner le QR code de l'appareil", "Geräte-QR-Code scannen": "Scanner le QR code de l'appareil", "Liest den QR-Code auf dem Gerät, zum Beispiel ein Gerätelabel von P-Toucher.": "Lit le QR code sur l'appareil, par exemple une étiquette d'appareil P-Toucher.", "Halte die Kamera auf den QR-Code am Gerät.": "Dirige la caméra vers le QR code de l'appareil.", "Das ist kein QR-Code.": "Ce n'est pas un QR code.", "Dieser Browser kann keine QR-Codes lesen. Nimm die Home-Assistant-App auf dem Handy oder Chrome.": "Ce navigateur ne peut pas lire les QR codes. Utilise l'app Home Assistant sur le téléphone ou Chrome.", "Keine Kamera verfügbar.": "Aucune caméra disponible.", "Die Kamera ließ sich nicht öffnen. Bitte den Zugriff auf die Kamera erlauben.": "Impossible d'ouvrir la caméra. Autorise l'accès à la caméra.", "Kein QR-Code gelesen.": "Aucun QR code lu.", "Kein passendes Gerät gefunden. Der gelesene Inhalt steht jetzt im Suchfeld.": "Aucun appareil correspondant. Le contenu lu est maintenant dans le champ de recherche.", "z. B. Server oder USW Flur – neue Zeile mit der Eingabetaste": "p. ex. Serveur ou USW couloir – nouvelle ligne avec Entrée", "Leer lassen, dann kommt kein QR-Code aufs Label.": "Laisser vide : pas de QR code sur l'étiquette.", "Text löschen": "Effacer le texte", "Alles zurücksetzen": "Tout réinitialiser", "Alles zurückgesetzt.": "Tout a été réinitialisé.", "Kabellabel ganz zurücksetzen? Ziel, Text, QR-Code, Form sowie Bild und Anordnung werden geleert bzw. auf die Einstellungen zurückgesetzt.": "Réinitialiser toute l'étiquette de câble ? Destination, texte, QR code, forme, image et disposition sont vidés ou remis aux réglages.", "Eigenes Label ganz zurücksetzen? Alle Zeilen, QR-Code sowie Bild und Anordnung werden geleert bzw. auf die Einstellungen zurückgesetzt.": "Réinitialiser toute l'étiquette personnalisée ? Toutes les lignes, le QR code, l'image et la disposition sont vidés ou remis aux réglages.", "✂ Vorschub und Schnitt": "✂ Avance et coupe", "Schneidet das hängende Label ab, etwa nach Kettendruck.": "Coupe l'étiquette restée dans l'imprimante, p. ex. après une impression en chaîne.", "Vorschau …": "Aperçu …", "Gerätelabels": "Étiquettes d'appareils", "Eigene Labels und Kabellabel": "Étiquettes personnalisées et de câble", "Noch keine eigenen Labels oder Kabellabel gedruckt.": "Aucune étiquette personnalisée ou de câble imprimée.", "Dieses Label aus der Liste löschen?": "Supprimer cette étiquette de la liste ?", "Noch nichts gedruckt.": "Rien n'a encore été imprimé.", "nur QR-Code": "QR code seul", "Vorschaubilder in den Listen anzeigen": "Afficher les aperçus dans les listes", "Zeigt unter „Gedruckt“ und im Verlauf eigener Labels zu jedem Label ein kleines Vorschaubild. Jedes Bild berechnet Home Assistant einmal – bei schwacher Hardware lieber ausschalten.": "Affiche un petit aperçu de chaque étiquette dans les listes et l'historique. Home Assistant calcule chaque image une fois – à désactiver sur un matériel peu puissant.", "Vorschau laden": "Charger les aperçus", "Expertenmodus": "Mode expert", "Alle Einstellungen sind sichtbar.": "Tous les réglages sont visibles.", "Schnitt, Ränder, Druckerfunktionen, Abschaltzeit, Aufräumen, Schnittstellen und Werkszustand sind ausgeblendet. Sie gelten trotzdem weiter.": "Coupe, marges, fonctions de l'imprimante, arrêt automatique, nettoyage, interfaces et réglages d'usine sont masqués. Ils restent appliqués.", "Achtung: Im Expertenmodus kannst du wirklich alles einstellen – Schnitt, Ränder, Druckerfunktionen, Abschaltzeit und mehr. Falsche Werte können Band verschwenden oder Labels unbrauchbar machen. Expertenmodus einschalten?": "Attention : en mode expert tu peux vraiment tout régler. Des valeurs erronées peuvent gaspiller du ruban ou rendre les étiquettes inutilisables. Activer le mode expert ?", "Ab Werk aus. Dann zeigt P-Toucher nur das Nötigste: Labels auswählen, Vorschau, Drucken. Im Expertenmodus siehst du alle Feineinstellungen.": "Désactivé par défaut. P-Toucher n'affiche alors que l'essentiel : choisir, prévisualiser, imprimer. Le mode expert montre tous les réglages fins.", "Für jedes Gerät in Home Assistant ein Label drucken – auch für ältere, die nicht mehr unter den neuen stehen.": "Imprimer une étiquette pour n'importe quel appareil de Home Assistant – y compris les plus anciens qui ne figurent plus parmi les nouveaux.", "Achtung: Jetzt lässt sich wirklich alles einstellen. Falsche Werte können Band verschwenden oder Labels unbrauchbar machen.": "Attention : tu peux maintenant vraiment tout régler. Des valeurs erronées peuvent gaspiller du ruban ou rendre les étiquettes inutilisables.", "Erkannte Geräte": "Appareils détectés", "Liste leeren": "Vider la liste", "Alle erkannten Geräte ausblenden – sie lassen sich unter „Labels“ → „Ausgeblendet“ wieder einblenden": "Masquer tous les appareils détectés – vous pouvez les réafficher sous « Étiquettes » → « Masqués »", "Beidseitig (an beiden Enden)": "Des deux côtés (aux deux extrémités)", "Höchstlänge des Labels. Ist der Inhalt länger, werden nur Text und Bilder (auch Icons) verkleinert – zuerst der Text, dann das Bild, beides im Seitenverhältnis. Der QR-Code wird nie verkleinert oder gestaucht. Leer = keine Begrenzung.": "Longueur maximale de l’étiquette. Si le contenu est plus long, seuls le texte et les images (icônes comprises) sont réduits – d’abord le texte, puis l’image, en conservant leurs proportions. Le QR code n’est jamais réduit ni écrasé. Vide = sans limite.", "Beim Kabellabel ergibt sich die Länge aus dem Kabeldurchmesser.": "Pour les étiquettes de câble, la longueur découle du diamètre du câble.", "Interne Adresse (Standard)": "Adresse interne (par défaut)", "Standard": "par défaut", "Nach einem Neustart angehalten – mit „Erneut“ drucken.": "Suspendu après un redémarrage – imprimer avec « Réessayer ».", "Gedruckte Einträge unter „Gedruckt“ – Gerätelabels, eigene Labels und Kabellabel – werden nach dieser Zeit aus der Liste gelöscht. Der Verlauf beim eigenen Label bleibt. 0 = nie.": "Les entrées sous « Imprimés » – étiquettes d'appareil, étiquettes libres et étiquettes de câble – sont retirées de la liste après ce délai. L'historique de l'étiquette libre reste. 0 = jamais.", "Oben und unten teilen sich die Bandhöhe mit dem Text – auf schmalem Band wird alles klein.": "En haut et en bas partagent la hauteur du ruban avec le texte – sur ruban étroit, tout devient petit.", "Oben und unten teilen sich die Bandhöhe mit dem Text. Neben dem QR-Code bleibt immer ein freier Rand, damit er lesbar bleibt.": "En haut et en bas partagent la hauteur du ruban avec le texte. Une marge libre reste toujours à côté du code QR pour qu'il reste lisible.", "Bild sowie Lage von Bild und QR-Code gelten für eigenes Label und Kabellabel gemeinsam. Bei der Fahne wird das zweite Ende gespiegelt angeordnet.": "L'image ainsi que la position de l'image et du code QR s'appliquent ensemble à l'étiquette libre et à l'étiquette de câble. Pour un drapeau, la deuxième extrémité est disposée en miroir.", "Ausgewählte Aufträge gelöscht.": "Tâches sélectionnées supprimées.", "Seitenleiste öffnen": "Ouvrir la barre latérale"}, "es": {"Neue Geräte": "Dispositivos nuevos", "Gedruckt": "Impresos", "Suche": "Buscar", "Ausgeblendet": "Ocultos", "Eigenes Label": "Etiqueta propia", "Warteschlange": "Cola", "Einstellungen": "Ajustes", "Name": "Nombre", "Bereich": "Área", "Hersteller / Modell": "Fabricante / modelo", "Apps und Integration": "Apps e integración", "Integration": "Integración", "Hinzugefügt": "Añadido", "Label drucken": "Imprimir etiqueta", "Erneut drucken": "Imprimir de nuevo", "Gerät": "Dispositivo", "Ausblenden": "Ocultar", "Einblenden": "Mostrar", "Jetzt drucken": "Imprimir ahora", "Abbrechen": "Cancelar", "Aufs Label:": "En la etiqueta:", "Entitäts-ID": "ID de entidad", "QR-Code": "Código QR", "Eine Namensänderung hier benennt das Gerät in Home Assistant um.": "Cambiar el nombre aquí renombra el dispositivo en Home Assistant.", "Abweichender Text nur fürs Label (leer = wie oben):": "Texto distinto solo para la etiqueta (vacío = como arriba):", "– kein Bereich –": "– sin área –", "nur Standardname – gegebenenfalls umbenennen": "solo nombre por defecto – renombrar si hace falta", "Keine neuen Geräte.": "No hay dispositivos nuevos.", "Noch keine gedruckten Geräte.": "Aún no hay dispositivos impresos.", "Keine ausgeblendeten Geräte.": "No hay dispositivos ocultos.", "Keine Treffer.": "Sin resultados.", "Suchbegriff eingeben.": "Introduce un término de búsqueda.", "Suchen": "Buscar", "10 weitere anzeigen": "Mostrar 10 más", "Status prüfen": "Comprobar estado", "Die Warteschlange ist leer.": "La cola está vacía.", "Warteschlange leeren": "Vaciar cola", "Nr.": "N.º", "Inhalt": "Contenido", "Status": "Estado", "Zeit": "Hora", "Erneut": "Reintentar", "Löschen": "Eliminar", "wartet": "en espera", "druckt": "imprimiendo", "fertig": "hecho", "Fehler": "error", "Schriftart": "Fuente", "Ausrichtung": "Orientación", "Standardmäßig aufs Label": "En la etiqueta por defecto", "Schneiden und Band": "Corte y cinta", "Allgemein": "General", "Automatisch abschneiden": "Cortar automáticamente", "Halbschnitt (Trägerband bleibt ganz)": "Medio corte (el soporte queda entero)", "Kettendruck (Band sparen, letztes Label nicht abschneiden)": "Impresión en cadena (ahorra cinta, la última etiqueta no se corta)", "Rand vorn und hinten (mm)": "Margen delante y detrás (mm)", "Kopien pro Druck": "Copias por impresión", "Zusätzlicher Rand hinten zum Zentrieren (mm)": "Margen trasero adicional para centrar (mm)", "Der Drucker lässt vorne immer etwas Band frei (Abstand Druckkopf–Messer). Den gleichen Wert hier eintragen, dann sitzt der Inhalt mittig.": "La impresora siempre deja algo de cinta en blanco delante (cabezal – cuchilla). Introduce el mismo valor aquí para centrar el contenido.", "Bei neuen Geräten nachfragen": "Preguntar por dispositivos nuevos", "In der Seitenleiste anzeigen": "Mostrar en la barra lateral", "So sieht das Label aus (12-mm-Band, Beispiel):": "Así se ve la etiqueta (cinta de 12 mm, ejemplo):", "Horizontal (Text entlang des Bands)": "Horizontal (texto a lo largo de la cinta)", "Vertikal (Text quer zum Band)": "Vertical (texto a lo ancho de la cinta)", "Bis zu drei Zeilen freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Hasta tres líneas de texto libre, con código QR opcional (p. ej. una dirección web o un código wifi).", "Zeile 1": "Línea 1", "Zeile 2": "Línea 2", "Zeile 3": "Línea 3", "QR-Code dazu": "Añadir código QR", "QR-Inhalt": "Contenido QR", "Vorschau": "Vista previa", "Drucken": "Imprimir", "Zuletzt gedruckt": "Impresos recientemente", "Auswahl aufheben": "Quitar selección", "Alle auswählen": "Seleccionar todo", "Lade Einstellungen ...": "Cargando ajustes ...", "Gespeichert.": "Guardado.", "Prüfe Drucker ...": "Comprobando impresora ...", "Drucker": "Impresora", "Name oder Bereich, z. B. Küche": "Nombre o área, p. ej. cocina", "Bitte Text oder QR-Inhalt eingeben.": "Introduce texto o contenido QR.", "Mindestens ein Feld muss aktiv bleiben.": "Al menos un campo debe quedar activo.", "Bitte mindestens ein Feld auswählen.": "Selecciona al menos un campo.", "Erneut in die Warteschlange gestellt.": "Puesto de nuevo en la cola.", "Ausgeblendet. Zu finden unter „Ausgeblendet“.": "Oculto. Lo encuentras en «Ocultos».", "Wieder eingeblendet.": "Mostrado de nuevo.", "Alle offenen Aufträge aus der Warteschlange löschen?": "¿Eliminar todos los trabajos pendientes de la cola?", "Sprache": "Idioma", "Automatisch (Home Assistant)": "Automático (Home Assistant)", "Name hier ändern = Umbenennung in Home Assistant; nur fürs Label ändern geht im Druckdialog oder unter „Eigenes Label“.": "Cambiar el nombre aquí lo renombra en Home Assistant; solo para la etiqueta, usa el diálogo de impresión o «Etiqueta propia».", "⟳ Status prüfen": "⟳ Comprobar estado", "Adresse im QR-Code": "Dirección en el código QR", "Eigene Adresse": "Dirección propia", "Vorgefüllt mit der externen Adresse von Home Assistant.": "Rellenada con la dirección externa de Home Assistant.", "Erneut versuchen": "Reintentar", "Kabellabel": "Etiqueta de cable", "Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt.": "Bandera: texto en ambos extremos, el centro rodea el cable y los extremos se pegan. Envolver: texto repetido, la etiqueta se enrolla alrededor del cable.", "Text": "Texto", "Kabeldurchmesser (mm)": "Diámetro del cable (mm)", "Art": "Tipo", "Fahne": "Bandera", "Umwickeln": "Envolver", "Bitte Text fürs Kabellabel eingeben.": "Introduce texto para la etiqueta de cable.", "Maximale Labellänge (mm)": "Longitud máxima de etiqueta (mm)", "leer = ohne Begrenzung": "vacío = sin límite", "Leer lassen = Labels wie bisher. Mit Zahl wird der Inhalt verkleinert, bis das Label samt Rändern höchstens so lang ist.": "Vacío = etiquetas como hasta ahora. Con un número, el contenido se reduce hasta que la etiqueta con márgenes no supere esa longitud.", "Senkrecht (Buchstaben untereinander)": "Apilado (letras una debajo de otra)", "Alle Optionen ▾": "Todas las opciones ▾", "Optionen ausblenden ▴": "Ocultar opciones ▴", "Aufs Label": "En la etiqueta", "Schrift und Ausrichtung": "Fuente y orientación", "Mit diesen Optionen drucken": "Imprimir con estas opciones", "Vorbelegt mit den Einstellungen. Gilt nur für diesen Druck.": "Rellenado con los ajustes. Solo para esta impresión.", "Speichern": "Guardar", "Ungespeicherte Änderungen": "Cambios sin guardar", "Änderungen wurden übernommen.": "Los cambios se han aplicado.", "Ungespeicherte Änderungen verwerfen?": "¿Descartar los cambios sin guardar?", "Standard wie früher (keine eigene Schrift gewählt)": "Predeterminada como antes (sin fuente elegida)", "Änderungen sind noch nicht gespeichert – bitte „Speichern“ drücken.": "Los cambios aún no se han guardado – pulsa «Guardar».", "Gedruckt am": "Impreso el", "Textfeld leer = wird so gedruckt, wie es grau darin steht.": "Campo vacío = se imprime como aparece en gris.", "Neue Geräte sofort automatisch drucken": "Imprimir automáticamente los dispositivos nuevos", "Achtung: Dann wird für jedes neue Gerät sofort und ohne Nachfrage ein Label gedruckt. Nur einschalten, wenn dir das klar ist – sonst kostet es viel Band.": "Atención: se imprimirá una etiqueta al instante y sin preguntar para cada dispositivo nuevo. Actívalo solo si lo tienes claro; si no, gasta mucha cinta.", "Drucker an diesem Browser (USB)": "Impresora en este navegador (USB)", "Über diesen Browser per USB drucken": "Imprimir por USB desde este navegador", "Drucker auswählen …": "Elegir impresora …", "Noch kein Drucker freigegeben.": "Aún no hay ninguna impresora permitida.", "Gilt nur für diesen Browser. Gedruckt wird nur, solange die P-Toucher-Seite offen ist. Automationen und das automatische Drucken neuer Geräte nutzen weiter den Drucker in Home Assistant.": "Solo para este navegador. Solo se imprime mientras la página de P-Toucher esté abierta. Las automatizaciones y la impresión automática de dispositivos nuevos siguen usando la impresora de Home Assistant.", "Beim P-Touch muss „Editor Lite“ aus sein. Unter Windows kann der Brother-Druckertreiber den Drucker belegen.": "«Editor Lite» debe estar desactivado en la P-Touch. En Windows, el controlador de impresora de Brother puede bloquear la impresora.", "Dieser Browser kann nicht per USB drucken (nur Chrome oder Edge, über HTTPS).": "Este navegador no puede imprimir por USB (solo Chrome o Edge, por HTTPS).", "Kein Drucker ausgewählt.": "No se eligió ninguna impresora.", "Drucker in Home Assistant": "Impresora en Home Assistant", "Geräteseite öffnen": "Abrir página del dispositivo", "Dort stehen die Knöpfe, Schalter und Sensoren des Druckers, z. B. Status, Bandbreite und Warteschlange.": "Ahí están los botones, interruptores y sensores de la impresora, p. ej. estado, ancho de cinta y cola.", "Bei der Einrichtung wurde „USB am Webbrowser“ gewählt: P-Toucher druckt immer über einen Browser, in dem diese Seite offen ist – auch Aufträge aus Automationen.": "En la configuración se eligió «USB en el navegador web»: P-Toucher imprime siempre a través de un navegador con esta página abierta, también los trabajos de automatizaciones.", "Für den Drucker am Browser ist noch kein Drucker freigegeben – Einstellungen → „Drucker auswählen …“, oder beim ersten Druck auswählen.": "Aún no hay ninguna impresora permitida para la impresora del navegador – Ajustes → «Elegir impresora …», o elígela en la primera impresión.", "Drucken über den Browser geht nur über HTTPS – diese Seite ist gerade über http:// geöffnet.": "Imprimir desde el navegador solo funciona por HTTPS – esta página está abierta por http://.", "Geräte suchen": "Buscar dispositivos", "Schmal (Standard)": "Estrecha (predeterminada)", "DejaVu Sans (breit)": "DejaVu Sans (ancha)", "Das Gerät aus der Benachrichtigung wurde nicht gefunden.": "No se encontró el dispositivo de la notificación.", "Mit ▲ ▼ die Reihenfolge der Zeilen festlegen. Der QR-Code steht immer am Ende.": "Usa ▲ ▼ para fijar el orden de las líneas. El código QR va siempre al final.", "Nach oben": "Subir", "Nach unten": "Bajar", "Standarddrucker": "Impresora predeterminada", "„Jetzt drucken“, Benachrichtigungen, automatisches Drucken und Automationen ohne Angabe nutzen den Standarddrucker. Im Druckdialog unter „Alle Optionen“ lässt sich ein anderer wählen.": "«Imprimir ahora», las notificaciones, la impresión automática y las automatizaciones sin impresora indicada usan la impresora predeterminada. Se puede elegir otra en el diálogo de impresión, en «Todas las opciones».", "Drucker am Browser nicht eingesteckt.": "La impresora del navegador no está conectada.", "Drucker neu auswählen …": "Elegir otra impresora …", "Entweder ganzer Schnitt oder Halbschnitt – nur eins von beiden. Kettendruck geht mit beidem.": "O corte completo o medio corte, solo uno de los dos. La impresión en cadena funciona con ambos.", "Nachfrage aufs Handy mit Knopf „Drucken“ an:": "Preguntar en el móvil, con un botón «Imprimir», en:", "Kein Handy mit der Home-Assistant-App gefunden.": "No se encontró ningún móvil con la app de Home Assistant.", "Ohne Auswahl kommt die Nachfrage nur in Home Assistant unter Benachrichtigungen, dort ohne Knopf, mit Link zum Druckdialog.": "Sin selección, la pregunta solo aparece en las notificaciones de Home Assistant, sin botón pero con un enlace al diálogo de impresión.", "Entweder nachfragen oder sofort drucken – nur eins von beiden.": "O preguntar o imprimir al momento, solo una de las dos.", "Label-Inhalt": "Contenido de la etiqueta", "Aussehen": "Aspecto", "Schnitt": "Corte", "Band und Ränder": "Cinta y márgenes", "Gerät, Entität, Bereich, Hersteller oder Modell – z. B. Küche": "Dispositivo, entidad, área, fabricante o modelo – p. ej. cocina", "Gerätename": "Nombre del dispositivo", "Entitäten": "Entidades", "Aufräumen": "Limpieza", "Was wann von selbst aus den Listen verschwindet. 0 = nie.": "Qué desaparece solo de las listas y cuándo. 0 = nunca.", "Neue Geräte wandern nach … Stunden nach „Ausgeblendet“": "Los dispositivos nuevos pasan a «Ocultos» tras … horas", "Ausgeblendete werden nach … Tagen gelöscht": "Los ocultos se eliminan tras … días", "Gedruckte werden nach … Tagen gelöscht": "Los impresos se eliminan tras … días", "Offene Druckaufträge werden nach … Tagen gelöscht": "Los trabajos pendientes se eliminan tras … días", "Gelöscht wird nur aus den P-Toucher-Listen, die Geräte in Home Assistant bleiben.": "Solo se limpian las listas de P-Toucher; los dispositivos siguen en Home Assistant.", "Bei jedem neuen Gerät in Home Assistant fragt P-Toucher, ob ein Label gedruckt werden soll – auf den ausgewählten Handys mit Knopf „Drucken“, sonst in den Benachrichtigungen.": "Por cada dispositivo nuevo en Home Assistant, P-Toucher pregunta si imprimir una etiqueta: en los móviles elegidos con un botón «Imprimir», si no, en las notificaciones.", "Jedes neue Gerät druckt sofort ohne Nachfrage ein Label auf dem Standarddrucker.": "Cada dispositivo nuevo imprime al momento una etiqueta en la impresora predeterminada, sin preguntar.", "Nach jedem Label schneidet der Drucker das Band komplett ab.": "La impresora corta la cinta por completo tras cada etiqueta.", "Nur das Label wird durchgeschnitten, das Trägerband bleibt ganz – die Labels hängen als Streifen zusammen und lassen sich leicht abziehen.": "Solo se corta la etiqueta, el soporte queda entero: las etiquetas siguen unidas en tira y se despegan fácilmente.", "Nach dem letzten Label kein Vorschub und kein Schnitt. Spart Band beim nächsten Druck, das letzte Label kommt aber erst mit dem nächsten Druck heraus.": "Sin avance ni corte tras la última etiqueta. Ahorra cinta, pero la última etiqueta sale con la siguiente impresión.", "Leerer Rand vor und hinter dem Inhalt des Labels.": "Margen en blanco antes y después del contenido.", "Extra Rand am Ende, damit der Inhalt mittig sitzt – der Drucker lässt vorne immer etwas Band frei.": "Margen extra al final para centrar el contenido: la impresora siempre deja algo de cinta en blanco delante.", "Wie oft jedes Label gedruckt wird.": "Cuántas veces se imprime cada etiqueta.", "Welche Adresse im QR-Code steht. Er öffnet die Geräteseite in Home Assistant.": "Qué dirección va en el código QR. Abre la página del dispositivo en Home Assistant.", "Richtung des Textes auf dem Band.": "Dirección del texto en la cinta.", "Auf diesem Drucker landen „Jetzt drucken“, Benachrichtigungen und Automationen ohne Druckerangabe.": "«Imprimir ahora», las notificaciones y las automatizaciones sin impresora van a esta impresora.", "Sprache der P-Toucher-Seite, der Benachrichtigungen und der Einrichtung.": "Idioma de la página de P-Toucher, las notificaciones y la configuración.", "Zeigt P-Toucher in der Seitenleiste von Home Assistant.": "Muestra P-Toucher en la barra lateral de Home Assistant.", "Neue Geräte, um die sich niemand kümmert, wandern nach dieser Zeit nach „Ausgeblendet“. 0 = nie.": "Los dispositivos nuevos sin atender pasan a «Ocultos» tras este tiempo. 0 = nunca.", "Ausgeblendete Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.": "Las entradas ocultas se eliminan de la lista tras este tiempo. 0 = nunca.", "Druckaufträge, die nie gedruckt wurden, verschwinden nach dieser Zeit aus der Warteschlange. 0 = nie.": "Los trabajos que nunca se imprimieron desaparecen de la cola tras este tiempo. 0 = nunca.", "Druckt über einen P-Touch, der per USB an diesem Rechner hängt. Nur in Chrome oder Edge über HTTPS.": "Imprime a través de una P-Touch conectada por USB a este ordenador. Solo Chrome o Edge por HTTPS.", "Drucker am Webbrowser – noch nicht geprüft": "Impresora en el navegador – aún sin comprobar", "Wie in den Einstellungen": "Como en la configuración", "Die ausgewählten Labels kommen als ein Streifen in einem Durchgang heraus – das spart Band.": "Las etiquetas seleccionadas salen como una sola tira en una pasada; así se ahorra cinta.", "QR-Code (optional)": "Código QR (opcional)", "z. B. Zielport, Patchfeld oder Webadresse – leer = kein QR-Code": "p. ej. puerto de destino, panel de parcheo o dirección web – vacío = sin código QR", "Aus der Liste entfernen": "Quitar de la lista", "Eigene Schrift hinzufügen (TTF oder OTF)": "Añadir fuente propia (TTF u OTF)", " · eigene Schrift": " · fuente propia", "Arimo (wie Arial)": "Arimo (como Arial)", "Bebas Neue (nur Großbuchstaben)": "Bebas Neue (solo mayúsculas)", "Comic Neue (wie Comic Sans)": "Comic Neue (como Comic Sans)", "Caveat (Handschrift)": "Caveat (manuscrita)", "Courier Prime (Schreibmaschine)": "Courier Prime (máquina de escribir)", "DejaVu Sans schmal": "DejaVu Sans estrecha", "Rahmen": "Marco", "Ohne Rahmen": "Sin marco", "Dünne Linie": "Línea fina", "Dicke Linie": "Línea gruesa", "Doppelte Linie": "Línea doble", "Abgerundete Ecken": "Esquinas redondeadas", "Gestrichelt": "Discontinua", "Gepunktet": "Punteada", "Nur Eckwinkel": "Solo esquinas", "Druckoptionen": "Opciones de impresión", "Gilt für „Eigenes Label“ und „Kabellabel“. Vorbelegt mit den Einstellungen.": "Se aplica a «Etiqueta libre» y «Etiqueta de cable». Rellenado con los ajustes.", "Verlauf": "Historial", "Eigene Labels bleiben hier, bis du sie löschst.": "Las etiquetas libres se quedan aquí hasta que las borres.", "Übernehmen": "Usar", "Aus dem Verlauf löschen?": "¿Borrar del historial?", "Rahmen ums Label. Hier der Standard; beim einzelnen Druck lässt er sich unter den Optionen ändern.": "Marco alrededor de la etiqueta. Valor por defecto; se puede cambiar para una impresión en las opciones.", "Druckerfunktionen": "Funciones de la impresora", "Hohe Auflösung (360 dpi entlang des Bands, langsamer)": "Alta resolución (360 ppp a lo largo de la cinta, más lento)", "Spiegelschrift (z. B. für Band hinter Glas)": "Impresión en espejo (p. ej. cinta detrás de un cristal)", "Was ein Drucker nicht kann, ist ausgegraut und wird bei ihm nicht verwendet.": "Lo que una impresora no puede hacer aparece en gris y no se usa con ella.", "Kann dieser Drucker nicht": "Esta impresora no puede", "Kann keiner deiner Drucker": "Ninguna de tus impresoras puede", "Der Drucker druckt entlang des Bands doppelt so fein (360 statt 180 dpi). Schrift und QR-Code werden schärfer, der Druck dauert etwas länger.": "La impresora imprime el doble de fino a lo largo de la cinta (360 en lugar de 180 ppp). Texto y código QR más nítidos, la impresión tarda algo más.", "Druckt alles spiegelverkehrt – für durchsichtiges Band, das von innen auf Glas geklebt wird.": "Imprime todo en espejo: para cinta transparente pegada por dentro de un cristal.", "Schnittstellen": "Interfaces", "Druckaufträge über MQTT annehmen": "Aceptar trabajos de impresión por MQTT", "MQTT-Thema": "Tema MQTT", "Nutzt den MQTT-Broker von Home Assistant. Andere Programme (z. B. Node-RED, ioBroker, openHAB oder ein Skript) schicken an:": "Usa el broker MQTT de Home Assistant. Otros programas (p. ej. Node-RED, ioBroker, openHAB o un script) envían a:", "Rückmeldung zu jedem Auftrag kommt auf": "La respuesta de cada trabajo llega en", "(queued, printed, error). Mit \"ref\" im Auftrag lässt sich die Rückmeldung zuordnen, mit \"options\" lassen sich Druckoptionen setzen (z. B. {\"frame\": \"round\"}).": "(queued, printed, error). Con \"ref\" en el trabajo se asocia la respuesta; con \"options\" se ajustan opciones de impresión (p. ej. {\"frame\": \"round\"}).", "Andere Programme können über MQTT Labels drucken lassen. Braucht die MQTT-Integration in Home Assistant.": "Otros programas pueden imprimir etiquetas por MQTT. Requiere la integración MQTT en Home Assistant.", "Anfang aller MQTT-Themen von P-Toucher, Standard „ptoucher“.": "Prefijo de todos los temas MQTT de P-Toucher, por defecto «ptoucher».", "Zeile 4": "Línea 4", "Zeile 5": "Línea 5", "Ab vier Zeilen wird die Schrift auf 12-mm-Band sehr klein.": "A partir de cuatro líneas, el texto es muy pequeño en cinta de 12 mm.", "Freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Texto libre, con código QR opcional (p. ej. una dirección web o un código Wi-Fi).", "Passt nicht aufs eingelegte Band": "No cabe en la cinta cargada", "Passt nicht mehr aufs eingelegte Band": "Ya no cabe en la cinta cargada", "Zeile 6": "Línea 6", "Zeile 7": "Línea 7", "Zeile 8": "Línea 8", "Zeile 9": "Línea 9", "Wie viele Zeilen passen, hängt von der Bandbreite ab (jede Zeile braucht etwa 2 mm): 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Durchgestrichene Bandbreiten kann dieser Drucker nicht. Was nicht aufs eingelegte Band passt, ist ausgegraut. Ab vier Zeilen auf 12-mm-Band wird die Schrift sehr klein.": "Cuántas líneas caben depende del ancho de la cinta (cada línea necesita unos 2 mm): 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Los anchos tachados no los admite esta impresora. Lo que no cabe en la cinta cargada aparece en gris. A partir de cuatro líneas, el texto queda muy pequeño en cinta de 12 mm.", "Band noch nicht erkannt („Status prüfen“) – bis dahin gilt 12 mm: bis 5 Zeilen.": "Cinta aún no detectada («Comprobar estado») – mientras tanto, 12 mm: hasta 5 líneas.", "Empfohlene Zeilen:": "Líneas recomendadas:", "Empfehlung je Bandbreite. Mehr Zeilen gehen auch, die Schrift wird dann aber sehr klein und schwer lesbar. Ausgegraute Bandbreiten kann dieser Drucker nicht, das eingelegte Band ist hervorgehoben.": "Recomendación por ancho de cinta. Se pueden poner más líneas, pero el texto queda muy pequeño y difícil de leer. Los anchos en gris no los admite esta impresora; la cinta cargada aparece resaltada.", "Mehr Zeilen als für dieses Band empfohlen – die Schrift wird sehr klein.": "Más líneas de las recomendadas para esta cinta: el texto será muy pequeño.", "Empfohlene Zeilen je Bandbreite: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (nur größere Geräte). Bis zu 12 Zeilen gehen immer, auf schmalem Band wird die Schrift dann aber sehr klein und schwer lesbar.": "Líneas recomendadas por ancho de cinta: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (solo equipos más grandes). Siempre caben hasta 12 líneas, pero en cinta estrecha el texto queda muy pequeño y difícil de leer.", "Weitere Zeilen (freier Text)": "Más líneas (texto libre)", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen.": "Las líneas marcadas con texto van debajo de las demás.", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen – bei mehreren Geräten auf jedes Label.": "Las líneas marcadas con texto van debajo de las demás; con varios dispositivos, en cada etiqueta.", "Zeile 10": "Línea 10", "Zeile 11": "Línea 11", "Zeile 12": "Línea 12", "– „Alle Optionen“ zeigt und ändert sie.": "– «Todas las opciones» las muestra y cambia.", "Auf Standard zurücksetzen": "Restablecer valores predeterminados", "Vorbelegt mit den Optionen vom letzten Druck. Gilt nur für diesen Druck.": "Rellenado con las opciones de la última impresión. Solo para esta impresión.", "Eigener Text …": "Texto propio …", "1 Entität": "1 entidad", "Invertiert (weiße Schrift auf schwarzem Grund)": "Invertido (texto blanco sobre fondo negro)", "Alle Einstellungen auf Werkszustand zurücksetzen": "Restablecer todos los ajustes de fábrica", "Drucker und Standarddrucker bleiben erhalten, ebenso Verlauf und Warteschlange.": "Se conservan las impresoras y la predeterminada, así como el historial y la cola.", "Wirklich alle Einstellungen auf Werkszustand zurücksetzen? Drucker, Verlauf und Warteschlange bleiben erhalten.": "¿Restablecer de verdad todos los ajustes de fábrica? Se conservan impresoras, historial y cola.", "Einstellungen auf Werkszustand zurückgesetzt.": "Ajustes de fábrica restablecidos.", "Bild und Anordnung": "Imagen y disposición", "Bild": "Imagen", "Kein Bild": "Sin imagen", "Bild hochladen …": "Subir imagen …", "Icon wählen …": "Elegir icono …", "Lage des Bildes": "Posición de la imagen", "Lage des QR-Codes": "Posición del código QR", "Automatisch": "Automático", "Links (davor)": "Izquierda (antes)", "Rechts (dahinter)": "Derecha (después)", "Oben (darüber)": "Arriba (encima)", "Unten (darunter)": "Abajo (debajo)", "Bibliothek (hochgeladene Bilder und gewählte Icons):": "Biblioteca (imágenes subidas e iconos elegidos):", "Bild aus der Bibliothek löschen?": "¿Eliminar la imagen de la biblioteca?", "Automatisch ausschalten": "Apagado automático", "Nie": "Nunca", "10 Minuten": "10 minutos", "20 Minuten": "20 minutos", "30 Minuten": "30 minutos", "40 Minuten": "40 minutos", "50 Minuten": "50 minutos", "1 Stunde": "1 hora", "Am Netzteil oder USB": "Con adaptador o USB", "Mit Akku": "Con batería", "Vom Drucker lesen": "Leer de la impresora", "Am Drucker speichern": "Guardar en la impresora", "Der Drucker muss eingeschaltet sein. Gespeichert wird die Zeit im Drucker selbst. Brother beschreibt diese Einstellung nicht offiziell; getestet ist sie nur mit dem PT-P710BT.": "La impresora debe estar encendida. El tiempo se guarda en la propia impresora. Brother no documenta oficialmente este ajuste; solo se ha probado con la PT-P710BT.", "Geht nur bei Druckern am Home-Assistant-Server.": "Solo es posible con impresoras en el servidor de Home Assistant.", "Für dieses Modell noch nicht möglich.": "Aún no es posible para este modelo.", "Wird gelesen …": "Leyendo …", "Wird gespeichert …": "Guardando …", "Gespeichert und geprüft.": "Guardado y comprobado.", "Der Drucker meldet andere Werte zurück.": "La impresora devuelve otros valores.", "Läuft über die USB-Verbindung dieses Browsers; der Drucker muss hier eingesteckt sein.": "Funciona por la conexión USB de este navegador; la impresora debe estar conectada aquí.", "Drucker am Browser nicht ausgewählt oder nicht eingesteckt": "Impresora del navegador no seleccionada o no conectada", "Drucker antwortet nicht": "La impresora no responde", "Ungültige Abschaltzeit": "Tiempo de apagado no válido", "Standard aus den Einstellungen übernehmen": "Usar los valores predeterminados de los ajustes", "Drucker am Browser nicht eingesteckt oder nicht freigegeben": "Impresora del navegador no conectada o no permitida", "Bitte oben einen anderen Drucker wählen.": "Elige otra impresora arriba.", "Unter „Alle Optionen“ einen anderen Drucker wählen.": "Elige otra impresora en «Todas las opciones».", "Bitte den Drucker einschalten oder einstecken.": "Enciende o conecta la impresora.", "nicht erreichbar": "no accesible", "Drucken …": "Imprimir …", "Ziel: Gerät und Port": "Destino: dispositivo y puerto", "Gerät suchen": "Buscar dispositivo", "Name, Bereich oder Integration – z. B. Fritz, UniFi, Switch Flur": "Nombre, zona o integración – p. ej. Fritz, UniFi, switch pasillo", "Gewählt:": "Seleccionado:", "Entfernen": "Quitar", "Port": "Puerto", "– kein Port –": "– sin puerto –", "Eigene Angabe …": "Entrada propia …", "z. B. 5 oder LAN 2": "p. ej. 5 o LAN 2", "Sonstige": "Otros", "Optional: So steht auf dem Kabellabel auch, wohin das Kabel führt – etwa „Switch Flur · Port 5“ beim Netzwerkkabel oder „Steckdose Küche“ beim Stromkabel. Das Ziel wird hinter den Text gesetzt.": "Opcional: así la etiqueta indica adónde va el cable – p. ej. «Switch pasillo · Port 5» en un cable de red o «Enchufe cocina» en uno de corriente. El destino se añade tras el texto.", "Weitere Zeilen (5 bis 12)": "Más líneas (5 a 12)", "Anderes Gerät": "Otro dispositivo", "Ziel: Gerät, Port und QR-Code": "Destino: dispositivo, puerto y código QR", "Kein QR-Code": "Sin código QR", "Link zur Geräteseite des Ziels": "Enlace a la página del dispositivo de destino", "Eigener Inhalt …": "Contenido propio …", "z. B. Zielport, Patchfeld oder Webadresse": "p. ej. puerto de destino, panel de parcheo o dirección web", "Der QR-Code öffnet die Seite des Geräts in Home Assistant – wie bei den Gerätelabels.": "El código QR abre la página del dispositivo en Home Assistant, como en las etiquetas de dispositivos.", "Link zum Ziel in Home Assistant": "Enlace al destino en Home Assistant", "Der QR-Code öffnet in Home Assistant den gewählten Port.": "El código QR abre el puerto elegido en Home Assistant.", "Bitte Text, QR-Inhalt oder ein Bild eingeben.": "Introduce texto, contenido QR o una imagen.", "Erst das Ziel wählen – Gerät und Port landen dann von selbst im Text. Den Text kannst du danach noch ändern.": "Elige primero el destino: el dispositivo y el puerto pasan solos al texto. Después puedes cambiar el texto.", "Text auf dem Label": "Texto en la etiqueta", "z. B. Server oder USW Flur · Port 5": "p. ej. Servidor o USW Pasillo · Port 5", "Selbst geändert – ein neues Ziel überschreibt den Text nicht mehr.": "Cambiado a mano: un nuevo destino ya no sobrescribe el texto.", "Wird aus Ziel und Port vorbelegt.": "Se rellena a partir del destino y el puerto.", "Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt. Aus dem Durchmesser ergibt sich die Länge.": "Bandera: texto en ambos extremos, el centro rodea el cable y los extremos se pegan. Enrollar: texto repetido, la etiqueta se enrolla en el cable. La longitud resulta del diámetro.", "Bitte Text, QR-Code oder ein Bild fürs Kabellabel angeben.": "Indica texto, código QR o una imagen para la etiqueta de cable.", "Ohne Text – aufs Label kommen nur QR-Code und Bild.": "Sin texto: en la etiqueta solo van el código QR y la imagen.", "Geräte": "Dispositivos", "📷 Geräte-QR-Code scannen": "📷 Escanear código QR del dispositivo", "Geräte-QR-Code scannen": "Escanear código QR del dispositivo", "Liest den QR-Code auf dem Gerät, zum Beispiel ein Gerätelabel von P-Toucher.": "Lee el código QR del dispositivo, por ejemplo una etiqueta de dispositivo de P-Toucher.", "Halte die Kamera auf den QR-Code am Gerät.": "Apunta la cámara al código QR del dispositivo.", "Das ist kein QR-Code.": "Eso no es un código QR.", "Dieser Browser kann keine QR-Codes lesen. Nimm die Home-Assistant-App auf dem Handy oder Chrome.": "Este navegador no puede leer códigos QR. Usa la app de Home Assistant en el móvil o Chrome.", "Keine Kamera verfügbar.": "No hay cámara disponible.", "Die Kamera ließ sich nicht öffnen. Bitte den Zugriff auf die Kamera erlauben.": "No se pudo abrir la cámara. Permite el acceso a la cámara.", "Kein QR-Code gelesen.": "No se leyó ningún código QR.", "Kein passendes Gerät gefunden. Der gelesene Inhalt steht jetzt im Suchfeld.": "No se encontró ningún dispositivo. El contenido leído está ahora en el campo de búsqueda.", "z. B. Server oder USW Flur – neue Zeile mit der Eingabetaste": "p. ej. Servidor o USW pasillo – nueva línea con Intro", "Leer lassen, dann kommt kein QR-Code aufs Label.": "Déjalo vacío y no habrá código QR en la etiqueta.", "Text löschen": "Borrar texto", "Alles zurücksetzen": "Restablecer todo", "Alles zurückgesetzt.": "Todo restablecido.", "Kabellabel ganz zurücksetzen? Ziel, Text, QR-Code, Form sowie Bild und Anordnung werden geleert bzw. auf die Einstellungen zurückgesetzt.": "¿Restablecer toda la etiqueta de cable? Destino, texto, código QR, forma, imagen y disposición se vacían o vuelven a los ajustes.", "Eigenes Label ganz zurücksetzen? Alle Zeilen, QR-Code sowie Bild und Anordnung werden geleert bzw. auf die Einstellungen zurückgesetzt.": "¿Restablecer toda la etiqueta propia? Todas las líneas, el código QR, la imagen y la disposición se vacían o vuelven a los ajustes.", "✂ Vorschub und Schnitt": "✂ Avance y corte", "Schneidet das hängende Label ab, etwa nach Kettendruck.": "Corta la etiqueta que queda colgando, p. ej. tras la impresión en cadena.", "Vorschau …": "Vista previa …", "Gerätelabels": "Etiquetas de dispositivos", "Eigene Labels und Kabellabel": "Etiquetas propias y de cable", "Noch keine eigenen Labels oder Kabellabel gedruckt.": "Aún no se han impreso etiquetas propias ni de cable.", "Dieses Label aus der Liste löschen?": "¿Eliminar esta etiqueta de la lista?", "Noch nichts gedruckt.": "Aún no se ha impreso nada.", "nur QR-Code": "solo código QR", "Vorschaubilder in den Listen anzeigen": "Mostrar vistas previas en las listas", "Zeigt unter „Gedruckt“ und im Verlauf eigener Labels zu jedem Label ein kleines Vorschaubild. Jedes Bild berechnet Home Assistant einmal – bei schwacher Hardware lieber ausschalten.": "Muestra una pequeña vista previa de cada etiqueta en las listas y el historial. Home Assistant genera cada imagen una vez; mejor desactivarlo en hardware poco potente.", "Vorschau laden": "Cargar vistas previas", "Expertenmodus": "Modo experto", "Alle Einstellungen sind sichtbar.": "Todos los ajustes están visibles.", "Schnitt, Ränder, Druckerfunktionen, Abschaltzeit, Aufräumen, Schnittstellen und Werkszustand sind ausgeblendet. Sie gelten trotzdem weiter.": "Corte, márgenes, funciones de la impresora, apagado automático, limpieza, interfaces y valores de fábrica están ocultos. Siguen aplicándose.", "Achtung: Im Expertenmodus kannst du wirklich alles einstellen – Schnitt, Ränder, Druckerfunktionen, Abschaltzeit und mehr. Falsche Werte können Band verschwenden oder Labels unbrauchbar machen. Expertenmodus einschalten?": "Atención: en modo experto puedes ajustar realmente todo. Valores erróneos pueden desperdiciar cinta o estropear etiquetas. ¿Activar el modo experto?", "Ab Werk aus. Dann zeigt P-Toucher nur das Nötigste: Labels auswählen, Vorschau, Drucken. Im Expertenmodus siehst du alle Feineinstellungen.": "Desactivado de fábrica. P-Toucher muestra solo lo esencial: elegir, previsualizar, imprimir. El modo experto muestra todos los ajustes finos.", "Für jedes Gerät in Home Assistant ein Label drucken – auch für ältere, die nicht mehr unter den neuen stehen.": "Imprime una etiqueta para cualquier dispositivo de Home Assistant, también los antiguos que ya no aparecen como nuevos.", "Achtung: Jetzt lässt sich wirklich alles einstellen. Falsche Werte können Band verschwenden oder Labels unbrauchbar machen.": "Atención: ahora puedes ajustar realmente todo. Valores erróneos pueden desperdiciar cinta o estropear etiquetas.", "Erkannte Geräte": "Dispositivos detectados", "Liste leeren": "Vaciar la lista", "Alle erkannten Geräte ausblenden – sie lassen sich unter „Labels“ → „Ausgeblendet“ wieder einblenden": "Ocultar todos los dispositivos detectados – puedes volver a mostrarlos en «Etiquetas» → «Ocultos»", "Beidseitig (an beiden Enden)": "A ambos lados (en los dos extremos)", "Höchstlänge des Labels. Ist der Inhalt länger, werden nur Text und Bilder (auch Icons) verkleinert – zuerst der Text, dann das Bild, beides im Seitenverhältnis. Der QR-Code wird nie verkleinert oder gestaucht. Leer = keine Begrenzung.": "Longitud máxima de la etiqueta. Si el contenido es más largo, solo se reducen el texto y las imágenes (también los iconos): primero el texto y después la imagen, conservando sus proporciones. El código QR nunca se reduce ni se deforma. Vacío = sin límite.", "Beim Kabellabel ergibt sich die Länge aus dem Kabeldurchmesser.": "En las etiquetas de cable, la longitud depende del diámetro del cable.", "Interne Adresse (Standard)": "Dirección interna (por defecto)", "Standard": "estándar", "Nach einem Neustart angehalten – mit „Erneut“ drucken.": "Detenido tras un reinicio – imprimir con «Reintentar».", "Gedruckte Einträge unter „Gedruckt“ – Gerätelabels, eigene Labels und Kabellabel – werden nach dieser Zeit aus der Liste gelöscht. Der Verlauf beim eigenen Label bleibt. 0 = nie.": "Las entradas en «Impresos» – etiquetas de dispositivo, etiquetas propias y etiquetas de cable – se eliminan de la lista tras este tiempo. El historial de la etiqueta propia se conserva. 0 = nunca.", "Oben und unten teilen sich die Bandhöhe mit dem Text – auf schmalem Band wird alles klein.": "Arriba y abajo comparten la altura de la cinta con el texto: en cinta estrecha todo queda pequeño.", "Oben und unten teilen sich die Bandhöhe mit dem Text. Neben dem QR-Code bleibt immer ein freier Rand, damit er lesbar bleibt.": "Arriba y abajo comparten la altura de la cinta con el texto. Junto al código QR siempre queda un margen libre para que siga siendo legible.", "Bild sowie Lage von Bild und QR-Code gelten für eigenes Label und Kabellabel gemeinsam. Bei der Fahne wird das zweite Ende gespiegelt angeordnet.": "La imagen y la posición de la imagen y del código QR valen a la vez para la etiqueta libre y la de cable. En la bandera, el segundo extremo se dispone en espejo.", "Ausgewählte Aufträge gelöscht.": "Trabajos seleccionados eliminados.", "Seitenleiste öffnen": "Abrir la barra lateral"}, "it": {"Neue Geräte": "Nuovi dispositivi", "Gedruckt": "Stampati", "Suche": "Cerca", "Ausgeblendet": "Nascosti", "Eigenes Label": "Etichetta libera", "Warteschlange": "Coda", "Einstellungen": "Impostazioni", "Name": "Nome", "Bereich": "Area", "Hersteller / Modell": "Produttore / modello", "Apps und Integration": "App e integrazione", "Integration": "Integrazione", "Hinzugefügt": "Aggiunto", "Label drucken": "Stampa etichetta", "Erneut drucken": "Ristampa", "Gerät": "Dispositivo", "Ausblenden": "Nascondi", "Einblenden": "Mostra", "Jetzt drucken": "Stampa ora", "Abbrechen": "Annulla", "Aufs Label:": "Sull'etichetta:", "Entitäts-ID": "ID entità", "QR-Code": "Codice QR", "Eine Namensänderung hier benennt das Gerät in Home Assistant um.": "Modificare il nome qui rinomina il dispositivo in Home Assistant.", "Abweichender Text nur fürs Label (leer = wie oben):": "Testo diverso solo per l'etichetta (vuoto = come sopra):", "– kein Bereich –": "– nessuna area –", "nur Standardname – gegebenenfalls umbenennen": "solo nome predefinito – rinomina se serve", "Keine neuen Geräte.": "Nessun nuovo dispositivo.", "Noch keine gedruckten Geräte.": "Ancora nessun dispositivo stampato.", "Keine ausgeblendeten Geräte.": "Nessun dispositivo nascosto.", "Keine Treffer.": "Nessun risultato.", "Suchbegriff eingeben.": "Inserisci un termine di ricerca.", "Suchen": "Cerca", "10 weitere anzeigen": "Mostra altri 10", "Status prüfen": "Verifica stato", "Die Warteschlange ist leer.": "La coda è vuota.", "Warteschlange leeren": "Svuota coda", "Nr.": "N.", "Inhalt": "Contenuto", "Status": "Stato", "Zeit": "Ora", "Erneut": "Riprova", "Löschen": "Elimina", "wartet": "in attesa", "druckt": "in stampa", "fertig": "fatto", "Fehler": "errore", "Schriftart": "Carattere", "Ausrichtung": "Orientamento", "Standardmäßig aufs Label": "Sull'etichetta per impostazione predefinita", "Schneiden und Band": "Taglio e nastro", "Allgemein": "Generale", "Automatisch abschneiden": "Taglia automaticamente", "Halbschnitt (Trägerband bleibt ganz)": "Mezzo taglio (supporto intatto)", "Kettendruck (Band sparen, letztes Label nicht abschneiden)": "Stampa a catena (risparmia nastro, ultima etichetta non tagliata)", "Rand vorn und hinten (mm)": "Margine davanti e dietro (mm)", "Kopien pro Druck": "Copie per stampa", "Zusätzlicher Rand hinten zum Zentrieren (mm)": "Margine posteriore aggiuntivo per centrare (mm)", "Der Drucker lässt vorne immer etwas Band frei (Abstand Druckkopf–Messer). Den gleichen Wert hier eintragen, dann sitzt der Inhalt mittig.": "La stampante lascia sempre un po' di nastro vuoto davanti (testina – lama). Inserisci qui lo stesso valore per centrare il contenuto.", "Bei neuen Geräten nachfragen": "Chiedi per nuovi dispositivi", "In der Seitenleiste anzeigen": "Mostra nella barra laterale", "So sieht das Label aus (12-mm-Band, Beispiel):": "Ecco come appare l'etichetta (nastro da 12 mm, esempio):", "Horizontal (Text entlang des Bands)": "Orizzontale (testo lungo il nastro)", "Vertikal (Text quer zum Band)": "Verticale (testo di traverso al nastro)", "Bis zu drei Zeilen freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Fino a tre righe di testo libero, con codice QR opzionale (ad es. un indirizzo web o un codice Wi-Fi).", "Zeile 1": "Riga 1", "Zeile 2": "Riga 2", "Zeile 3": "Riga 3", "QR-Code dazu": "Aggiungi codice QR", "QR-Inhalt": "Contenuto QR", "Vorschau": "Anteprima", "Drucken": "Stampa", "Zuletzt gedruckt": "Stampati di recente", "Auswahl aufheben": "Annulla selezione", "Alle auswählen": "Seleziona tutto", "Lade Einstellungen ...": "Caricamento impostazioni ...", "Gespeichert.": "Salvato.", "Prüfe Drucker ...": "Verifica stampante ...", "Drucker": "Stampante", "Name oder Bereich, z. B. Küche": "Nome o area, ad es. cucina", "Bitte Text oder QR-Inhalt eingeben.": "Inserisci testo o contenuto QR.", "Mindestens ein Feld muss aktiv bleiben.": "Almeno un campo deve restare attivo.", "Bitte mindestens ein Feld auswählen.": "Seleziona almeno un campo.", "Erneut in die Warteschlange gestellt.": "Rimesso in coda.", "Ausgeblendet. Zu finden unter „Ausgeblendet“.": "Nascosto. Lo trovi in «Nascosti».", "Wieder eingeblendet.": "Mostrato di nuovo.", "Alle offenen Aufträge aus der Warteschlange löschen?": "Eliminare tutti i lavori in attesa dalla coda?", "Sprache": "Lingua", "Automatisch (Home Assistant)": "Automatico (Home Assistant)", "Name hier ändern = Umbenennung in Home Assistant; nur fürs Label ändern geht im Druckdialog oder unter „Eigenes Label“.": "Modificare il nome qui lo rinomina in Home Assistant; solo per l'etichetta, usa la finestra di stampa o «Etichetta libera».", "⟳ Status prüfen": "⟳ Verifica stato", "Adresse im QR-Code": "Indirizzo nel codice QR", "Eigene Adresse": "Indirizzo personalizzato", "Vorgefüllt mit der externen Adresse von Home Assistant.": "Precompilato con l'indirizzo esterno di Home Assistant.", "Erneut versuchen": "Riprova", "Kabellabel": "Etichetta per cavi", "Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt.": "Bandiera: testo alle due estremità, il centro avvolge il cavo e le estremità si incollano. Avvolgente: testo ripetuto, l'etichetta si avvolge intorno al cavo.", "Text": "Testo", "Kabeldurchmesser (mm)": "Diametro del cavo (mm)", "Art": "Tipo", "Fahne": "Bandiera", "Umwickeln": "Avvolgente", "Bitte Text fürs Kabellabel eingeben.": "Inserisci il testo per l'etichetta del cavo.", "Maximale Labellänge (mm)": "Lunghezza massima etichetta (mm)", "leer = ohne Begrenzung": "vuoto = nessun limite", "Leer lassen = Labels wie bisher. Mit Zahl wird der Inhalt verkleinert, bis das Label samt Rändern höchstens so lang ist.": "Vuoto = etichette come prima. Con un numero, il contenuto viene ridotto finché l'etichetta, margini inclusi, non supera quella lunghezza.", "Senkrecht (Buchstaben untereinander)": "Impilato (lettere una sotto l'altra)", "Alle Optionen ▾": "Tutte le opzioni ▾", "Optionen ausblenden ▴": "Nascondi opzioni ▴", "Aufs Label": "Sull'etichetta", "Schrift und Ausrichtung": "Carattere e orientamento", "Mit diesen Optionen drucken": "Stampa con queste opzioni", "Vorbelegt mit den Einstellungen. Gilt nur für diesen Druck.": "Precompilato con le impostazioni. Vale solo per questa stampa.", "Speichern": "Salva", "Ungespeicherte Änderungen": "Modifiche non salvate", "Änderungen wurden übernommen.": "Le modifiche sono state applicate.", "Ungespeicherte Änderungen verwerfen?": "Scartare le modifiche non salvate?", "Standard wie früher (keine eigene Schrift gewählt)": "Predefinito come prima (nessun carattere scelto)", "Änderungen sind noch nicht gespeichert – bitte „Speichern“ drücken.": "Le modifiche non sono ancora salvate – premi «Salva».", "Gedruckt am": "Stampato il", "Textfeld leer = wird so gedruckt, wie es grau darin steht.": "Campo vuoto = stampato come mostrato in grigio.", "Neue Geräte sofort automatisch drucken": "Stampa subito automaticamente i nuovi dispositivi", "Achtung: Dann wird für jedes neue Gerät sofort und ohne Nachfrage ein Label gedruckt. Nur einschalten, wenn dir das klar ist – sonst kostet es viel Band.": "Attenzione: verrà stampata subito e senza chiedere un'etichetta per ogni nuovo dispositivo. Attivala solo se ne sei consapevole, altrimenti consuma molto nastro.", "Drucker an diesem Browser (USB)": "Stampante su questo browser (USB)", "Über diesen Browser per USB drucken": "Stampa via USB da questo browser", "Drucker auswählen …": "Scegli stampante …", "Noch kein Drucker freigegeben.": "Nessuna stampante ancora autorizzata.", "Gilt nur für diesen Browser. Gedruckt wird nur, solange die P-Toucher-Seite offen ist. Automationen und das automatische Drucken neuer Geräte nutzen weiter den Drucker in Home Assistant.": "Vale solo per questo browser. Si stampa solo finché la pagina P-Toucher è aperta. Le automazioni e la stampa automatica dei nuovi dispositivi continuano a usare la stampante di Home Assistant.", "Beim P-Touch muss „Editor Lite“ aus sein. Unter Windows kann der Brother-Druckertreiber den Drucker belegen.": "Sulla P-Touch «Editor Lite» deve essere spento. Su Windows il driver della stampante Brother può occupare la stampante.", "Dieser Browser kann nicht per USB drucken (nur Chrome oder Edge, über HTTPS).": "Questo browser non può stampare via USB (solo Chrome o Edge, tramite HTTPS).", "Kein Drucker ausgewählt.": "Nessuna stampante scelta.", "Drucker in Home Assistant": "Stampante in Home Assistant", "Geräteseite öffnen": "Apri pagina del dispositivo", "Dort stehen die Knöpfe, Schalter und Sensoren des Druckers, z. B. Status, Bandbreite und Warteschlange.": "Lì ci sono pulsanti, interruttori e sensori della stampante, ad es. stato, larghezza del nastro e coda.", "Bei der Einrichtung wurde „USB am Webbrowser“ gewählt: P-Toucher druckt immer über einen Browser, in dem diese Seite offen ist – auch Aufträge aus Automationen.": "Durante la configurazione è stato scelto «USB sul browser web»: P-Toucher stampa sempre tramite un browser con questa pagina aperta, anche i lavori delle automazioni.", "Für den Drucker am Browser ist noch kein Drucker freigegeben – Einstellungen → „Drucker auswählen …“, oder beim ersten Druck auswählen.": "Nessuna stampante è ancora autorizzata per la stampante del browser – Impostazioni → «Scegli stampante …», oppure sceglila alla prima stampa.", "Drucken über den Browser geht nur über HTTPS – diese Seite ist gerade über http:// geöffnet.": "La stampa dal browser funziona solo via HTTPS – questa pagina è aperta via http://.", "Geräte suchen": "Cerca dispositivi", "Schmal (Standard)": "Stretto (predefinito)", "DejaVu Sans (breit)": "DejaVu Sans (largo)", "Das Gerät aus der Benachrichtigung wurde nicht gefunden.": "Il dispositivo della notifica non è stato trovato.", "Mit ▲ ▼ die Reihenfolge der Zeilen festlegen. Der QR-Code steht immer am Ende.": "Usa ▲ ▼ per stabilire l'ordine delle righe. Il codice QR è sempre alla fine.", "Nach oben": "Su", "Nach unten": "Giù", "Standarddrucker": "Stampante predefinita", "„Jetzt drucken“, Benachrichtigungen, automatisches Drucken und Automationen ohne Angabe nutzen den Standarddrucker. Im Druckdialog unter „Alle Optionen“ lässt sich ein anderer wählen.": "«Stampa ora», le notifiche, la stampa automatica e le automazioni senza stampante indicata usano la stampante predefinita. Un'altra si può scegliere nella finestra di stampa in «Tutte le opzioni».", "Drucker am Browser nicht eingesteckt.": "Stampante del browser non collegata.", "Drucker neu auswählen …": "Scegli un'altra stampante …", "Entweder ganzer Schnitt oder Halbschnitt – nur eins von beiden. Kettendruck geht mit beidem.": "O taglio completo o mezzo taglio: solo uno dei due. La stampa a catena funziona con entrambi.", "Nachfrage aufs Handy mit Knopf „Drucken“ an:": "Chiedi sul telefono, con un pulsante «Stampa», su:", "Kein Handy mit der Home-Assistant-App gefunden.": "Nessun telefono con l'app Home Assistant trovato.", "Ohne Auswahl kommt die Nachfrage nur in Home Assistant unter Benachrichtigungen, dort ohne Knopf, mit Link zum Druckdialog.": "Senza selezione, la domanda compare solo nelle notifiche di Home Assistant, senza pulsante ma con un link alla finestra di stampa.", "Entweder nachfragen oder sofort drucken – nur eins von beiden.": "O chiedere o stampare subito: solo una delle due.", "Label-Inhalt": "Contenuto dell'etichetta", "Aussehen": "Aspetto", "Schnitt": "Taglio", "Band und Ränder": "Nastro e margini", "Gerät, Entität, Bereich, Hersteller oder Modell – z. B. Küche": "Dispositivo, entità, area, produttore o modello – ad es. cucina", "Gerätename": "Nome dispositivo", "Entitäten": "Entità", "Aufräumen": "Pulizia", "Was wann von selbst aus den Listen verschwindet. 0 = nie.": "Cosa sparisce da solo dagli elenchi e quando. 0 = mai.", "Neue Geräte wandern nach … Stunden nach „Ausgeblendet“": "I nuovi dispositivi passano a «Nascosti» dopo … ore", "Ausgeblendete werden nach … Tagen gelöscht": "I nascosti vengono eliminati dopo … giorni", "Gedruckte werden nach … Tagen gelöscht": "Gli stampati vengono eliminati dopo … giorni", "Offene Druckaufträge werden nach … Tagen gelöscht": "I lavori in sospeso vengono eliminati dopo … giorni", "Gelöscht wird nur aus den P-Toucher-Listen, die Geräte in Home Assistant bleiben.": "Vengono puliti solo gli elenchi di P-Toucher, i dispositivi restano in Home Assistant.", "Bei jedem neuen Gerät in Home Assistant fragt P-Toucher, ob ein Label gedruckt werden soll – auf den ausgewählten Handys mit Knopf „Drucken“, sonst in den Benachrichtigungen.": "Per ogni nuovo dispositivo in Home Assistant, P-Toucher chiede se stampare un'etichetta – sui telefoni scelti con un pulsante «Stampa», altrimenti nelle notifiche.", "Jedes neue Gerät druckt sofort ohne Nachfrage ein Label auf dem Standarddrucker.": "Ogni nuovo dispositivo stampa subito un'etichetta sulla stampante predefinita, senza chiedere.", "Nach jedem Label schneidet der Drucker das Band komplett ab.": "La stampante taglia completamente il nastro dopo ogni etichetta.", "Nur das Label wird durchgeschnitten, das Trägerband bleibt ganz – die Labels hängen als Streifen zusammen und lassen sich leicht abziehen.": "Viene tagliata solo l'etichetta, il supporto resta intero – le etichette restano unite in striscia e si staccano facilmente.", "Nach dem letzten Label kein Vorschub und kein Schnitt. Spart Band beim nächsten Druck, das letzte Label kommt aber erst mit dem nächsten Druck heraus.": "Nessun avanzamento né taglio dopo l'ultima etichetta. Risparmia nastro, ma l'ultima etichetta esce solo con la stampa successiva.", "Leerer Rand vor und hinter dem Inhalt des Labels.": "Margine vuoto prima e dopo il contenuto dell'etichetta.", "Extra Rand am Ende, damit der Inhalt mittig sitzt – der Drucker lässt vorne immer etwas Band frei.": "Margine extra alla fine per centrare il contenuto – la stampante lascia sempre un po' di nastro vuoto davanti.", "Wie oft jedes Label gedruckt wird.": "Quante volte viene stampata ogni etichetta.", "Welche Adresse im QR-Code steht. Er öffnet die Geräteseite in Home Assistant.": "Quale indirizzo va nel codice QR. Apre la pagina del dispositivo in Home Assistant.", "Richtung des Textes auf dem Band.": "Direzione del testo sul nastro.", "Auf diesem Drucker landen „Jetzt drucken“, Benachrichtigungen und Automationen ohne Druckerangabe.": "«Stampa ora», le notifiche e le automazioni senza stampante indicata vanno su questa stampante.", "Sprache der P-Toucher-Seite, der Benachrichtigungen und der Einrichtung.": "Lingua della pagina P-Toucher, delle notifiche e della configurazione.", "Zeigt P-Toucher in der Seitenleiste von Home Assistant.": "Mostra P-Toucher nella barra laterale di Home Assistant.", "Neue Geräte, um die sich niemand kümmert, wandern nach dieser Zeit nach „Ausgeblendet“. 0 = nie.": "I nuovi dispositivi non gestiti passano a «Nascosti» dopo questo tempo. 0 = mai.", "Ausgeblendete Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.": "Le voci nascoste vengono eliminate dall'elenco dopo questo tempo. 0 = mai.", "Druckaufträge, die nie gedruckt wurden, verschwinden nach dieser Zeit aus der Warteschlange. 0 = nie.": "I lavori mai stampati spariscono dalla coda dopo questo tempo. 0 = mai.", "Druckt über einen P-Touch, der per USB an diesem Rechner hängt. Nur in Chrome oder Edge über HTTPS.": "Stampa tramite una P-Touch collegata via USB a questo computer. Solo Chrome o Edge via HTTPS.", "Drucker am Webbrowser – noch nicht geprüft": "Stampante sul browser – non ancora verificata", "Wie in den Einstellungen": "Come nelle impostazioni", "Die ausgewählten Labels kommen als ein Streifen in einem Durchgang heraus – das spart Band.": "Le etichette selezionate escono come un'unica striscia in un solo passaggio – si risparmia nastro.", "QR-Code (optional)": "Codice QR (facoltativo)", "z. B. Zielport, Patchfeld oder Webadresse – leer = kein QR-Code": "ad es. porta di destinazione, patch panel o indirizzo web – vuoto = nessun codice QR", "Aus der Liste entfernen": "Rimuovi dall'elenco", "Eigene Schrift hinzufügen (TTF oder OTF)": "Aggiungi un tuo font (TTF o OTF)", " · eigene Schrift": " · tuo font", "Arimo (wie Arial)": "Arimo (come Arial)", "Bebas Neue (nur Großbuchstaben)": "Bebas Neue (solo maiuscole)", "Comic Neue (wie Comic Sans)": "Comic Neue (come Comic Sans)", "Caveat (Handschrift)": "Caveat (scrittura a mano)", "Courier Prime (Schreibmaschine)": "Courier Prime (macchina da scrivere)", "DejaVu Sans schmal": "DejaVu Sans stretto", "Rahmen": "Cornice", "Ohne Rahmen": "Senza cornice", "Dünne Linie": "Linea sottile", "Dicke Linie": "Linea spessa", "Doppelte Linie": "Linea doppia", "Abgerundete Ecken": "Angoli arrotondati", "Gestrichelt": "Tratteggiata", "Gepunktet": "Punteggiata", "Nur Eckwinkel": "Solo angoli", "Druckoptionen": "Opzioni di stampa", "Gilt für „Eigenes Label“ und „Kabellabel“. Vorbelegt mit den Einstellungen.": "Vale per «Etichetta libera» ed «Etichetta per cavo». Precompilato con le impostazioni.", "Verlauf": "Cronologia", "Eigene Labels bleiben hier, bis du sie löschst.": "Le etichette libere restano qui finché non le elimini.", "Übernehmen": "Usa", "Aus dem Verlauf löschen?": "Eliminare dalla cronologia?", "Rahmen ums Label. Hier der Standard; beim einzelnen Druck lässt er sich unter den Optionen ändern.": "Cornice attorno all'etichetta. Valore predefinito; modificabile per una singola stampa nelle opzioni.", "Druckerfunktionen": "Funzioni della stampante", "Hohe Auflösung (360 dpi entlang des Bands, langsamer)": "Alta risoluzione (360 dpi lungo il nastro, più lenta)", "Spiegelschrift (z. B. für Band hinter Glas)": "Stampa speculare (ad es. nastro dietro un vetro)", "Was ein Drucker nicht kann, ist ausgegraut und wird bei ihm nicht verwendet.": "Ciò che una stampante non sa fare è in grigio e non viene usato con essa.", "Kann dieser Drucker nicht": "Questa stampante non può", "Kann keiner deiner Drucker": "Nessuna delle tue stampanti può", "Der Drucker druckt entlang des Bands doppelt so fein (360 statt 180 dpi). Schrift und QR-Code werden schärfer, der Druck dauert etwas länger.": "La stampante stampa lungo il nastro con il doppio della finezza (360 invece di 180 dpi). Testo e codice QR più nitidi, la stampa richiede un po' di più.", "Druckt alles spiegelverkehrt – für durchsichtiges Band, das von innen auf Glas geklebt wird.": "Stampa tutto a specchio – per nastro trasparente incollato all'interno di un vetro.", "Schnittstellen": "Interfacce", "Druckaufträge über MQTT annehmen": "Accetta stampe tramite MQTT", "MQTT-Thema": "Topic MQTT", "Nutzt den MQTT-Broker von Home Assistant. Andere Programme (z. B. Node-RED, ioBroker, openHAB oder ein Skript) schicken an:": "Usa il broker MQTT di Home Assistant. Altri programmi (ad es. Node-RED, ioBroker, openHAB o uno script) inviano a:", "Rückmeldung zu jedem Auftrag kommt auf": "Il riscontro di ogni stampa arriva su", "(queued, printed, error). Mit \"ref\" im Auftrag lässt sich die Rückmeldung zuordnen, mit \"options\" lassen sich Druckoptionen setzen (z. B. {\"frame\": \"round\"}).": "(queued, printed, error). Con \"ref\" nella stampa si abbina il riscontro, con \"options\" si impostano le opzioni di stampa (ad es. {\"frame\": \"round\"}).", "Andere Programme können über MQTT Labels drucken lassen. Braucht die MQTT-Integration in Home Assistant.": "Altri programmi possono stampare etichette via MQTT. Richiede l'integrazione MQTT in Home Assistant.", "Anfang aller MQTT-Themen von P-Toucher, Standard „ptoucher“.": "Prefisso di tutti i topic MQTT di P-Toucher, predefinito «ptoucher».", "Zeile 4": "Riga 4", "Zeile 5": "Riga 5", "Ab vier Zeilen wird die Schrift auf 12-mm-Band sehr klein.": "Da quattro righe in su, il testo diventa molto piccolo sul nastro da 12 mm.", "Freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Testo libero, con codice QR opzionale (ad es. un indirizzo web o un codice Wi-Fi).", "Passt nicht aufs eingelegte Band": "Non entra nel nastro inserito", "Passt nicht mehr aufs eingelegte Band": "Non c'è più spazio sul nastro inserito", "Zeile 6": "Riga 6", "Zeile 7": "Riga 7", "Zeile 8": "Riga 8", "Zeile 9": "Riga 9", "Wie viele Zeilen passen, hängt von der Bandbreite ab (jede Zeile braucht etwa 2 mm): 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Durchgestrichene Bandbreiten kann dieser Drucker nicht. Was nicht aufs eingelegte Band passt, ist ausgegraut. Ab vier Zeilen auf 12-mm-Band wird die Schrift sehr klein.": "Quante righe entrano dipende dalla larghezza del nastro (ogni riga richiede circa 2 mm): 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Le larghezze barrate non sono supportate da questa stampante. Ciò che non entra nel nastro inserito è in grigio. Da quattro righe in su, sul nastro da 12 mm il testo diventa molto piccolo.", "Band noch nicht erkannt („Status prüfen“) – bis dahin gilt 12 mm: bis 5 Zeilen.": "Nastro non ancora rilevato («Verifica stato») – nel frattempo vale 12 mm: fino a 5 righe.", "Empfohlene Zeilen:": "Righe consigliate:", "Empfehlung je Bandbreite. Mehr Zeilen gehen auch, die Schrift wird dann aber sehr klein und schwer lesbar. Ausgegraute Bandbreiten kann dieser Drucker nicht, das eingelegte Band ist hervorgehoben.": "Consiglio per larghezza del nastro. Si possono usare più righe, ma il testo diventa molto piccolo e difficile da leggere. Le larghezze in grigio non sono supportate da questa stampante; il nastro inserito è evidenziato.", "Mehr Zeilen als für dieses Band empfohlen – die Schrift wird sehr klein.": "Più righe di quelle consigliate per questo nastro – il testo sarà molto piccolo.", "Empfohlene Zeilen je Bandbreite: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (nur größere Geräte). Bis zu 12 Zeilen gehen immer, auf schmalem Band wird die Schrift dann aber sehr klein und schwer lesbar.": "Righe consigliate per larghezza del nastro: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (solo dispositivi più grandi). Fino a 12 righe sono sempre possibili, ma su nastro stretto il testo diventa molto piccolo e difficile da leggere.", "Weitere Zeilen (freier Text)": "Altre righe (testo libero)", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen.": "Le righe spuntate con testo vanno sotto le altre.", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen – bei mehreren Geräten auf jedes Label.": "Le righe spuntate con testo vanno sotto le altre – con più dispositivi, su ogni etichetta.", "Zeile 10": "Riga 10", "Zeile 11": "Riga 11", "Zeile 12": "Riga 12", "– „Alle Optionen“ zeigt und ändert sie.": "– «Tutte le opzioni» le mostra e le modifica.", "Auf Standard zurücksetzen": "Ripristina i predefiniti", "Vorbelegt mit den Optionen vom letzten Druck. Gilt nur für diesen Druck.": "Precompilato con le opzioni dell'ultima stampa. Vale solo per questa stampa.", "Eigener Text …": "Testo libero …", "1 Entität": "1 entità", "Invertiert (weiße Schrift auf schwarzem Grund)": "Invertito (testo bianco su sfondo nero)", "Alle Einstellungen auf Werkszustand zurücksetzen": "Ripristina tutte le impostazioni di fabbrica", "Drucker und Standarddrucker bleiben erhalten, ebenso Verlauf und Warteschlange.": "Stampanti e stampante predefinita restano, così come cronologia e coda.", "Wirklich alle Einstellungen auf Werkszustand zurücksetzen? Drucker, Verlauf und Warteschlange bleiben erhalten.": "Ripristinare davvero tutte le impostazioni di fabbrica? Stampanti, cronologia e coda restano.", "Einstellungen auf Werkszustand zurückgesetzt.": "Impostazioni di fabbrica ripristinate.", "Bild und Anordnung": "Immagine e disposizione", "Bild": "Immagine", "Kein Bild": "Nessuna immagine", "Bild hochladen …": "Carica immagine …", "Icon wählen …": "Scegli icona …", "Lage des Bildes": "Posizione dell'immagine", "Lage des QR-Codes": "Posizione del codice QR", "Automatisch": "Automatico", "Links (davor)": "Sinistra (prima)", "Rechts (dahinter)": "Destra (dopo)", "Oben (darüber)": "Sopra", "Unten (darunter)": "Sotto", "Bibliothek (hochgeladene Bilder und gewählte Icons):": "Libreria (immagini caricate e icone scelte):", "Bild aus der Bibliothek löschen?": "Eliminare l'immagine dalla libreria?", "Automatisch ausschalten": "Spegnimento automatico", "Nie": "Mai", "10 Minuten": "10 minuti", "20 Minuten": "20 minuti", "30 Minuten": "30 minuti", "40 Minuten": "40 minuti", "50 Minuten": "50 minuti", "1 Stunde": "1 ora", "Am Netzteil oder USB": "Con alimentatore o USB", "Mit Akku": "A batteria", "Vom Drucker lesen": "Leggi dalla stampante", "Am Drucker speichern": "Salva sulla stampante", "Der Drucker muss eingeschaltet sein. Gespeichert wird die Zeit im Drucker selbst. Brother beschreibt diese Einstellung nicht offiziell; getestet ist sie nur mit dem PT-P710BT.": "La stampante deve essere accesa. Il tempo viene salvato nella stampante stessa. Brother non documenta ufficialmente questa impostazione; è stata testata solo con la PT-P710BT.", "Geht nur bei Druckern am Home-Assistant-Server.": "Possibile solo per stampanti sul server Home Assistant.", "Für dieses Modell noch nicht möglich.": "Non ancora possibile per questo modello.", "Wird gelesen …": "Lettura …", "Wird gespeichert …": "Salvataggio …", "Gespeichert und geprüft.": "Salvato e verificato.", "Der Drucker meldet andere Werte zurück.": "La stampante restituisce valori diversi.", "Läuft über die USB-Verbindung dieses Browsers; der Drucker muss hier eingesteckt sein.": "Passa per la connessione USB di questo browser; la stampante deve essere collegata qui.", "Drucker am Browser nicht ausgewählt oder nicht eingesteckt": "Stampante del browser non selezionata o non collegata", "Drucker antwortet nicht": "La stampante non risponde", "Ungültige Abschaltzeit": "Tempo di spegnimento non valido", "Standard aus den Einstellungen übernehmen": "Usa i valori predefiniti delle impostazioni", "Drucker am Browser nicht eingesteckt oder nicht freigegeben": "Stampante del browser non collegata o non consentita", "Bitte oben einen anderen Drucker wählen.": "Scegli un'altra stampante qui sopra.", "Unter „Alle Optionen“ einen anderen Drucker wählen.": "Scegli un'altra stampante in «Tutte le opzioni».", "Bitte den Drucker einschalten oder einstecken.": "Accendi o collega la stampante.", "nicht erreichbar": "non raggiungibile", "Drucken …": "Stampa …", "Ziel: Gerät und Port": "Destinazione: dispositivo e porta", "Gerät suchen": "Cerca dispositivo", "Name, Bereich oder Integration – z. B. Fritz, UniFi, Switch Flur": "Nome, area o integrazione – p. es. Fritz, UniFi, switch corridoio", "Gewählt:": "Selezionato:", "Entfernen": "Rimuovi", "Port": "Porta", "– kein Port –": "– nessuna porta –", "Eigene Angabe …": "Voce libera …", "z. B. 5 oder LAN 2": "p. es. 5 o LAN 2", "Sonstige": "Altri", "Optional: So steht auf dem Kabellabel auch, wohin das Kabel führt – etwa „Switch Flur · Port 5“ beim Netzwerkkabel oder „Steckdose Küche“ beim Stromkabel. Das Ziel wird hinter den Text gesetzt.": "Facoltativo: così l'etichetta indica dove va il cavo – p. es. «Switch corridoio · Port 5» per un cavo di rete o «Presa cucina» per un cavo di alimentazione. La destinazione viene aggiunta dopo il testo.", "Weitere Zeilen (5 bis 12)": "Altre righe (da 5 a 12)", "Anderes Gerät": "Altro dispositivo", "Ziel: Gerät, Port und QR-Code": "Destinazione: dispositivo, porta e codice QR", "Kein QR-Code": "Nessun codice QR", "Link zur Geräteseite des Ziels": "Link alla pagina del dispositivo di destinazione", "Eigener Inhalt …": "Contenuto libero …", "z. B. Zielport, Patchfeld oder Webadresse": "p. es. porta di destinazione, patch panel o indirizzo web", "Der QR-Code öffnet die Seite des Geräts in Home Assistant – wie bei den Gerätelabels.": "Il codice QR apre la pagina del dispositivo in Home Assistant, come sulle etichette dei dispositivi.", "Link zum Ziel in Home Assistant": "Link alla destinazione in Home Assistant", "Der QR-Code öffnet in Home Assistant den gewählten Port.": "Il codice QR apre la porta scelta in Home Assistant.", "Bitte Text, QR-Inhalt oder ein Bild eingeben.": "Inserisci testo, contenuto QR o un'immagine.", "Erst das Ziel wählen – Gerät und Port landen dann von selbst im Text. Den Text kannst du danach noch ändern.": "Scegli prima la destinazione: dispositivo e porta finiscono da soli nel testo. Poi puoi ancora modificarlo.", "Text auf dem Label": "Testo sull'etichetta", "z. B. Server oder USW Flur · Port 5": "p. es. Server o USW Corridoio · Port 5", "Selbst geändert – ein neues Ziel überschreibt den Text nicht mehr.": "Modificato a mano – una nuova destinazione non sovrascrive più il testo.", "Wird aus Ziel und Port vorbelegt.": "Precompilato da destinazione e porta.", "Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt. Aus dem Durchmesser ergibt sich die Länge.": "Bandiera: testo alle due estremità, il centro avvolge il cavo e le estremità si incollano. Avvolgere: testo ripetuto, l'etichetta si avvolge sul cavo. La lunghezza dipende dal diametro.", "Bitte Text, QR-Code oder ein Bild fürs Kabellabel angeben.": "Indica testo, codice QR o un'immagine per l'etichetta del cavo.", "Ohne Text – aufs Label kommen nur QR-Code und Bild.": "Senza testo – sull'etichetta vanno solo codice QR e immagine.", "Geräte": "Dispositivi", "📷 Geräte-QR-Code scannen": "📷 Scansiona il codice QR del dispositivo", "Geräte-QR-Code scannen": "Scansiona il codice QR del dispositivo", "Liest den QR-Code auf dem Gerät, zum Beispiel ein Gerätelabel von P-Toucher.": "Legge il codice QR sul dispositivo, ad esempio un'etichetta dispositivo di P-Toucher.", "Halte die Kamera auf den QR-Code am Gerät.": "Inquadra con la fotocamera il codice QR del dispositivo.", "Das ist kein QR-Code.": "Questo non è un codice QR.", "Dieser Browser kann keine QR-Codes lesen. Nimm die Home-Assistant-App auf dem Handy oder Chrome.": "Questo browser non legge i codici QR. Usa l'app Home Assistant sul telefono o Chrome.", "Keine Kamera verfügbar.": "Nessuna fotocamera disponibile.", "Die Kamera ließ sich nicht öffnen. Bitte den Zugriff auf die Kamera erlauben.": "Impossibile aprire la fotocamera. Consenti l'accesso alla fotocamera.", "Kein QR-Code gelesen.": "Nessun codice QR letto.", "Kein passendes Gerät gefunden. Der gelesene Inhalt steht jetzt im Suchfeld.": "Nessun dispositivo corrispondente. Il contenuto letto è ora nel campo di ricerca.", "z. B. Server oder USW Flur – neue Zeile mit der Eingabetaste": "es. Server o USW corridoio – nuova riga con Invio", "Leer lassen, dann kommt kein QR-Code aufs Label.": "Lascia vuoto per nessun codice QR sull'etichetta.", "Text löschen": "Cancella testo", "Alles zurücksetzen": "Reimposta tutto", "Alles zurückgesetzt.": "Tutto reimpostato.", "Kabellabel ganz zurücksetzen? Ziel, Text, QR-Code, Form sowie Bild und Anordnung werden geleert bzw. auf die Einstellungen zurückgesetzt.": "Reimpostare tutta l'etichetta per cavi? Destinazione, testo, codice QR, forma, immagine e disposizione vengono svuotati o riportati alle impostazioni.", "Eigenes Label ganz zurücksetzen? Alle Zeilen, QR-Code sowie Bild und Anordnung werden geleert bzw. auf die Einstellungen zurückgesetzt.": "Reimpostare tutta l'etichetta personalizzata? Tutte le righe, il codice QR, l'immagine e la disposizione vengono svuotati o riportati alle impostazioni.", "✂ Vorschub und Schnitt": "✂ Avanzamento e taglio", "Schneidet das hängende Label ab, etwa nach Kettendruck.": "Taglia l'etichetta rimasta appesa, ad es. dopo la stampa a catena.", "Vorschau …": "Anteprima …", "Gerätelabels": "Etichette dispositivi", "Eigene Labels und Kabellabel": "Etichette personalizzate e per cavi", "Noch keine eigenen Labels oder Kabellabel gedruckt.": "Nessuna etichetta personalizzata o per cavi stampata.", "Dieses Label aus der Liste löschen?": "Eliminare questa etichetta dall'elenco?", "Noch nichts gedruckt.": "Ancora niente stampato.", "nur QR-Code": "solo codice QR", "Vorschaubilder in den Listen anzeigen": "Mostra anteprime negli elenchi", "Zeigt unter „Gedruckt“ und im Verlauf eigener Labels zu jedem Label ein kleines Vorschaubild. Jedes Bild berechnet Home Assistant einmal – bei schwacher Hardware lieber ausschalten.": "Mostra una piccola anteprima di ogni etichetta negli elenchi e nella cronologia. Home Assistant calcola ogni immagine una volta – meglio disattivarlo su hardware poco potente.", "Vorschau laden": "Carica anteprime", "Expertenmodus": "Modalità esperto", "Alle Einstellungen sind sichtbar.": "Tutte le impostazioni sono visibili.", "Schnitt, Ränder, Druckerfunktionen, Abschaltzeit, Aufräumen, Schnittstellen und Werkszustand sind ausgeblendet. Sie gelten trotzdem weiter.": "Taglio, margini, funzioni della stampante, spegnimento automatico, pulizia, interfacce e ripristino di fabbrica sono nascosti. Restano comunque validi.", "Achtung: Im Expertenmodus kannst du wirklich alles einstellen – Schnitt, Ränder, Druckerfunktionen, Abschaltzeit und mehr. Falsche Werte können Band verschwenden oder Labels unbrauchbar machen. Expertenmodus einschalten?": "Attenzione: in modalità esperto puoi davvero regolare tutto. Valori errati possono sprecare nastro o rovinare le etichette. Attivare la modalità esperto?", "Ab Werk aus. Dann zeigt P-Toucher nur das Nötigste: Labels auswählen, Vorschau, Drucken. Im Expertenmodus siehst du alle Feineinstellungen.": "Disattivato di fabbrica. P-Toucher mostra solo l'essenziale: scegliere, anteprima, stampa. La modalità esperto mostra tutte le impostazioni fini.", "Für jedes Gerät in Home Assistant ein Label drucken – auch für ältere, die nicht mehr unter den neuen stehen.": "Stampa un'etichetta per qualsiasi dispositivo di Home Assistant – anche quelli più vecchi non più elencati tra i nuovi.", "Achtung: Jetzt lässt sich wirklich alles einstellen. Falsche Werte können Band verschwenden oder Labels unbrauchbar machen.": "Attenzione: ora puoi davvero regolare tutto. Valori errati possono sprecare nastro o rovinare le etichette.", "Erkannte Geräte": "Dispositivi rilevati", "Liste leeren": "Svuota elenco", "Alle erkannten Geräte ausblenden – sie lassen sich unter „Labels“ → „Ausgeblendet“ wieder einblenden": "Nascondi tutti i dispositivi rilevati – puoi mostrarli di nuovo in «Etichette» → «Nascosti»", "Beidseitig (an beiden Enden)": "Su entrambi i lati (alle due estremità)", "Höchstlänge des Labels. Ist der Inhalt länger, werden nur Text und Bilder (auch Icons) verkleinert – zuerst der Text, dann das Bild, beides im Seitenverhältnis. Der QR-Code wird nie verkleinert oder gestaucht. Leer = keine Begrenzung.": "Lunghezza massima dell’etichetta. Se il contenuto è più lungo, si riducono solo testo e immagini (anche le icone): prima il testo, poi l’immagine, mantenendo le proporzioni. Il codice QR non viene mai ridotto né schiacciato. Vuoto = nessun limite.", "Beim Kabellabel ergibt sich die Länge aus dem Kabeldurchmesser.": "Per le etichette per cavi la lunghezza deriva dal diametro del cavo.", "Interne Adresse (Standard)": "Indirizzo interno (predefinito)", "Standard": "predefinita", "Nach einem Neustart angehalten – mit „Erneut“ drucken.": "Sospeso dopo un riavvio – stampa con «Riprova».", "Gedruckte Einträge unter „Gedruckt“ – Gerätelabels, eigene Labels und Kabellabel – werden nach dieser Zeit aus der Liste gelöscht. Der Verlauf beim eigenen Label bleibt. 0 = nie.": "Le voci in «Stampati» – etichette dispositivo, etichette personalizzate ed etichette per cavi – vengono rimosse dall'elenco dopo questo tempo. La cronologia dell'etichetta personalizzata resta. 0 = mai.", "Oben und unten teilen sich die Bandhöhe mit dem Text – auf schmalem Band wird alles klein.": "Sopra e sotto condividono l'altezza del nastro con il testo – su nastro stretto tutto diventa piccolo.", "Oben und unten teilen sich die Bandhöhe mit dem Text. Neben dem QR-Code bleibt immer ein freier Rand, damit er lesbar bleibt.": "Sopra e sotto condividono l'altezza del nastro con il testo. Accanto al codice QR resta sempre un margine libero, così rimane leggibile.", "Bild sowie Lage von Bild und QR-Code gelten für eigenes Label und Kabellabel gemeinsam. Bei der Fahne wird das zweite Ende gespiegelt angeordnet.": "L'immagine e la posizione di immagine e codice QR valgono insieme per l'etichetta libera e quella per cavi. Con la bandiera, la seconda estremità è disposta a specchio.", "Ausgewählte Aufträge gelöscht.": "Lavori selezionati eliminati.", "Seitenleiste öffnen": "Apri la barra laterale"}};
const TR_SUB = {"en": [[" (Standard):", " (default):"], ["Drucker nicht erreichbar", "Printer not reachable"], ["Drucker am Webbrowser – noch nicht geprüft", "Printer on the web browser – not checked yet"], ["noch nicht geprueft", "not checked yet"], ["zuletzt erfolgreich gedruckt", "last print successful"], ["keine gueltige Statusmeldung vom Drucker", "no valid status from the printer"], ["keine gueltige Statusmeldung", "no valid status"], ["keine Fertigmeldung vom Drucker", "no completion message from the printer"], ["Druckfehler", "print error"], ["Verbindung getrennt", "connection lost"], ["erreichbar, ", "reachable, "], [" mm Band", " mm tape"], ["Modellcode", "model code"], ["Bitte oben einen anderen Drucker wählen.", "Please choose another printer above."], ["Unter „Alle Optionen“ einen anderen Drucker wählen.", "Choose another printer under “All options”."], ["Bitte den Drucker einschalten oder einstecken.", "Please switch on or plug in the printer."], ["Drucker am Browser nicht eingesteckt oder nicht freigegeben", "Printer on the browser not plugged in or not allowed"]], "fr": [[" (Standard):", " (par défaut) :"], ["Drucker nicht erreichbar", "Imprimante injoignable"], ["Drucker am Webbrowser – noch nicht geprüft", "Imprimante sur le navigateur web – pas encore vérifiée"], ["noch nicht geprueft", "pas encore vérifiée"], ["zuletzt erfolgreich gedruckt", "dernière impression réussie"], ["keine gueltige Statusmeldung vom Drucker", "aucun état valide de l'imprimante"], ["keine gueltige Statusmeldung", "aucun état valide"], ["keine Fertigmeldung vom Drucker", "pas de confirmation de fin de l'imprimante"], ["Druckfehler", "erreur d'impression"], ["Verbindung getrennt", "connexion perdue"], ["erreichbar, ", "joignable, "], [" mm Band", " mm de ruban"], ["Modellcode", "code modèle"], ["Bitte oben einen anderen Drucker wählen.", "Veuillez choisir une autre imprimante ci-dessus."], ["Unter „Alle Optionen“ einen anderen Drucker wählen.", "Choisissez une autre imprimante sous « Toutes les options »."], ["Bitte den Drucker einschalten oder einstecken.", "Veuillez allumer ou brancher l'imprimante."], ["Drucker am Browser nicht eingesteckt oder nicht freigegeben", "Imprimante du navigateur non branchée ou non autorisée"]], "es": [[" (Standard):", " (predeterminada):"], ["Drucker nicht erreichbar", "Impresora no disponible"], ["Drucker am Webbrowser – noch nicht geprüft", "Impresora en el navegador – aún no comprobada"], ["noch nicht geprueft", "aún no comprobada"], ["zuletzt erfolgreich gedruckt", "última impresión correcta"], ["keine gueltige Statusmeldung vom Drucker", "ningún estado válido de la impresora"], ["keine gueltige Statusmeldung", "ningún estado válido"], ["keine Fertigmeldung vom Drucker", "sin aviso de fin de la impresora"], ["Druckfehler", "error de impresión"], ["Verbindung getrennt", "conexión perdida"], ["erreichbar, ", "disponible, "], [" mm Band", " mm de cinta"], ["Modellcode", "código de modelo"], ["Bitte oben einen anderen Drucker wählen.", "Elige otra impresora arriba."], ["Unter „Alle Optionen“ einen anderen Drucker wählen.", "Elige otra impresora en «Todas las opciones»."], ["Bitte den Drucker einschalten oder einstecken.", "Enciende o conecta la impresora."], ["Drucker am Browser nicht eingesteckt oder nicht freigegeben", "Impresora del navegador no conectada o no permitida"]], "it": [[" (Standard):", " (predefinita):"], ["Drucker nicht erreichbar", "Stampante non raggiungibile"], ["Drucker am Webbrowser – noch nicht geprüft", "Stampante sul browser – non ancora verificata"], ["noch nicht geprueft", "non ancora verificata"], ["zuletzt erfolgreich gedruckt", "ultima stampa riuscita"], ["keine gueltige Statusmeldung vom Drucker", "nessuno stato valido dalla stampante"], ["keine gueltige Statusmeldung", "nessuno stato valido"], ["keine Fertigmeldung vom Drucker", "nessuna conferma di fine dalla stampante"], ["Druckfehler", "errore di stampa"], ["Verbindung getrennt", "connessione persa"], ["erreichbar, ", "raggiungibile, "], [" mm Band", " mm di nastro"], ["Modellcode", "codice modello"], ["Bitte oben einen anderen Drucker wählen.", "Scegli un'altra stampante qui sopra."], ["Unter „Alle Optionen“ einen anderen Drucker wählen.", "Scegli un'altra stampante in «Tutte le opzioni»."], ["Bitte den Drucker einschalten oder einstecken.", "Accendi o collega la stampante."], ["Drucker am Browser nicht eingesteckt oder nicht freigegeben", "Stampante del browser non collegata o non consentita"]]};
const TR_RE = {"en": [["^Wie beim letzten Druck \\((.*)\\) – „Alle Optionen“ zeigt und ändert sie\\.$", "As for the last print ($1) – “All options” shows and changes them."], ["^Gerätelabel \\((\\d+) neu\\)$", "Device labels ($1 new)"], ["^Kabellabel \\((\\d+)\\)$", "Cable labels ($1)"], ["^Eigene Labels \\((\\d+)\\)$", "Custom labels ($1)"], ["^Gerätelabels \\((\\d+)\\)$", "Device labels ($1)"], ["^Alle \\((\\d+)\\)$", "All ($1)"], ["^Fehlgeschlagen: (.*)$", "Failed: $1"], ["^Vorschub und Schnitt fehlgeschlagen: (.*)$", "Feed and cut failed: $1"], ["^Auftrag (\\d+): Vorschub und Schnitt ist in der Warteschlange\\.$", "Job $1: feed and cut is in the queue."], ["^Erkannt: (.*)$", "Recognised: $1"], ["^Labels \\((\\d+) offen\\)$", "Labels ($1 open)"], ["^Freigegeben: ", "Allowed: "], ["^Drucker freigegeben: ", "Printer allowed: "], ["^Drucker am Browser nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Browser printer not reachable – job $1 was not printed. Plug in the USB cable, switch the printer on and press “Retry” in the queue."], ["^Neue Geräte \\((\\d+)\\)$", "New devices ($1)"], ["^Gedruckt \\((\\d+)\\)$", "Printed ($1)"], ["^Ausgeblendet \\((\\d+)\\)$", "Hidden ($1)"], ["^Warteschlange \\((\\d+)\\)$", "Queue ($1)"], ["^Ausgewählte drucken \\((\\d+)\\)$", "Print selected ($1)"], ["^(\\d+) von (\\d+)$", "$1 of $2"], ["^Druckauftrag (\\d+) ist in der Warteschlange\\.$", "Print job $1 is in the queue."], ["^(\\d+) von (\\d+) Labels sind in der Warteschlange\\.$", "$1 of $2 labels are in the queue."], ["^(\\d+) Treffer\\.$", "$1 results."], ["^Entität: ", "Entity: "], ["^Bereich: ", "Area: "], ["^ohne Bereich$", "no area"], ["^Alle fehlgeschlagenen erneut versuchen \\((\\d+)\\)$", "Retry all failed ($1)"], ["^Ausgewählte erneut versuchen \\((\\d+)\\)$", "Retry selected ($1)"], ["^Erneut versuchen \\((\\d+)\\)$", "Retry ($1)"], ["^Standard: ", "Default: "], ["^Speichern fehlgeschlagen: ", "Saving failed: "], ["^Druckauftrag (\\d+) wurde gedruckt\\.$", "Print job $1 has been printed."], ["^Drucker nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Printer not reachable – job $1 was not printed. Switch the printer on and press “Retry” in the queue."], ["^Auftrag (\\d+) fehlgeschlagen: ", "Job $1 failed: "], ["^Ausgewählte ausblenden \\((\\d+)\\)$", "Hide selected ($1)"], ["^Ausgewählte einblenden \\((\\d+)\\)$", "Unhide selected ($1)"], ["^(\\d+) ausgeblendet\\. Zu finden unter „Ausgeblendet“\\.$", "$1 hidden. You can find them under “Hidden”."], ["^(\\d+) wieder eingeblendet\\.$", "$1 shown again."], ["^Aus der Liste löschen \\((\\d+)\\)$", "Delete from list ($1)"], ["^(\\d+) Einträge aus der Liste löschen\\? Die Geräte in Home Assistant bleiben erhalten\\.$", "Delete $1 entries from the list? The devices in Home Assistant are kept."], ["^(\\d+) aus der Liste gelöscht\\.$", "$1 deleted from the list."], ["^Schrift „(.*)“ hinzugefügt\\.$", "Font “$1” added."], ["^Entfernte Schriften zurückholen \\((\\d+)\\)$", "Bring back removed fonts ($1)"], ["^„(.*)“ löschen\\?$", "Delete “$1”?"], ["^Eingelegt: (\\d+)-mm-Band – bis (\\d+) Zeilen\\.$", "Loaded: $1 mm tape – up to $2 lines."], ["^Vorbelegt mit den Optionen vom letzten Druck \\((.*)\\)\\.$", "Prefilled with the options from the last print ($1)."], ["^Wie beim letzten Druck \\((.*)\\)$", "As for the last print ($1)"], ["^(\\d+) Entitäten$", "$1 entities"], ["^Bild konnte nicht geladen werden: (.*)$", "Image could not be loaded: $1"], ["^Fehler: (.*)$", "Error: $1"], ["^⚠ (.*) ist gerade nicht erreichbar \\((.*)\\)\\. (.*)$", "⚠ $1 is not reachable right now ($2). $3"], ["^(\\d+) Treffer – das passende Gerät antippen:$", "$1 results – tap the matching device:"], ["^(\\d+) weitere Treffer anzeigen ▾$", "Show $1 more results ▾"], ["^(\\d+) Ports$", "$1 ports"], ["^(\\d+) Geräte ausgeblendet\\. Du findest sie unter „Labels“ → „Ausgeblendet“ und kannst sie dort wieder einblenden\\.$", "$1 devices hidden. You'll find them under “Labels” → “Hidden” and can show them again there."], ["^Prüfung fehlgeschlagen: (.*)$", "Check failed: $1"], ["^Löschen fehlgeschlagen: (.*)$", "Delete failed: $1"], ["^Schrift hinzufügen fehlgeschlagen: (.*)$", "Adding font failed: $1"]], "fr": [["^Wie beim letzten Druck \\((.*)\\) – „Alle Optionen“ zeigt und ändert sie\\.$", "Comme lors de la dernière impression ($1) – « Toutes les options » les affiche et les modifie."], ["^Gerätelabel \\((\\d+) neu\\)$", "Étiquettes d'appareils ($1 nouveaux)"], ["^Erkannt: (.*)$", "Reconnu : $1"], ["^Auftrag (\\d+): Vorschub und Schnitt ist in der Warteschlange\\.$", "Tâche $1 : avance et coupe en file d'attente."], ["^Vorschub und Schnitt fehlgeschlagen: (.*)$", "Échec de l'avance et coupe : $1"], ["^Fehlgeschlagen: (.*)$", "Échec : $1"], ["^Alle \\((\\d+)\\)$", "Toutes ($1)"], ["^Gerätelabels \\((\\d+)\\)$", "Étiquettes d'appareils ($1)"], ["^Eigene Labels \\((\\d+)\\)$", "Étiquettes personnalisées ($1)"], ["^Kabellabel \\((\\d+)\\)$", "Étiquettes de câble ($1)"], ["^Labels \\((\\d+) offen\\)$", "Étiquettes ($1 en attente)"], ["^Freigegeben: ", "Autorisée : "], ["^Drucker freigegeben: ", "Imprimante autorisée : "], ["^Drucker am Browser nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Imprimante du navigateur injoignable – la tâche $1 n'a pas été imprimée. Branchez le câble USB, allumez l'imprimante et appuyez sur « Réessayer » dans la file d'attente."], ["^Neue Geräte \\((\\d+)\\)$", "Nouveaux appareils ($1)"], ["^Gedruckt \\((\\d+)\\)$", "Imprimés ($1)"], ["^Ausgeblendet \\((\\d+)\\)$", "Masqués ($1)"], ["^Warteschlange \\((\\d+)\\)$", "File d'attente ($1)"], ["^Ausgewählte drucken \\((\\d+)\\)$", "Imprimer la sélection ($1)"], ["^(\\d+) von (\\d+)$", "$1 sur $2"], ["^Druckauftrag (\\d+) ist in der Warteschlange\\.$", "La tâche $1 est dans la file d'attente."], ["^(\\d+) von (\\d+) Labels sind in der Warteschlange\\.$", "$1 étiquettes sur $2 sont dans la file d'attente."], ["^(\\d+) Treffer\\.$", "$1 résultats."], ["^Name: ", "Nom : "], ["^Entität: ", "Entité : "], ["^Bereich: ", "Pièce : "], ["^ohne Bereich$", "sans pièce"], ["^Alle fehlgeschlagenen erneut versuchen \\((\\d+)\\)$", "Réessayer toutes les tâches échouées ($1)"], ["^Ausgewählte erneut versuchen \\((\\d+)\\)$", "Réessayer la sélection ($1)"], ["^Erneut versuchen \\((\\d+)\\)$", "Réessayer ($1)"], ["^Standard: ", "Par défaut : "], ["^Speichern fehlgeschlagen: ", "Échec de l'enregistrement : "], ["^Druckauftrag (\\d+) wurde gedruckt\\.$", "La tâche $1 a été imprimée."], ["^Drucker nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Imprimante injoignable – la tâche $1 n'a pas été imprimée. Allumez l'imprimante et appuyez sur « Réessayer » dans la file d'attente."], ["^Auftrag (\\d+) fehlgeschlagen: ", "Échec de la tâche $1 : "], ["^Ausgewählte ausblenden \\((\\d+)\\)$", "Masquer la sélection ($1)"], ["^Ausgewählte einblenden \\((\\d+)\\)$", "Afficher la sélection ($1)"], ["^(\\d+) ausgeblendet\\. Zu finden unter „Ausgeblendet“\\.$", "$1 masqué(s). Visible(s) sous « Masqués »."], ["^(\\d+) wieder eingeblendet\\.$", "$1 affiché(s) à nouveau."], ["^Aus der Liste löschen \\((\\d+)\\)$", "Supprimer de la liste ($1)"], ["^(\\d+) Einträge aus der Liste löschen\\? Die Geräte in Home Assistant bleiben erhalten\\.$", "Supprimer $1 entrée(s) de la liste ? Les appareils restent dans Home Assistant."], ["^(\\d+) aus der Liste gelöscht\\.$", "$1 supprimé(s) de la liste."], ["^Schrift „(.*)“ hinzugefügt\\.$", "Police « $1 » ajoutée."], ["^Entfernte Schriften zurückholen \\((\\d+)\\)$", "Récupérer les polices retirées ($1)"], ["^„(.*)“ löschen\\?$", "Supprimer « $1 » ?"], ["^Eingelegt: (\\d+)-mm-Band – bis (\\d+) Zeilen\\.$", "Chargé : ruban de $1 mm – jusqu'à $2 lignes."], ["^Vorbelegt mit den Optionen vom letzten Druck \\((.*)\\)\\.$", "Prérempli avec les options de la dernière impression ($1)."], ["^Wie beim letzten Druck \\((.*)\\)$", "Comme lors de la dernière impression ($1)"], ["^(\\d+) Entitäten$", "$1 entités"], ["^Bild konnte nicht geladen werden: (.*)$", "Impossible de charger l'image : $1"], ["^Fehler: (.*)$", "Erreur : $1"], ["^⚠ (.*) ist gerade nicht erreichbar \\((.*)\\)\\. (.*)$", "⚠ $1 est injoignable pour le moment ($2). $3"], ["^(\\d+) Treffer – das passende Gerät antippen:$", "$1 résultats – touchez l'appareil voulu :"], ["^(\\d+) weitere Treffer anzeigen ▾$", "Afficher $1 résultats de plus ▾"], ["^(\\d+) Ports$", "$1 ports"], ["^(\\d+) Geräte ausgeblendet\\. Du findest sie unter „Labels“ → „Ausgeblendet“ und kannst sie dort wieder einblenden\\.$", "$1 appareils masqués. Vous les trouverez sous « Étiquettes » → « Masqués » et pouvez les y réafficher."], ["^Prüfung fehlgeschlagen: (.*)$", "Échec de la vérification : $1"], ["^Löschen fehlgeschlagen: (.*)$", "Échec de la suppression : $1"], ["^Schrift hinzufügen fehlgeschlagen: (.*)$", "Échec de l’ajout de la police : $1"]], "es": [["^Wie beim letzten Druck \\((.*)\\) – „Alle Optionen“ zeigt und ändert sie\\.$", "Como en la última impresión ($1) – «Todas las opciones» las muestra y cambia."], ["^Gerätelabel \\((\\d+) neu\\)$", "Etiquetas de dispositivos ($1 nuevos)"], ["^Erkannt: (.*)$", "Reconocido: $1"], ["^Auftrag (\\d+): Vorschub und Schnitt ist in der Warteschlange\\.$", "Trabajo $1: avance y corte en la cola."], ["^Vorschub und Schnitt fehlgeschlagen: (.*)$", "Error en avance y corte: $1"], ["^Fehlgeschlagen: (.*)$", "Error: $1"], ["^Alle \\((\\d+)\\)$", "Todas ($1)"], ["^Gerätelabels \\((\\d+)\\)$", "Etiquetas de dispositivos ($1)"], ["^Eigene Labels \\((\\d+)\\)$", "Etiquetas propias ($1)"], ["^Kabellabel \\((\\d+)\\)$", "Etiquetas de cable ($1)"], ["^Labels \\((\\d+) offen\\)$", "Etiquetas ($1 pendientes)"], ["^Freigegeben: ", "Permitida: "], ["^Drucker freigegeben: ", "Impresora permitida: "], ["^Drucker am Browser nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Impresora del navegador no disponible – el trabajo $1 no se imprimió. Conecta el cable USB, enciende la impresora y pulsa «Reintentar» en la cola."], ["^Neue Geräte \\((\\d+)\\)$", "Dispositivos nuevos ($1)"], ["^Gedruckt \\((\\d+)\\)$", "Impresos ($1)"], ["^Ausgeblendet \\((\\d+)\\)$", "Ocultos ($1)"], ["^Warteschlange \\((\\d+)\\)$", "Cola ($1)"], ["^Ausgewählte drucken \\((\\d+)\\)$", "Imprimir selección ($1)"], ["^(\\d+) von (\\d+)$", "$1 de $2"], ["^Druckauftrag (\\d+) ist in der Warteschlange\\.$", "El trabajo $1 está en la cola."], ["^(\\d+) von (\\d+) Labels sind in der Warteschlange\\.$", "$1 de $2 etiquetas están en la cola."], ["^(\\d+) Treffer\\.$", "$1 resultados."], ["^Name: ", "Nombre: "], ["^Entität: ", "Entidad: "], ["^Bereich: ", "Área: "], ["^ohne Bereich$", "sin área"], ["^Alle fehlgeschlagenen erneut versuchen \\((\\d+)\\)$", "Reintentar todos los fallidos ($1)"], ["^Ausgewählte erneut versuchen \\((\\d+)\\)$", "Reintentar seleccionados ($1)"], ["^Erneut versuchen \\((\\d+)\\)$", "Reintentar ($1)"], ["^Standard: ", "Por defecto: "], ["^Speichern fehlgeschlagen: ", "Error al guardar: "], ["^Druckauftrag (\\d+) wurde gedruckt\\.$", "El trabajo $1 se ha impreso."], ["^Drucker nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Impresora no disponible – el trabajo $1 no se imprimió. Enciende la impresora y pulsa «Reintentar» en la cola."], ["^Auftrag (\\d+) fehlgeschlagen: ", "Falló el trabajo $1: "], ["^Ausgewählte ausblenden \\((\\d+)\\)$", "Ocultar selección ($1)"], ["^Ausgewählte einblenden \\((\\d+)\\)$", "Mostrar selección ($1)"], ["^(\\d+) ausgeblendet\\. Zu finden unter „Ausgeblendet“\\.$", "$1 oculto(s). Los encuentras en «Ocultos»."], ["^(\\d+) wieder eingeblendet\\.$", "$1 mostrado(s) de nuevo."], ["^Aus der Liste löschen \\((\\d+)\\)$", "Eliminar de la lista ($1)"], ["^(\\d+) Einträge aus der Liste löschen\\? Die Geräte in Home Assistant bleiben erhalten\\.$", "¿Eliminar $1 entrada(s) de la lista? Los dispositivos siguen en Home Assistant."], ["^(\\d+) aus der Liste gelöscht\\.$", "$1 eliminado(s) de la lista."], ["^Schrift „(.*)“ hinzugefügt\\.$", "Fuente «$1» añadida."], ["^Entfernte Schriften zurückholen \\((\\d+)\\)$", "Recuperar fuentes quitadas ($1)"], ["^„(.*)“ löschen\\?$", "¿Eliminar «$1»?"], ["^Eingelegt: (\\d+)-mm-Band – bis (\\d+) Zeilen\\.$", "Cargada: cinta de $1 mm – hasta $2 líneas."], ["^Vorbelegt mit den Optionen vom letzten Druck \\((.*)\\)\\.$", "Rellenado con las opciones de la última impresión ($1)."], ["^Wie beim letzten Druck \\((.*)\\)$", "Como en la última impresión ($1)"], ["^(\\d+) Entitäten$", "$1 entidades"], ["^Bild konnte nicht geladen werden: (.*)$", "No se pudo cargar la imagen: $1"], ["^Fehler: (.*)$", "Error: $1"], ["^⚠ (.*) ist gerade nicht erreichbar \\((.*)\\)\\. (.*)$", "⚠ $1 no está accesible ahora mismo ($2). $3"], ["^(\\d+) Treffer – das passende Gerät antippen:$", "$1 resultados – toca el dispositivo:"], ["^(\\d+) weitere Treffer anzeigen ▾$", "Mostrar $1 resultados más ▾"], ["^(\\d+) Ports$", "$1 puertos"], ["^(\\d+) Geräte ausgeblendet\\. Du findest sie unter „Labels“ → „Ausgeblendet“ und kannst sie dort wieder einblenden\\.$", "$1 dispositivos ocultos. Los encontrarás en «Etiquetas» → «Ocultos» y puedes volver a mostrarlos allí."], ["^Prüfung fehlgeschlagen: (.*)$", "Error en la comprobación: $1"], ["^Löschen fehlgeschlagen: (.*)$", "Error al eliminar: $1"], ["^Schrift hinzufügen fehlgeschlagen: (.*)$", "Error al añadir la fuente: $1"]], "it": [["^Wie beim letzten Druck \\((.*)\\) – „Alle Optionen“ zeigt und ändert sie\\.$", "Come nell’ultima stampa ($1) – «Tutte le opzioni» le mostra e le modifica."], ["^Gerätelabel \\((\\d+) neu\\)$", "Etichette dispositivi ($1 nuovi)"], ["^Erkannt: (.*)$", "Riconosciuto: $1"], ["^Auftrag (\\d+): Vorschub und Schnitt ist in der Warteschlange\\.$", "Lavoro $1: avanzamento e taglio in coda."], ["^Vorschub und Schnitt fehlgeschlagen: (.*)$", "Avanzamento e taglio non riuscito: $1"], ["^Fehlgeschlagen: (.*)$", "Non riuscito: $1"], ["^Alle \\((\\d+)\\)$", "Tutte ($1)"], ["^Gerätelabels \\((\\d+)\\)$", "Etichette dispositivi ($1)"], ["^Eigene Labels \\((\\d+)\\)$", "Etichette personalizzate ($1)"], ["^Kabellabel \\((\\d+)\\)$", "Etichette per cavi ($1)"], ["^Labels \\((\\d+) offen\\)$", "Etichette ($1 in attesa)"], ["^Freigegeben: ", "Autorizzata: "], ["^Drucker freigegeben: ", "Stampante autorizzata: "], ["^Drucker am Browser nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Stampante del browser non raggiungibile – il lavoro $1 non è stato stampato. Collega il cavo USB, accendi la stampante e premi «Riprova» nella coda."], ["^Neue Geräte \\((\\d+)\\)$", "Nuovi dispositivi ($1)"], ["^Gedruckt \\((\\d+)\\)$", "Stampati ($1)"], ["^Ausgeblendet \\((\\d+)\\)$", "Nascosti ($1)"], ["^Warteschlange \\((\\d+)\\)$", "Coda ($1)"], ["^Ausgewählte drucken \\((\\d+)\\)$", "Stampa selezionati ($1)"], ["^(\\d+) von (\\d+)$", "$1 di $2"], ["^Druckauftrag (\\d+) ist in der Warteschlange\\.$", "Il lavoro $1 è in coda."], ["^(\\d+) von (\\d+) Labels sind in der Warteschlange\\.$", "$1 etichette su $2 sono in coda."], ["^(\\d+) Treffer\\.$", "$1 risultati."], ["^Name: ", "Nome: "], ["^Entität: ", "Entità: "], ["^Bereich: ", "Area: "], ["^ohne Bereich$", "senza area"], ["^Alle fehlgeschlagenen erneut versuchen \\((\\d+)\\)$", "Riprova tutti i falliti ($1)"], ["^Ausgewählte erneut versuchen \\((\\d+)\\)$", "Riprova selezionati ($1)"], ["^Erneut versuchen \\((\\d+)\\)$", "Riprova ($1)"], ["^Standard: ", "Predefinito: "], ["^Speichern fehlgeschlagen: ", "Salvataggio non riuscito: "], ["^Druckauftrag (\\d+) wurde gedruckt\\.$", "Il lavoro $1 è stato stampato."], ["^Drucker nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Stampante non raggiungibile – il lavoro $1 non è stato stampato. Accendi la stampante e premi «Riprova» nella coda."], ["^Auftrag (\\d+) fehlgeschlagen: ", "Lavoro $1 non riuscito: "], ["^Ausgewählte ausblenden \\((\\d+)\\)$", "Nascondi selezionati ($1)"], ["^Ausgewählte einblenden \\((\\d+)\\)$", "Mostra selezionati ($1)"], ["^(\\d+) ausgeblendet\\. Zu finden unter „Ausgeblendet“\\.$", "$1 nascosto/i. Li trovi in «Nascosti»."], ["^(\\d+) wieder eingeblendet\\.$", "$1 di nuovo visibile/i."], ["^Aus der Liste löschen \\((\\d+)\\)$", "Elimina dall'elenco ($1)"], ["^(\\d+) Einträge aus der Liste löschen\\? Die Geräte in Home Assistant bleiben erhalten\\.$", "Eliminare $1 voce/i dall'elenco? I dispositivi restano in Home Assistant."], ["^(\\d+) aus der Liste gelöscht\\.$", "$1 eliminato/i dall'elenco."], ["^Schrift „(.*)“ hinzugefügt\\.$", "Font «$1» aggiunto."], ["^Entfernte Schriften zurückholen \\((\\d+)\\)$", "Recupera i font rimossi ($1)"], ["^„(.*)“ löschen\\?$", "Eliminare «$1»?"], ["^Eingelegt: (\\d+)-mm-Band – bis (\\d+) Zeilen\\.$", "Inserito: nastro da $1 mm – fino a $2 righe."], ["^Vorbelegt mit den Optionen vom letzten Druck \\((.*)\\)\\.$", "Precompilato con le opzioni dell'ultima stampa ($1)."], ["^Wie beim letzten Druck \\((.*)\\)$", "Come nell'ultima stampa ($1)"], ["^(\\d+) Entitäten$", "$1 entità"], ["^Bild konnte nicht geladen werden: (.*)$", "Impossibile caricare l'immagine: $1"], ["^Fehler: (.*)$", "Errore: $1"], ["^⚠ (.*) ist gerade nicht erreichbar \\((.*)\\)\\. (.*)$", "⚠ $1 non è raggiungibile al momento ($2). $3"], ["^(\\d+) Treffer – das passende Gerät antippen:$", "$1 risultati – tocca il dispositivo:"], ["^(\\d+) weitere Treffer anzeigen ▾$", "Mostra altri $1 risultati ▾"], ["^(\\d+) Ports$", "$1 porte"], ["^(\\d+) Geräte ausgeblendet\\. Du findest sie unter „Labels“ → „Ausgeblendet“ und kannst sie dort wieder einblenden\\.$", "$1 dispositivi nascosti. Li trovi in «Etichette» → «Nascosti» e puoi mostrarli di nuovo lì."], ["^Prüfung fehlgeschlagen: (.*)$", "Verifica non riuscita: $1"], ["^Löschen fehlgeschlagen: (.*)$", "Eliminazione non riuscita: $1"], ["^Schrift hinzufügen fehlgeschlagen: (.*)$", "Aggiunta del font non riuscita: $1"]]};
let LANG = "de";
// Beispieltext fuer Vorschau und Schriftauswahl in der Sprache der Seite
const SAMPLE = {
  de: { name: "Küchenlampe", entity: "light.kuechenlampe", area: "Küche", integration: "MQTT", app: "Zigbee2MQTT" },
  en: { name: "Kitchen lamp", entity: "light.kitchen_lamp", area: "Kitchen", integration: "MQTT", app: "Zigbee2MQTT" },
  fr: { name: "Lampe cuisine", entity: "light.lampe_cuisine", area: "Cuisine", integration: "MQTT", app: "Zigbee2MQTT" },
  es: { name: "Lámpara cocina", entity: "light.lampara_cocina", area: "Cocina", integration: "MQTT", app: "Zigbee2MQTT" },
  it: { name: "Lampada cucina", entity: "light.lampada_cucina", area: "Cucina", integration: "MQTT", app: "Zigbee2MQTT" },
};
const FRAMES = [["none", "Ohne Rahmen"], ["thin", "Dünne Linie"], ["thick", "Dicke Linie"], ["double", "Doppelte Linie"],
  ["round", "Abgerundete Ecken"], ["dashed", "Gestrichelt"], ["dotted", "Gepunktet"], ["corners", "Nur Eckwinkel"]];
const INFO = {"ask_on_new": "Bei jedem neuen Gerät in Home Assistant fragt P-Toucher, ob ein Label gedruckt werden soll – auf den ausgewählten Handys mit Knopf „Drucken“, sonst in den Benachrichtigungen.", "auto_print": "Jedes neue Gerät druckt sofort ohne Nachfrage ein Label auf dem Standarddrucker.", "auto_cut": "Nach jedem Label schneidet der Drucker das Band komplett ab.", "half_cut": "Nur das Label wird durchgeschnitten, das Trägerband bleibt ganz – die Labels hängen als Streifen zusammen und lassen sich leicht abziehen.", "chain": "Nach dem letzten Label kein Vorschub und kein Schnitt. Spart Band beim nächsten Druck, das letzte Label kommt aber erst mit dem nächsten Druck heraus.", "margin_mm": "Leerer Rand vor und hinter dem Inhalt des Labels.", "trail_mm": "Extra Rand am Ende, damit der Inhalt mittig sitzt – der Drucker lässt vorne immer etwas Band frei.", "max_len_mm": "Höchstlänge des Labels. Ist der Inhalt länger, werden nur Text und Bilder (auch Icons) verkleinert – zuerst der Text, dann das Bild, beides im Seitenverhältnis. Der QR-Code wird nie verkleinert oder gestaucht. Leer = keine Begrenzung.", "copies": "Wie oft jedes Label gedruckt wird.", "url_mode": "Welche Adresse im QR-Code steht. Er öffnet die Geräteseite in Home Assistant.", "orientation": "Richtung des Textes auf dem Band.", "default_printer": "Auf diesem Drucker landen „Jetzt drucken“, Benachrichtigungen und Automationen ohne Druckerangabe.", "language": "Sprache der P-Toucher-Seite, der Benachrichtigungen und der Einrichtung.", "show_sidebar": "Zeigt P-Toucher in der Seitenleiste von Home Assistant.", "keep_new_h": "Neue Geräte, um die sich niemand kümmert, wandern nach dieser Zeit nach „Ausgeblendet“. 0 = nie.", "keep_hidden_d": "Ausgeblendete Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.", "keep_printed_d": "Gedruckte Einträge unter „Gedruckt“ – Gerätelabels, eigene Labels und Kabellabel – werden nach dieser Zeit aus der Liste gelöscht. Der Verlauf beim eigenen Label bleibt. 0 = nie.", "keep_queue_d": "Druckaufträge, die nie gedruckt wurden, verschwinden nach dieser Zeit aus der Warteschlange. 0 = nie.", "browser_usb": "Druckt über einen P-Touch, der per USB an diesem Rechner hängt. Nur in Chrome oder Edge über HTTPS.", "frame": "Rahmen ums Label. Hier der Standard; beim einzelnen Druck lässt er sich unter den Optionen ändern.", "high_res": "Der Drucker druckt entlang des Bands doppelt so fein (360 statt 180 dpi). Schrift und QR-Code werden schärfer, der Druck dauert etwas länger.", "mirror": "Druckt alles spiegelverkehrt – für durchsichtiges Band, das von innen auf Glas geklebt wird.", "mqtt_enabled": "Andere Programme können über MQTT Labels drucken lassen. Braucht die MQTT-Integration in Home Assistant.", "mqtt_topic": "Anfang aller MQTT-Themen von P-Toucher, Standard „ptoucher“.", "show_previews": "Zeigt unter „Gedruckt“ und im Verlauf eigener Labels zu jedem Label ein kleines Vorschaubild. Jedes Bild berechnet Home Assistant einmal – bei schwacher Hardware lieber ausschalten.", "expert_mode": "Ab Werk aus. Dann zeigt P-Toucher nur das Nötigste: Labels auswählen, Vorschau, Drucken. Im Expertenmodus siehst du alle Feineinstellungen."};
function tr(t) {
  const k = t.trim();
  const d = TR[LANG];
  if (!k || !d) return t;
  let out = t;
  if (d[k]) out = t.replace(k, d[k]);
  else for (const [re, rpl] of TR_RE[LANG] || []) { const r = new RegExp(re); if (r.test(k)) { out = t.replace(k, k.replace(r, rpl)); break; } }
  // Teiltexte, die mitten in Meldungen stehen (z. B. Druckerstatus aus Home Assistant)
  for (const [a, b] of TR_SUB[LANG] || []) if (out.includes(a)) out = out.split(a).join(b);
  return out;
}
function translateTree(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (w.nextNode()) nodes.push(w.currentNode);
  for (const n of nodes) {
    if (n.parentNode && n.parentNode.nodeName === "STYLE") continue;
    const v = tr(n.nodeValue);
    if (v !== n.nodeValue) n.nodeValue = v;
  }
  root.querySelectorAll("[placeholder],[title],[data-tip]").forEach((el) => {
    for (const a of ["placeholder", "title", "data-tip"]) if (el.hasAttribute(a)) el.setAttribute(a, tr(el.getAttribute(a)));
  });
}

// Logo von P-Toucher (logo.svg), eingebettet, damit es ohne eigenen Pfad und ohne Neustart angezeigt wird
const LOGO = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiI+IDxkZWZzPiA8bGluZWFyR3JhZGllbnQgaWQ9ImJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+IDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmOWE1MiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2U4NTkxZiIvPiA8L2xpbmVhckdyYWRpZW50PiA8bGluZWFyR3JhZGllbnQgaWQ9ImJvZHkiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj4gPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjM2EzZjRiIi8+PHN0b3Agb2Zmc2V0PSIwLjU1IiBzdG9wLWNvbG9yPSIjMWQyMDI4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMTIxNDE5Ii8+IDwvbGluZWFyR3JhZGllbnQ+IDxsaW5lYXJHcmFkaWVudCBpZD0iY2FwIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+IDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzJjMzEzYyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzFhMWQyNCIvPiA8L2xpbmVhckdyYWRpZW50PiA8cmFkaWFsR3JhZGllbnQgaWQ9InJvbGwiIGN4PSIwLjUiIGN5PSIwLjUiIHI9IjAuNSI+IDxzdG9wIG9mZnNldD0iMC4zNSIgc3RvcC1jb2xvcj0iI2ZmZjZkMyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2YxZGQ4ZSIvPiA8L3JhZGlhbEdyYWRpZW50PiA8Y2xpcFBhdGggaWQ9IndjIj48cmVjdCB4PSIxNjYiIHk9IjIwNiIgd2lkdGg9IjE5OCIgaGVpZ2h0PSIxNDYiIHJ4PSIyNCIvPjwvY2xpcFBhdGg+IDwvZGVmcz4gPHJlY3QgeD0iMTYiIHk9IjE2IiB3aWR0aD0iNDgwIiBoZWlnaHQ9IjQ4MCIgcng9IjExMCIgZmlsbD0idXJsKCNiZykiLz4gPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTI0IDYpIj4gPHBhdGggZD0iTTM4OCAyMzQgQyA0MzYgMjMwLCA0NzAgMjU2LCA0NjYgMjk4IEMgNDYyIDMzNiwgNDE4IDM0MCwgNDE4IDM3MiBDIDQxOCA0MDAsIDQ1MCA0MTAsIDQ2OCA0MDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjFiOCIgc3Ryb2tlLXdpZHRoPSIyMCIvPiA8cGF0aCBkPSJNNDA0IDIzMyBDIDQzNiAyMzAsIDQ3MCAyNTYsIDQ2NiAyOTggQyA0NjIgMzM2LCA0MTggMzQwLCA0MTggMzcyIEMgNDE4IDQwMCwgNDUwIDQxMCwgNDY4IDQwMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWQyMDI4IiBzdHJva2Utd2lkdGg9IjUiIHN0cm9rZS1kYXNoYXJyYXk9IjExIDkiIG9wYWNpdHk9Ii43NSIvPiA8cmVjdCB4PSIxMzAiIHk9IjExMiIgd2lkdGg9IjI3MCIgaGVpZ2h0PSIyNzQiIHJ4PSI3MCIgZmlsbD0idXJsKCNib2R5KSIvPiA8cGF0aCBkPSJNMjAwIDExMiBMMzMwIDExMiBRNDAwIDExMiA0MDAgMTcwIEw0MDAgMTc2IEwxMzAgMTc2IEwxMzAgMTcwIFExMzAgMTEyIDIwMCAxMTIgWiIgZmlsbD0idXJsKCNjYXApIi8+IDxwYXRoIGQ9Ik0xMzYgMTc2IEwzOTQgMTc2IiBzdHJva2U9IiMwYjBjMTAiIHN0cm9rZS13aWR0aD0iNCIgb3BhY2l0eT0iLjciLz4gPHBhdGggZD0iTTE1MCAxOTYgUTE1MCAxMzIgMjE0IDEyOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgb3BhY2l0eT0iLjE4Ii8+IDxjaXJjbGUgY3g9IjM1MiIgY3k9IjE0NiIgcj0iNyIgZmlsbD0iIzNlZTZhNCIvPiA8Y2lyY2xlIGN4PSIzNTIiIGN5PSIxNDYiIHI9IjE0IiBmaWxsPSIjM2VlNmE0IiBvcGFjaXR5PSIuMTgiLz4gPHJlY3QgeD0iMzg4IiB5PSIyMjAiIHdpZHRoPSIyMiIgaGVpZ2h0PSIyOCIgcng9IjYiIGZpbGw9IiMwNzA4MGIiLz4gPHJlY3QgeD0iMTY2IiB5PSIyMDYiIHdpZHRoPSIxOTgiIGhlaWdodD0iMTQ2IiByeD0iMjQiIGZpbGw9IiMwNzA4MGIiLz4gPGcgY2xpcC1wYXRoPSJ1cmwoI3djKSI+IDxwYXRoIGQ9Ik0xODIgMjIwIEwzMzggMjIwIFEzNTAgMjIwIDM1MCAyMzIgTDM1MCAzMjYgUTM1MCAzMzggMzM4IDMzOCBMMTk4IDMzOCBMMTgyIDMyMiBaIiBmaWxsPSIjMmEyZTM4Ii8+IDxjaXJjbGUgY3g9IjIzOCIgY3k9IjI3OCIgcj0iNDQiIGZpbGw9InVybCgjcm9sbCkiLz4gPGNpcmNsZSBjeD0iMjM4IiBjeT0iMjc4IiByPSI0NCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTZjZjc3IiBzdHJva2Utd2lkdGg9IjIiLz4gPGNpcmNsZSBjeD0iMjM4IiBjeT0iMjc4IiByPSIzMSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTZjZjc3IiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9Ii43Ii8+IDxjaXJjbGUgY3g9IjIzOCIgY3k9IjI3OCIgcj0iMTQiIGZpbGw9IiMyYTJlMzgiLz4gPGNpcmNsZSBjeD0iMzE2IiBjeT0iMjUyIiByPSIxNSIgZmlsbD0iIzBlMTExNyIvPiA8Y2lyY2xlIGN4PSIzMTYiIGN5PSIyNTIiIHI9IjUiIGZpbGw9IiM1YTYzNzciLz4gPHBhdGggZD0iTTIzOCAyMzQgTDM3MCAyMzQiIHN0cm9rZT0iI2ZmZjFiOCIgc3Ryb2tlLXdpZHRoPSI3Ii8+IDxyZWN0IHg9IjI5MCIgeT0iMjkyIiB3aWR0aD0iNDgiIGhlaWdodD0iMzYiIHJ4PSI0IiBmaWxsPSIjZmZjZjNmIi8+IDxwYXRoIGQ9Ik0xNjYgMjA2IEwyMjQgMjA2IEwxNzggMzUyIEwxNjYgMzUyIFoiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9Ii4wOCIvPiA8L2c+IDwvZz4gPC9zdmc+";

class PtouchLabelPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._initTips();
    // USB-Drucker ein- oder ausgesteckt: Hinweis „nicht erreichbar“ sofort anpassen
    if (navigator.usb) {
      const upd = () => { if (this._usbName !== undefined) this._usbInfo(); };
      navigator.usb.addEventListener("connect", upd);
      navigator.usb.addEventListener("disconnect", upd);
    }
    this._tab = "new";
    this._data = { new: [], printed: [], hidden: [], queue: [], printer: {}, default_fields: ["name", "area", "qr"] };
    this._search = [];
    this._query = "";
    this._open = null; // Geraet mit offenen Druckoptionen
    this._newLimit = 10;
    this._msg = "";
    this._loaded = false;
    this._cfg = null;      // Einstellungen + Schriften
    this._fontOpen = false;
    this._preview = "";
    this._sel = new Set();
    this._qsel = new Set();
    this._custom = { ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => ["l" + i, ""])), qrOn: false, qr: "" };
    this._cprev = "";
    this._cable = { text: "", dia: 6, kind: "flag", qr: "" };
    this._kprev = "";
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._loaded) {
      this._loaded = true;
      this._load();
      this._timer = setInterval(() => {
        const busy = this.shadowRoot.activeElement || this._open || this._sel.size || this._qsel.size;
        if (this._tab === "settings" || this._tab === "custom" || this._tab === "cable") {
          // auch hier Auftraege fuer den Drucker am Browser abholen, ohne die Seite neu zu zeichnen
          this._hass.callWS({ type: "ptoucher/data" }).then((d) => {
            // Drucker hinzugefuegt oder entfernt: Einstellungen neu laden, damit „Standarddrucker“ stimmt
            const ids = (x) => ((x && x.printers) || []).map((p) => p.id).join(",");
            const changed = ids(d) !== ids(this._data);
            this._data = d;
            if (this._usbOn()) this._usbPickup();
            if (changed && this._tab === "settings" && !Object.keys(this._draft || {}).length) this._loadSettings().then(() => this._render());
          }).catch(() => {});
          return;
        }
        if (!busy || this._tab === "queue") this._load(true);
      }, 4000);
    }
  }
  // Eigene Hinweis-Blasen fuer die ⓘ-Kreise. Die Seite wird alle paar Sekunden neu aufgebaut;
  // der eingebaute Browser-Tooltip verschwindet dabei. Die Blase haengt darum ausserhalb der Seite
  // und richtet sich nach dem Mauszeiger, nicht nach dem (ersetzten) Element.
  _initTips() {
    const show = (el) => {
      if (!this._tip) {
        this._tip = document.createElement("div");
        Object.assign(this._tip.style, { position: "fixed", zIndex: 10000, maxWidth: "320px", padding: "8px 10px", borderRadius: "8px",
          background: "rgba(33,33,33,.95)", color: "#fff", font: "13px/1.4 var(--paper-font-body1_-_font-family, sans-serif)",
          boxShadow: "0 2px 8px rgba(0,0,0,.3)", pointerEvents: "none", display: "none", whiteSpace: "normal" });
        document.body.appendChild(this._tip);
      }
      this._tip.textContent = el.getAttribute("data-tip");
      this._tip.style.display = "block";
      const b = el.getBoundingClientRect(), t = this._tip.getBoundingClientRect();
      let x = Math.min(Math.max(8, b.left + b.width / 2 - t.width / 2), window.innerWidth - t.width - 8);
      let y = b.bottom + 6;
      if (y + t.height > window.innerHeight - 8) y = b.top - t.height - 6;
      this._tip.style.left = x + "px"; this._tip.style.top = Math.max(8, y) + "px";
      this._tipText = el.getAttribute("data-tip");
    };
    const hide = () => { if (this._tip) this._tip.style.display = "none"; this._tipText = ""; };
    const tipOf = (e) => e.composedPath().find((n) => n.classList && n.classList.contains("info") && n.hasAttribute("data-tip"));
    this.shadowRoot.addEventListener("pointerover", (e) => { const el = tipOf(e); if (el) show(el); else if (e.pointerType === "mouse") hide(); });
    this.shadowRoot.addEventListener("pointerout", (e) => {
      const el = tipOf(e); if (!el) return;
      const to = e.relatedTarget; if (to && el.contains(to)) return;
      hide();
    });
    // Antippen auf dem Handy: Blase ein- und ausblenden, ohne dass der Klick weiterwirkt
    this.shadowRoot.addEventListener("click", (e) => {
      const el = tipOf(e);
      if (el) { e.preventDefault(); e.stopPropagation(); if (this._tipText === el.getAttribute("data-tip") && this._tip.style.display === "block") hide(); else show(el); }
      else hide();
    }, true);
    this.shadowRoot.addEventListener("focusin", (e) => { const el = tipOf(e); if (el) show(el); });
    this.shadowRoot.addEventListener("focusout", (e) => { if (tipOf(e)) hide(); });
    window.addEventListener("scroll", hide, true);
    this._hideTip = hide;
  }

  // Handy/schmales Fenster: Home Assistant blendet die Seitenleiste aus, das Panel muss selbst einen Menüknopf zeigen
  set narrow(v) { const ch = this._narrow !== v; this._narrow = v; if (ch && this._hass && this.shadowRoot) this._render(); }
  set panel(v) { this._panel = v; }
  // Druckdialog in breiten Tabellen (Handy): immer so breit wie der sichtbare Bereich, nicht wie die Tabelle
  _fitOpts() {
    if (!this.shadowRoot) return;
    this.shadowRoot.querySelectorAll(".optwrap").forEach((w) => {
      const c = w.closest(".card"), td = w.parentElement;
      if (!c || !td) return;
      const cs = getComputedStyle(td);
      w.style.width = Math.max(200, c.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) + "px";
    });
    // Zu lange Platzhalter kuerzen (erst das Beispiel nach " – ", dann hintere Aufzaehlung), voller Text als Tooltip
    const cv = this._phCv || (this._phCv = document.createElement("canvas").getContext("2d"));
    this.shadowRoot.querySelectorAll("input[placeholder]").forEach((i) => {
      if (!i.offsetParent || i.type === "number") return;
      const full = i.dataset.phFull || i.placeholder;
      if (!full) return;
      const cs = getComputedStyle(i);
      cv.font = cs.font;
      const room = i.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 2;
      const fits = (t) => cv.measureText(t).width <= room;
      let t = full;
      if (!fits(t) && t.includes(" – ")) t = t.split(" – ")[0];
      while (!fits(t)) {
        const m = t.replace(/ …$/, "").match(/^(.*)(, | oder | or | ou | o | e | y )[^,]*$/);
        if (!m || !m[1]) break;
        t = m[1] + " …";
      }
      i.dataset.phFull = full;
      if (t !== i.placeholder) i.placeholder = t;
      if (t !== full || !fits(t)) i.title = full; else if (i.title === full) i.removeAttribute("title");
    });
    if (!this._fitBound) { this._fitBound = () => this._fitOpts(); window.addEventListener("resize", this._fitBound); }
  }

  disconnectedCallback() {
    if (this._fitBound) { window.removeEventListener("resize", this._fitBound); this._fitBound = null; } clearInterval(this._timer); this._loaded = false; if (this._hideTip) this._hideTip(); }

  async _load(fromTimer) {
    try {
      const d = await this._hass.callWS({ type: "ptoucher/data" });
      // Regelmaessige Abfrage: nichts geaendert = nicht neu zeichnen (spart Rechenzeit, nichts springt)
      const sig = JSON.stringify(d);
      const same = fromTimer && sig === this._dataSig;
      this._dataSig = sig;
      this._data = d;
      if (same) {
        this._usbPickup();
        // noch fehlende Vorschaubilder nachladen (z. B. wenn eine Berechnung unterbrochen wurde)
        if (["printed", "hidden", "queue", "new"].includes(this._tab)) this._loadLabelPrev();
        return;
      }
      await this._openFromLink();
      if (this._usbName === undefined && (this._usbOn() || this._printers().some((x) => x.kind === "browser"))) { this._usbName = null; this._usbInfo(); }
      this._usbPickup();
    } catch (e) {
      this._msg = "Daten konnten nicht geladen werden: " + (e.message || e);
    }
    this._render();
  }

  async _watchJob(id) {
    for (let i = 0; i < 40; i++) {
      await new Promise((res) => setTimeout(res, 1500));
      let d;
      try { d = await this._hass.callWS({ type: "ptoucher/data" }); } catch (e) { return; }
      const j = (d.queue || []).find((x) => x.id === id);
      if (!j) return;
      if (j.status === "fertig" || j.status === "Fehler") {
        this._data = d;
        this._msg = j.status === "fertig" ? `Druckauftrag ${id} wurde gedruckt.`
          : ((j.error || "").includes("nicht erreichbar")
            ? `Drucker nicht erreichbar – Auftrag ${id} wurde nicht gedruckt. Drucker einschalten und in der Warteschlange „Erneut“ drücken.`
            : `Auftrag ${id} fehlgeschlagen: ${j.error}`);
        this._render();
        return;
      }
    }
  }

  // Unter den neuen Geraeten: Suche nach jedem Geraet in Home Assistant (frueher eigener Reiter „Geraete“)
  _searchHtml() {
    const newIds = new Set((this._data.new || []).map((r) => r.device_id));
    const found = (this._search || []).filter((r) => !newIds.has(r.device_id));
    return `<div class="searchsec"><div class="pfilter"><h3>Gerät suchen</h3>${this._prevChk()}</div>
        <div class="sub">Für jedes Gerät in Home Assistant ein Label drucken – auch für ältere, die nicht mehr unter den neuen stehen.</div>
        <div class="search"><input id="q" placeholder="Gerät, Entität, Bereich, Hersteller oder Modell – z. B. Küche" value="${this._esc(this._query)}"/>
        <button data-act="search" class="primary">Suchen</button></div>
        <div class="row" style="flex-wrap:wrap;gap:14px;margin:6px 0 10px">${[["device", "Gerätename"], ["entity", "Entitäten"], ["area", "Bereich"], ["maker", "Hersteller / Modell"], ["integration", "Apps und Integration"]].map(([k, l]) =>
          `<label style="white-space:nowrap"><input type="checkbox" class="scope" value="${k}" ${(this._scope || ["device", "entity", "area", "maker", "integration"]).includes(k) ? "checked" : ""}/> ${l}</label>`).join("")}</div>
        ${this._smsg ? `<div class="cmsg">${this._esc(this._smsg)}</div>` : ""}
        ${this._table(found, this._query ? "Keine Treffer." : "Suchbegriff eingeben.")}</div>`;
  }

  async _runSearch() {
    const inp = this.shadowRoot.querySelector("#q");
    this._query = inp ? inp.value : this._query;
    try {
      const scope = this._scope || ["device", "entity", "area", "maker", "integration"];
      if (!this._query.trim()) { this._search = []; this._smsg = ""; this._render(); return; }
      this._search = await this._hass.callWS({ type: "ptoucher/search", query: this._query, scope });
      this._smsg = `${this._search.length} Treffer.`;
    } catch (e) {
      this._search = [];   // sonst stehen die Treffer der vorigen Suche unter der Fehlermeldung
      this._smsg = "Suche fehlgeschlagen: " + (e.message || e);
    }
    this._render();
  }

  _lang() {
    const set = this._data && this._data.language;
    const sys = (this._hass && this._hass.config && this._hass.config.language) || "de";
    const l = String(set && set !== "auto" ? set : sys).toLowerCase().slice(0, 2);
    return ["de", "en", "fr", "es", "it"].includes(l) ? l : "en";
  }

  _en() {
    LANG = this._lang();
    return LANG !== "de";
  }

  _esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  _areas() {
    const a = Object.values(this._hass.areas || {});
    a.sort((x, y) => (x.name || "").localeCompare(y.name || "", "de"));
    return a;
  }

  _allRows() {
    return [...this._data.new, ...(this._data.printed || []), ...this._data.hidden, ...this._search];
  }

  async _save(id, quiet) {
    const root = this.shadowRoot;
    const inp = root.querySelector(`input.name[data-id="${id}"]`);
    if (!inp) return;
    const row = this._allRows().find((r) => r.device_id === id);
    const name = inp.value.trim();
    const upd = { type: "config/device_registry/update", device_id: id };
    upd.name_by_user = name && name !== row.name ? name : null;
    if ((upd.name_by_user || "") === (row.name_by_user || "")) return;
    try {
      await this._hass.callWS(upd);
      if (!quiet) this._msg = "Gespeichert.";
    } catch (e) {
      this._msg = "Speichern fehlgeschlagen: " + (e.message || e);
    }
  }

  async _print(id, extra) {
    if (id === "__sel") return this._printSelected(extra);
    await this._save(id, true);
    try {
      const r = await this._printWS({ type: "ptoucher/print", device_id: id, ...(extra || {}) });
      this._msg = `Druckauftrag ${r.job} ist in der Warteschlange.`; this._follow(r);
    } catch (e) {
      this._msg = "Druckauftrag fehlgeschlagen: " + (e.message || e);
    }
    this._open = null;
    await this._load();
    if (this._tab === "new" && (this._query || "").trim()) await this._runSearch();
  }

  async _hide(id, hidden) {
    await this._hass.callWS({ type: "ptoucher/hide", device_id: id, hidden });
    this._msg = hidden ? "Ausgeblendet. Zu finden unter „Ausgeblendet“." : "Wieder eingeblendet.";
    await this._load();
  }

  async _job(id, action) {
    const old = (this._data.queue || []).find((j) => j.id === id);
    if (action === "reprint" || (action === "retry" && old && old.via === "browser")) {
      const r = await this._hass.callWS({ type: "ptoucher/job", job_id: id, action: "reprint", via: !this._printers().length && this._usbOn() ? "browser" : "" });
      if (action === "retry") await this._hass.callWS({ type: "ptoucher/job", job_id: id, action: "delete" });
      if (r && r.job) this._follow(r, action === "reprint");
    } else {
      await this._hass.callWS({ type: "ptoucher/job", job_id: id, action });
    }
    await this._load();
  }

  // ---------- Drucker am Browser (USB) ----------
  async _openFromLink() {
    // Link aus der Benachrichtigung (?print=<Geraet>): Druckdialog fuer dieses Geraet oeffnen
    let id = "";
    try { id = new URLSearchParams(window.location.search).get("print") || ""; } catch (e) { id = ""; }
    if (!id || this._linkDone === id) return;
    this._linkDone = id;
    try { const u = new URL(window.location.href); u.searchParams.delete("print"); history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (e) { /* egal */ }
    const d = this._data || {};
    const tab = (d.new || []).some((r) => r.device_id === id) ? "new"
      : (d.printed || []).some((r) => r.device_id === id) ? "printed"
      : (d.hidden || []).some((r) => r.device_id === id) ? "hidden" : "";
    if (!tab) { this._msg = "Das Gerät aus der Benachrichtigung wurde nicht gefunden."; return; }
    this._tab = tab;
    if (tab === "new") {
      const idx = d.new.findIndex((r) => r.device_id === id);
      if (idx >= this._newLimit) this._newLimit = idx + 1;
    }
    if (!this._cfg) { try { this._cfg = await this._hass.callWS({ type: "ptoucher/settings" }); } catch (e) { /* ohne */ } }
    if (!this._images) await this._loadImages();
    this._open = id; this._initJo(); this._applyLast(id);
  }

  _fieldsOrdered(order) {
    const base = ["name", "entity", "area", "integration", "app"];
    const o = (order || []).filter((k) => base.includes(k));
    const full = [...new Set(o)].concat(base.filter((k) => !o.includes(k)));
    return full.concat(["qr"]).map((k) => FIELDS.find(([f]) => f === k));
  }

  _usbOn() {
    if (this._data && this._data.browser_printer) return true;
    try { return localStorage.getItem("ptoucher_usb") === "1"; } catch (e) { return false; }
  }

  _usbOk() { return !!(navigator.usb && window.isSecureContext); }

  // Schon mal ein Drucker freigegeben? Dann ist ein fehlender Drucker nur abgesteckt – kein Auswahldialog.
  _usbKnown(v) {
    try {
      if (v !== undefined) localStorage.setItem("ptoucher_usb_known", v ? "1" : "");
      return localStorage.getItem("ptoucher_usb_known") === "1";
    } catch (e) { return false; }
  }

  _printers() { return (this._data && this._data.printers) || []; }

  // Grund, warum ein Drucker gerade nicht erreichbar ist (leer = erreichbar oder unbekannt)
  _prnDown(p) {
    if (!p) return "";
    if (p.kind === "browser") {
      if (!this._usbOk()) return this._usbWhy();
      if (this._usbName === "") return "Drucker am Browser nicht eingesteckt oder nicht freigegeben";
      return "";
    }
    return p.ok === false ? (p.text || "nicht erreichbar") : "";
  }

  _prnHint(pid, inDialog) {
    const ps = this._printers();
    const p = ps.find((x) => x.id === pid) || ps.find((x) => x.id === (this._data && this._data.default_printer)) || ps[0];
    const why = this._prnDown(p);
    if (!why) return "";
    const others = ps.filter((x) => x.id !== p.id && !this._prnDown(x));
    const what = others.length
      ? (inDialog ? "Bitte oben einen anderen Drucker wählen." : "Unter „Alle Optionen“ einen anderen Drucker wählen.")
      : "Bitte den Drucker einschalten oder einstecken.";
    return `<div class="prndown">⚠ ${this._esc(p.name)} ist gerade nicht erreichbar (${this._esc(why)}). ${what}</div>`;
  }

  // Abschaltzeit des Druckers (nur Drucker am Home-Assistant-Server, bisher nur PT-P710BT)
  _powerHtml() {
    const ps = this._printers();
    if (!ps.length) return "";
    this._pw = this._pw || {};
    const opts = [[0, "Nie"], [1, "10 Minuten"], [2, "20 Minuten"], [3, "30 Minuten"], [4, "40 Minuten"], [5, "50 Minuten"], [6, "1 Stunde"]];
    return `<h4>Automatisch ausschalten</h4>
      ${ps.map((p0) => {
        // Drucker am Browser: Abschaltzeit direkt per USB aus diesem Browser (nur PT-P710BT)
        const p = { ...p0, power: p0.power || (p0.kind === "browser" && /PT-?P710BT/i.test(p0.name) && this._usbOk()) };
        const w = this._pw[p.id] || {};
        const dis = !p.power || w.busy || w.ac === undefined ? "disabled" : "";
        const sel = (k) => `<select data-pw="${this._esc(p.id)}" data-pwk="${k}" ${dis}>${w[k] === undefined ? `<option value="">–</option>` : ""}${opts.map(([v, l]) =>
          `<option value="${v}" ${w[k] === v ? "selected" : ""}>${l}</option>`).join("")}</select>`;
        return `<div class="pwbox ${p.power ? "" : "off"}">
          ${ps.length > 1 ? `<div class="sub"><b>${this._esc(p.name)}</b></div>` : ""}
          <label class="row">Am Netzteil oder USB ${sel("ac")}</label>
          <label class="row">Mit Akku ${sel("battery")}</label>
          ${p.power ? `<div class="more"><button data-act="pwread" data-pid="${this._esc(p.id)}" class="outline" ${w.busy ? "disabled" : ""}>Vom Drucker lesen</button>
            <button data-act="pwsave" data-pid="${this._esc(p.id)}" ${w.ac === undefined || w.busy || !w.dirty ? "disabled" : ""}>Am Drucker speichern</button>
            ${w.msg ? `<span class="sub">${this._esc(w.msg)}</span>` : ""}</div>
          <div class="sub">Der Drucker muss eingeschaltet sein. Gespeichert wird die Zeit im Drucker selbst. Brother beschreibt diese Einstellung nicht offiziell; getestet ist sie nur mit dem PT-P710BT.</div>`
          : `<div class="sub">${p.kind === "browser" && !this._usbOk() ? this._esc(this._usbWhy()) : "Für dieses Modell noch nicht möglich."}</div>`}
          ${p.power && p.kind === "browser" ? `<div class="sub">Läuft über die USB-Verbindung dieses Browsers; der Drucker muss hier eingesteckt sein.</div>` : ""}
        </div>`;
      }).join("")}`;
  }

  async _powerCall(pid, vals) {
    this._pw[pid] = { ...(this._pw[pid] || {}), busy: true, msg: vals ? "Wird gespeichert …" : "Wird gelesen …" };
    this._render();
    try {
      const prn = this._printers().find((x) => x.id === pid);
      const r = prn && prn.kind === "browser" ? await this._usbPower(vals)
        : await this._hass.callWS({ type: "ptoucher/power", printer: pid, ...(vals || {}) });
      const ok = !vals || (r.ac === vals.ac && r.battery === vals.battery);
      this._pw[pid] = { ac: r.ac, battery: r.battery, busy: false, dirty: false,
        msg: vals ? (ok ? "Gespeichert und geprüft." : "Der Drucker meldet andere Werte zurück.") : "" };
    } catch (e) {
      this._pw[pid] = { ...(this._pw[pid] || {}), busy: false, msg: "Fehler: " + (e.message || e) };
    }
    this._render();
  }

  // Bild/Icon und Lage von Bild und QR-Code; mode "jo" = Druckoptionen, "set" = Einstellungen (Standard)
  _imgCtrls(mode, v) {
    const imgs = this._images || [];
    const attr = (k) => mode.startsWith("jo") ? `class="jo" data-k="${k}"` : `data-setsel="${k}"`;
    const cur = imgs.find((x) => x.id === v.image);
    const grid = this._iconOpen === mode ? `<div class="icongrid">${Object.entries(ICONS).map(([n, [l, d]]) =>
      `<button class="iconbtn" data-act="iconpick" data-mode="${mode}" data-icon="${n}" title="${this._esc(LANG === "de" ? l : n.replace(/-/g, " "))}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg></button>`).join("")}</div>` : "";
    return `
          <label class="row">Bild <select ${attr("image")}><option value="">Kein Bild</option>${imgs.map((x) =>
            `<option value="${x.id}" ${x.id === v.image ? "selected" : ""}>${this._esc(x.name)}</option>`).join("")}</select></label>
          ${cur ? `<div class="imgcur"><img src="data:image/png;base64,${cur.thumb}" alt=""/></div>` : ""}
          <div class="imgbtns"><button data-act="imgupload" data-mode="${mode}" class="outline">Bild hochladen …</button>
            <button data-act="icontoggle" data-mode="${mode}" class="outline">Icon wählen …</button></div>
          ${grid}
          <label class="row">Lage des Bildes <select ${attr("image_pos")}>${Object.entries(POSL).map(([k, l]) =>
            `<option value="${k}" ${k === (v.image_pos || "left") ? "selected" : ""}>${l}</option>`).join("")}</select></label>
          <div class="sub">Oben und unten teilen sich die Bandhöhe mit dem Text – auf schmalem Band wird alles klein.</div>`;
  }

  // Lage des QR-Codes: steht beim QR-Code, nicht beim Bild
  _qrPosCtrl(mode, v) {
    const attr = mode.startsWith("jo") ? `class="jo" data-k="qr_pos"` : `data-setsel="qr_pos"`;
    return `<label class="row">Lage des QR-Codes <select ${attr}><option value="auto">Automatisch</option>${Object.entries(POSL).map(([k, l]) =>
            `<option value="${k}" ${k === v.qr_pos ? "selected" : ""}>${l}</option>`).join("")}</select></label>
          <div class="sub">Oben und unten teilen sich die Bandhöhe mit dem Text. Neben dem QR-Code bleibt immer ein freier Rand, damit er lesbar bleibt.</div>`;
  }

  async _loadImages() {
    try { this._images = (await this._hass.callWS({ type: "ptoucher/images" })).images || []; } catch (e) { this._images = this._images || []; }
  }

  // Bild verkleinern (hoechstens 1024 Punkte, Seitenverhaeltnis bleibt) und in die Bibliothek legen
  async _uploadImage(file) {
    const bmp = await createImageBitmap(file);
    const f = Math.min(1, 1024 / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * f)), h = Math.max(1, Math.round(bmp.height * f));
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const x = c.getContext("2d"); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
    x.drawImage(bmp, 0, 0, w, h);
    const name = (file.name || "Bild").replace(/\.[^.]+$/, "");
    return this._hass.callWS({ type: "ptoucher/image_add", name, data: c.toDataURL("image/png"), kind: "upload" });
  }

  async _iconImage(n) {
    const [l, d] = ICONS[n];
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d"); x.scale(512 / 24, 512 / 24); x.fillStyle = "#000"; x.fill(new Path2D(d));
    return this._hass.callWS({ type: "ptoucher/image_add", name: (LANG === "de" ? l : n.replace(/-/g, " ")) + " (Icon)", data: c.toDataURL("image/png"), kind: "icon" });
  }

  _imgChosen(mode, id) {
    if (mode.startsWith("jo") && this._jo) this._jo.image = id; else this._stage("image", id);
    this._iconOpen = "";
  }

  // Allgemeiner Hinweis zur Zeilenzahl (beim Drueberfahren); keine Grenze, mehr Zeilen werden nur kleiner gedruckt
  _tapeHint() {
    return `<span class="info" tabindex="0" data-tip="Empfohlene Zeilen je Bandbreite: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (nur größere Geräte). Bis zu 12 Zeilen gehen immer, auf schmalem Band wird die Schrift dann aber sehr klein und schwer lesbar.">ⓘ</span>`;
  }

  // Entitaeten eines Geraets: nur die Anzahl, alle erst beim Aufklappen
  _entsHtml(r) {
    const all = (r.entities && r.entities.length) ? r.entities : (r.entity_id ? [r.entity_id] : []);
    if (!all.length) return "";
    this._entOpen = this._entOpen || new Set();
    const link = (e) => `<a href="#" data-ent="${this._esc(e)}">${this._esc(e)}</a>`;
    return `<details class="ents sub" data-dev="${this._esc(r.device_id)}" ${this._entOpen.has(r.device_id) ? "open" : ""}><summary><span class="more">${all.length === 1 ? "1 Entität" : `${all.length} Entitäten`}</span></summary>
      ${all.map((e) => `<div>${link(e)}</div>`).join("")}</details>`;
  }

  _pname(id) { const p = this._printers().find((x) => x.id === id); return p ? p.name : ""; }

  async _printWS(msg) {
    const pid = msg.printer || (this._data && this._data.default_printer) || "";
    const target = this._printers().find((x) => x.id === pid);
    const toBrowser = target ? target.kind === "browser" : this._usbOn();
    if (!target && this._usbOn()) msg = { ...msg, via: "browser" };
    if (toBrowser) {
      // Noch kein Drucker freigegeben: Auswahl gleich hier aufrufen (der Klick erlaubt das)
      if (this._usbOk()) {
        let d = null;
        try { d = await this._usbDevice(); } catch (e) { d = null; }
        if (d) this._usbKnown(true);
        else if (!this._usbKnown()) { try { await navigator.usb.requestDevice({ filters: [{ vendorId: 0x04f9 }] }); this._usbKnown(true); this._usbInfo(); } catch (e) { /* abgebrochen */ } }
      }
    }
    const r = await this._hass.callWS(msg);
    return { ...r, via: r.via || msg.via || "" };
  }

  _follow(r, quiet) {
    if (!r || !r.job) return;
    if (r.via === "browser") {
      this._usbTaken = this._usbTaken || new Set();
      if (this._usbTaken.has(r.job)) return;
      this._usbTaken.add(r.job);
      this._usbChain = (this._usbChain || Promise.resolve()).then(() => this._usbRun(r.job, quiet));
    } else if (!quiet) {
      this._watchJob(r.job);
    }
  }

  _usbPickup() {
    // Auftraege fuer den Drucker am Browser, die noch keiner druckt (z. B. aus Automationen)
    if (!this._usbOn() || !this._usbOk()) return;
    for (const j of this._data.queue || []) {
      if (j.via === "browser" && j.status === "wartet") this._follow({ job: j.id, via: "browser" });
    }
  }

  async _usbDevice() {
    if (!this._usbOk()) return null;
    const ds = await navigator.usb.getDevices();
    return ds.find((d) => d.vendorId === 0x04f9) || null;
  }

  async _usbPick() {
    if (!this._usbOk()) { this._msg = this._usbWhy(); this._render(); return; }
    try {
      await navigator.usb.requestDevice({ filters: [{ vendorId: 0x04f9 }] });
      const d = await this._usbDevice();
      if (d) this._usbKnown(true);
      this._msg = d ? `Drucker freigegeben: ${d.productName || "Brother"}` : "Kein Drucker ausgewählt.";
    } catch (e) {
      this._msg = "Kein Drucker ausgewählt.";
    }
    this._render();
  }

  _b64(bytes) { let s = ""; for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192)); return btoa(s); }
  _unb64(str) { const b = atob(str); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }

  async _usbRead(dev, ep, ms, until) {
    // Statusmeldungen (je 32 Byte) lesen, bis until(st) zutrifft oder die Zeit um ist
    const end = Date.now() + ms;
    let buf = new Uint8Array(0);
    while (Date.now() < end) {
      // eine offene Leseanfrage wird weiterverwendet, damit keine Statusmeldung verloren geht
      if (!this._usbPend) this._usbPend = dev.transferIn(ep, 64).finally(() => { this._usbPend = null; });
      const pend = this._usbPend;
      pend.catch(() => {});
      const r = await Promise.race([pend, new Promise((res) => setTimeout(() => res(null), 1500))]);
      if (r && r.data && r.data.byteLength) {
        const add = new Uint8Array(r.data.buffer, r.data.byteOffset, r.data.byteLength);
        const nb = new Uint8Array(buf.length + add.length); nb.set(buf); nb.set(add, buf.length); buf = nb;
        while (buf.length >= 32) {
          const st = buf.slice(0, 32); buf = buf.slice(32);
          if (until(st)) return st;
        }
      } else if (r === null) {
        // nichts gekommen, weiter warten
      } else {
        await new Promise((res) => setTimeout(res, 200));
      }
    }
    return null;
  }

  async _usbRun(jobId, quiet) {
    const fail = async (text, unreachable, st) => {
      try {
        await this._hass.callWS({ type: "ptoucher/browser_done", job_id: jobId, ok: false, error: text,
          unreachable: !!unreachable, status: st ? this._b64(st) : "" });
      } catch (e) { /* Server nicht erreichbar */ }
      this._msg = unreachable
        ? `Drucker am Browser nicht erreichbar – Auftrag ${jobId} wurde nicht gedruckt. USB-Kabel einstecken, Drucker einschalten und in der Warteschlange „Erneut“ drücken.`
        : `Auftrag ${jobId} fehlgeschlagen: ${text}`;
      await this._load();
    };
    try {
      const c = await this._hass.callWS({ type: "ptoucher/browser_claim", job_id: jobId });
      if (!c.ok) return; // druckt schon ein anderer Browser oder ist erledigt
    } catch (e) { return; }
    if (!this._usbOk()) return fail(this._usbWhy(), true);
    let dev;
    this._usbPend = null;
    try { dev = await this._usbDevice(); } catch (e) { dev = null; }
    if (!dev) return fail("Kein Drucker an diesem Browser freigegeben oder nicht eingesteckt", true);
    try {
      if (!dev.opened) await dev.open();
      if (dev.configuration === null) await dev.selectConfiguration(1);
      let intf = null, alt = null;
      for (const i of dev.configuration.interfaces) {
        for (const a of i.alternates) {
          const hasOut = a.endpoints.some((e) => e.direction === "out" && e.type === "bulk");
          if (hasOut && (!alt || a.interfaceClass === 7)) { intf = i; alt = a; }
        }
      }
      if (!intf) throw new Error("kein Druckeranschluss gefunden");
      if (!intf.claimed) await dev.claimInterface(intf.interfaceNumber);
      const epOut = alt.endpoints.find((e) => e.direction === "out" && e.type === "bulk").endpointNumber;
      const inE = alt.endpoints.find((e) => e.direction === "in" && e.type === "bulk");
      if (!inE) throw new Error("kein Rückkanal vom Drucker");
      const epIn = inE.endpointNumber;
      const init = new Uint8Array(100 + 5); init.set([0x1b, 0x40, 0x1b, 0x69, 0x53], 100);
      await dev.transferOut(epOut, init);
      const st0 = await this._usbRead(dev, epIn, 8000, () => true);
      if (!st0) throw Object.assign(new Error("Drucker antwortet nicht"), { unreach: true });
      const r = await this._hass.callWS({ type: "ptoucher/browser_job", job_id: jobId, status: this._b64(st0) });
      if (r.taken) return;
      if (r.error) { this._msg = `Auftrag ${jobId} fehlgeschlagen: ${r.error}`; await this._load(); return; }
      const data = this._unb64(r.data);
      for (let c = 0; c < (r.copies || 1); c++) {
        if (c > 0) {
          await dev.transferOut(epOut, this._unb64(r.init));
          await this._usbRead(dev, epIn, 8000, () => true);
        }
        await dev.transferOut(epOut, data);
        // Streifen aus mehreren Labels: eine Fertigmeldung je Label (manche Modelle melden nur das Ende)
        let doneN = 0;
        for (let p = 0; p < (r.pages || 1); p++) {
          const st = await this._usbRead(dev, epIn, p === 0 ? 40000 : 20000, (x) => x[18] === 0x01 || x[18] === 0x02);
          if (!st) break;
          if (st[18] === 0x02) { await fail("Druckfehler", false, st); return; }
          doneN++;
        }
        if (!doneN) throw Object.assign(new Error("keine Fertigmeldung vom Drucker"), { unreach: true });
      }
      await this._hass.callWS({ type: "ptoucher/browser_done", job_id: jobId, ok: true });
      if (!quiet) this._msg = `Druckauftrag ${jobId} wurde gedruckt.`;
      await this._load();
    } catch (e) {
      const busy = /claim|access|denied|busy|security/i.test(String(e && e.message));
      await fail(busy
        ? "Drucker am Browser belegt – evtl. hält ihn der Druckertreiber des Rechners, oder „Editor Lite“ ist eingeschaltet"
        : (e && e.message) || String(e), true);
    } finally {
      try { if (dev && dev.opened) await dev.close(); } catch (e) { /* egal */ }
    }
  }

  // Abschaltzeit ueber WebUSB lesen/schreiben (gleiche Befehle wie im Python-Teil, printer.py)
  async _usbPower(vals) {
    let dev = await this._usbDevice();
    if (!dev) {
      try { await navigator.usb.requestDevice({ filters: [{ vendorId: 0x04f9 }] }); dev = await this._usbDevice(); } catch (e) { dev = null; }
      if (dev) { this._usbKnown(true); this._usbInfo(); }
    }
    if (!dev) throw new Error("Drucker am Browser nicht ausgewählt oder nicht eingesteckt");
    const pre2 = new Uint8Array(106); pre2.set([0x1b, 0x40, 0x1b, 0x69, 0x61, 0x01], 100); // 100 x 00, ESC @, ESC i a 01
    const end = new Uint8Array([0x1b, 0x69, 0x61, 0xff]);
    const open = async () => { this._usbPend = null; return this._usbOpen(dev); };
    const close = async () => { try { if (dev.opened) await dev.close(); } catch (e) { /* egal */ } };
    const busyMsg = (e) => /claim|access|denied|busy|security/i.test(String(e && e.message))
      ? new Error("Drucker am Browser belegt – evtl. hält ihn der Druckertreiber des Rechners, oder „Editor Lite“ ist eingeschaltet") : e;
    try {
      if (vals) {
        const ep = await open();
        const set = [];
        for (const [k, sub] of [["ac", 0], ["battery", 1]]) {
          const v = Number(vals[k]);
          if (!(v >= 0 && v <= 6)) throw new Error("Ungültige Abschaltzeit");
          set.push(0x1b, 0x69, 0x55, 0x41, 0x00, sub, v);
        }
        set.push(0x1b, 0x7e, 0x53, 0x1b, 0x69, 0x61, 0xff);
        await dev.transferOut(ep.out, pre2);
        await dev.transferOut(ep.out, new Uint8Array(set));
        await close();
        await new Promise((res) => setTimeout(res, 1500));
      }
      const ep = await open();
      await dev.transferOut(ep.out, pre2);
      const out = {};
      for (const [k, sub] of [["ac", 0], ["battery", 1]]) {
        await this._usbRead(dev, ep.inp, 300, () => false); // alte Antworten verwerfen
        await dev.transferOut(ep.out, new Uint8Array([0x1b, 0x69, 0x55, 0x41, 0x01, sub]));
        const st = await this._usbRead(dev, ep.inp, 5000, (x) => x[0] === 0x80 && x[1] === 0x20);
        if (!st) throw new Error("Drucker antwortet nicht");
        out[k] = st[30];
      }
      await dev.transferOut(ep.out, end);
      return out;
    } catch (e) {
      throw busyMsg(e);
    } finally {
      await close();
    }
  }

  async _usbInfo() {
    let d = null;
    try { d = await this._usbDevice(); } catch (e) { d = null; }
    this._usbName = d ? (d.productName || "Brother") : "";
    this._render();
  }

  _usbWhy() {
    if (!window.isSecureContext) return "Drucken über den Browser geht nur über HTTPS – diese Seite ist gerade über http:// geöffnet.";
    if (!navigator.usb) return "Dieser Browser kann nicht per USB drucken (nur Chrome oder Edge, über HTTPS).";
    return "";
  }

  async _usbOpen(dev) {
    if (!dev.opened) await dev.open();
    if (dev.configuration === null) await dev.selectConfiguration(1);
    let intf = null, alt = null;
    for (const i of dev.configuration.interfaces) {
      for (const a of i.alternates) {
        const hasOut = a.endpoints.some((e) => e.direction === "out" && e.type === "bulk");
        if (hasOut && (!alt || a.interfaceClass === 7)) { intf = i; alt = a; }
      }
    }
    if (!intf) throw new Error("kein Druckeranschluss gefunden");
    if (!intf.claimed) await dev.claimInterface(intf.interfaceNumber);
    const inE = alt.endpoints.find((e) => e.direction === "in" && e.type === "bulk");
    if (!inE) throw new Error("kein Rückkanal vom Drucker");
    return { out: alt.endpoints.find((e) => e.direction === "out" && e.type === "bulk").endpointNumber, inp: inE.endpointNumber };
  }

  async _usbCheck(keep) {
    const report = async (m) => { try { await this._hass.callWS({ type: "ptoucher/browser_status", ...m }); } catch (e) { /* egal */ } };
    const why = this._usbWhy();
    if (why) { this._msg = why; await report({ error: why }); if (!keep) await this._load(); else this._render(); return; }
    let dev = null;
    try { dev = await this._usbDevice(); } catch (e) { dev = null; }
    if (dev) this._usbKnown(true);
    if (!dev && this._usbKnown()) {
      this._msg = "Drucker am Browser nicht eingesteckt.";
      await report({ error: "Drucker am Browser nicht eingesteckt" });
      if (!keep) await this._load();
      return;
    }
    if (!dev) {
      try { await navigator.usb.requestDevice({ filters: [{ vendorId: 0x04f9 }] }); dev = await this._usbDevice(); } catch (e) { dev = null; }
      if (dev) this._usbKnown(true);
      this._usbInfo();
    }
    if (!dev) { this._msg = "Kein Drucker ausgewählt."; await report({ error: "Drucker am Browser nicht ausgewählt oder nicht eingesteckt" }); await this._load(); return; }
    this._msg = "Prüfe Drucker ..."; this._render();
    this._usbPend = null;
    try {
      const ep = await this._usbOpen(dev);
      const init = new Uint8Array(105); init.set([0x1b, 0x40, 0x1b, 0x69, 0x53], 100);
      await dev.transferOut(ep.out, init);
      const st = await this._usbRead(dev, ep.inp, 8000, () => true);
      if (!st) throw new Error("Drucker antwortet nicht");
      await report({ status: this._b64(st), product: dev.productName || "" });
      this._msg = "";
    } catch (e) {
      const busy = /claim|access|denied|busy|security/i.test(String(e && e.message));
      const t = busy ? "Drucker am Browser belegt – evtl. hält ihn der Druckertreiber des Rechners, oder „Editor Lite“ ist eingeschaltet" : ((e && e.message) || String(e));
      this._msg = t; await report({ error: t });
    } finally {
      try { if (dev && dev.opened) await dev.close(); } catch (e) { /* egal */ }
    }
    await this._load();
  }

  async _check() {
    const ps = this._printers();
    if (ps.length && ps.every((x) => x.kind === "browser")) return this._usbCheck();
    // Drucker am Browser zuerst: der Auswahldialog geht nur direkt nach dem Klick auf
    if (ps.some((x) => x.kind === "browser")) await this._usbCheck(true);
    this._msg = "Prüfe Drucker ...";
    this._render();
    try {
      await this._hass.callWS({ type: "ptoucher/check" });
      this._msg = "";
    } catch (e) {
      this._msg = "Prüfung fehlgeschlagen: " + (e.message || e);
    }
    await this._load();
  }

  async _loadSettings() {
    try {
      this._cfg = await this._hass.callWS({ type: "ptoucher/settings" });
      this._cfg.settings.browser_usb = this._usbOn();
      await this._loadImages();
      this._usbInfo();
      for (const f of this._cfg.fonts) {
        const fam = "ptl_" + f.id;
        if (f.url && ![...document.fonts].some((x) => x.family === fam)) {
          const ff = new FontFace(fam, `url("${f.url}")`);
          document.fonts.add(ff);
          ff.load().then(() => this._tab === "settings" && this._render()).catch(() => {});
        }
      }
      await this._loadPreview();
    } catch (e) {
      this._msg = "Einstellungen konnten nicht geladen werden: " + (e.message || e);
    }
    this._render();
  }

  async _loadPreview() {
    try {
      const st = { ...this._cfg.settings, ...(this._draft || {}) };
      const f = st.default_fields || ["name", "area", "qr"];
      const sample = SAMPLE[LANG] || SAMPLE.de;
      const lines = this._fieldsOrdered(st.field_order).map(([k]) => k).filter((k) => k !== "qr" && f.includes(k)).map((k) => sample[k]);
      const r = await this._hass.callWS({ type: "ptoucher/preview", font: st.font, lines, qr: f.includes("qr"),
        orientation: st.orientation || "horizontal",
        opts: { max_len_mm: st.max_len_mm || 0, margin_mm: st.margin_mm ?? 2, trail_mm: st.trail_mm || 0, half_cut: !!st.half_cut, frame: st.frame || "none", mirror: !!st.mirror, invert: !!st.invert, image: st.image || "", image_pos: st.image_pos || "left", qr_pos: st.qr_pos || "auto" } });
      this._preview = "data:image/png;base64," + r.png;
    } catch (e) {
      this._preview = "";
    }
  }

  _stage(key, value, rerender = false) {
    this._draft = this._draft || {};
    if (JSON.stringify(this._cfg.settings[key]) === JSON.stringify(value)) delete this._draft[key];
    else this._draft[key] = value;
    if (key === "url_mode" && value === "custom" && !this._cfg.settings.custom_url && !this._draft.custom_url
        && (this._cfg.urls || {}).external) this._draft.custom_url = this._cfg.urls.external;
    this._msg = "";
    this._render();
    if (["font", "orientation", "frame", "mirror", "invert", "image", "image_pos", "qr_pos", "max_len_mm", "margin_mm", "trail_mm", "half_cut", "auto_cut", "default_fields", "field_order"].includes(key)) this._loadPreview().then(() => this._render());
  }

  async _saveSettings() {
    const d = { ...(this._draft || {}) };
    const keys = Object.keys(d);
    if (!keys.length) return;
    const errs = [];
    for (const key of keys) {
      if (key === "browser_usb") {
        try { localStorage.setItem("ptoucher_usb", d[key] ? "1" : "0"); } catch (e) { errs.push(String(e)); continue; }
        this._cfg.settings.browser_usb = !!d[key];
        delete this._draft[key];
        continue;
      }
      try {
        const r = await this._hass.callWS({ type: "ptoucher/set", key, value: d[key] });
        this._cfg.settings[key] = r.value;
        delete this._draft[key];
        if (key === "language" && this._data) this._data.language = r.value;
      } catch (e) {
        errs.push(e.message || String(e));
      }
    }
    // Einstellungen wirken auf alle Label-Vorschauen (Felder, Schrift, Ränder …): zwischengespeicherte Bilder neu berechnen
    this._histPrev = {};
    if (keys.includes("font") || keys.includes("orientation") || keys.includes("frame") || keys.includes("max_len_mm")) await this._loadPreview();
    this._msg = errs.length ? "Speichern fehlgeschlagen: " + errs.join("; ") : "Änderungen wurden übernommen.";
    this._render();
  }

  async _set(key, value) {
    try {
      const r = await this._hass.callWS({ type: "ptoucher/set", key, value });
      this._cfg.settings[key] = r.value;
      if (key !== "show_previews" && key !== "expert_mode") this._histPrev = {};
      this._msg = "Gespeichert.";
      if (key === "font" || key === "orientation" || key === "frame") await this._loadPreview();
      if (key === "language" && this._data) this._data.language = r.value;
      if (key === "url_mode" && r.value === "custom" && !this._cfg.settings.custom_url && (this._cfg.urls || {}).external) {
        await this._set("custom_url", this._cfg.urls.external); return;
      }
    } catch (e) {
      this._msg = "Speichern fehlgeschlagen: " + (e.message || e);
    }
    this._render();
  }

  _secOpen(name) {
    // Nur „Neue Geräte“ ist anfangs offen, der Rest eingeklappt; Auf/Zu bleibt beim Neuzeichnen erhalten
    if (!this._secs) this._secs = new Set(["Neue Geräte"]);
    return this._secs.has(name) ? "open" : "";
  }

  _settingsHtml() {
    if (!this._cfg) return '<div class="empty">Lade Einstellungen ...</div>';
    const st = { ...this._cfg.settings, ...(this._draft || {}) };
    const fonts = this._cfg.fonts;
    const cur = fonts.find((f) => f.id === st.font) || fonts[0];
    const sample = `${(SAMPLE[LANG] || SAMPLE.de).name} – ${(SAMPLE[LANG] || SAMPLE.de).area}`;
    const hiddenFonts = this._cfg.fonts_hidden || [];
    const fontList = this._fontOpen ? `<div class="fontlist">${fonts.map((f) => `
        <div class="fontopt ${f.id === cur.id ? "on" : ""}" data-font="${this._esc(f.id)}">
          <span class="fs" style="font-family:'ptl_${this._esc(f.id)}'">${sample}</span>
          <span class="sub">${this._esc(f.label)}${f.user ? " · eigene Schrift" : ""}</span>
          ${f.id === "system" ? "" : `<button class="fontdel flat" data-fontdel="${this._esc(f.id)}" title="Aus der Liste entfernen">✕</button>`}
        </div>`).join("")}
        <div class="fontadd">
          <label class="row">Eigene Schrift hinzufügen (TTF oder OTF) <input type="file" id="fontfile" accept=".ttf,.otf"/></label>
          ${hiddenFonts.length ? `<button data-act="fontrestore" class="flat">Entfernte Schriften zurückholen (${hiddenFonts.length})</button>` : ""}
        </div></div>` : "";
    const info = (k) => INFO[k] ? `<span class="info" tabindex="0" data-tip="${this._esc(INFO[k])}">ⓘ</span>` : "";
    const anyCap = (k) => { const ps = this._cfg.printers || []; return !ps.length || ps.some((x) => !x.caps || x.caps[k] !== false); };
    const chk = (k, l) => anyCap(k)
      ? `<label class="row"><input type="checkbox" data-set="${k}" ${st[k] ? "checked" : ""}/> ${l} ${info(k)}</label>`
      : `<label class="row off" title="Kann keiner deiner Drucker"><input type="checkbox" disabled/> ${l} ${info(k)}</label>`;
    const def = st.default_fields || [];
    const dirty = Object.keys(this._draft || {}).length > 0;
    const saveBar = `<div class="savebar"><button data-act="savesettings" class="primary" ${dirty ? "" : "disabled"}>Speichern</button>
        ${dirty ? '<span class="unsaved">Änderungen sind noch nicht gespeichert – bitte „Speichern“ drücken.</span>' : ""}</div>`;
    return `${saveBar}<div class="settings">
      <div class="xmode"><label class="row"><input type="checkbox" class="xmodechk" ${this._expert() ? "checked" : ""}/> <b>Expertenmodus</b> ${info("expert_mode")}</label>
        <div class="sub">${this._expert() ? "Achtung: Jetzt lässt sich wirklich alles einstellen. Falsche Werte können Band verschwenden oder Labels unbrauchbar machen." : "Schnitt, Ränder, Druckerfunktionen, Abschaltzeit, Aufräumen, Schnittstellen und Werkszustand sind ausgeblendet. Sie gelten trotzdem weiter."}</div>
        ${this._xmsg ? `<div class="cmsg">${this._esc(this._xmsg)}</div>` : ""}</div>
      <details class="sec" data-sec="Neue Geräte" ${this._secOpen("Neue Geräte")}><summary><h3>Neue Geräte</h3></summary>
        ${chk("ask_on_new", "Bei neuen Geräten nachfragen")}
        ${st.ask_on_new ? `<div class="sub" style="margin-left:28px">Nachfrage aufs Handy mit Knopf „Drucken“ an:</div>
          ${(this._cfg.notify_targets || []).length ? (this._cfg.notify_targets || []).map((t) =>
            `<label class="row" style="margin-left:28px"><input type="checkbox" class="ntgt" value="${this._esc(t.id)}" ${(st.notify_targets || []).includes(t.id) ? "checked" : ""}/> ${this._esc(t.name)}</label>`).join("")
            : '<div class="sub" style="margin-left:28px">Kein Handy mit der Home-Assistant-App gefunden.</div>'}
          <div class="sub" style="margin-left:28px">Ohne Auswahl kommt die Nachfrage nur in Home Assistant unter Benachrichtigungen, dort ohne Knopf, mit Link zum Druckdialog.</div>` : ""}
        ${chk("auto_print", "Neue Geräte sofort automatisch drucken")}
        <div class="unsaved">Achtung: Dann wird für jedes neue Gerät sofort und ohne Nachfrage ein Label gedruckt. Nur einschalten, wenn dir das klar ist – sonst kostet es viel Band.</div>
        <div class="sub">Entweder nachfragen oder sofort drucken – nur eins von beiden.</div>
      </details>
      <details class="sec" data-sec="Label-Inhalt" ${this._secOpen("Label-Inhalt")}><summary><h3>Label-Inhalt</h3></summary>
        <h4>Standardmäßig aufs Label ${this._tapeHint()}</h4>
        ${this._fieldsOrdered(st.field_order).map(([k, l], i, all) => `<div class="row forder"><label><input type="checkbox" data-field="${k}" value="${k}" ${def.includes(k) ? "checked" : ""}/> ${l}</label>${
          k === "qr" ? "" : `<span class="arrows"><button data-act="fup" data-k="${k}" class="flat" title="Nach oben" ${i === 0 ? "disabled" : ""}>▲</button><button data-act="fdown" data-k="${k}" class="flat" title="Nach unten" ${i >= all.length - 2 ? "disabled" : ""}>▼</button></span>`}</div>`).join("")}
        <div class="sub">Mit ▲ ▼ die Reihenfolge der Zeilen festlegen. Der QR-Code steht immer am Ende.</div>
        <h4>QR-Code</h4>
        <label class="row">Adresse im QR-Code ${info("url_mode")}
          <select data-setsel="url_mode">
            <option value="internal" ${(st.url_mode || "internal") === "internal" ? "selected" : ""}>Interne Adresse (Standard)</option>
            <option value="custom" ${st.url_mode === "custom" ? "selected" : ""}>Eigene Adresse</option>
          </select></label>
        ${st.url_mode === "custom"
          ? `<label class="row">Eigene Adresse <input class="curl" value="${this._esc(st.custom_url || (this._cfg.urls || {}).external || "")}" /></label>
             <div class="sub">Vorgefüllt mit der externen Adresse von Home Assistant.</div>`
          : `<div class="sub">${this._esc((this._cfg.urls || {}).internal || "")}</div>`}
        ${this._qrPosCtrl("set", st)}
      </details>
      <details class="sec" data-sec="Aussehen" ${this._secOpen("Aussehen")}><summary><h3>Aussehen</h3></summary>
        <h4>Schriftart</h4>
        <div class="fontsel">
          <button class="fontbtn" data-act="fonttoggle">
            <span class="fs" style="font-family:'ptl_${this._esc(cur.id)}'">${sample}</span>
            <span class="sub"><span>${this._esc(cur.label)}</span> ▾</span>
          </button>
          ${fontList}
        </div>
        <h4>Ausrichtung</h4>
        <label class="row"> ${info("orientation")}
          <select data-setsel="orientation">
            <option value="horizontal" ${!["vertical", "stacked"].includes(st.orientation) ? "selected" : ""}>Horizontal (Text entlang des Bands)</option>
            <option value="vertical" ${st.orientation === "vertical" ? "selected" : ""}>Vertikal (Text quer zum Band)</option>
            <option value="stacked" ${st.orientation === "stacked" ? "selected" : ""}>Senkrecht (Buchstaben untereinander)</option>
          </select></label>
        <details class="frame" ${(st.frame || "none") !== "none" ? "open" : ""}><summary><h4>Rahmen</h4></summary>
          <label class="row"> ${info("frame")}
            <select data-setsel="frame">${FRAMES.map(([k, l]) => `<option value="${k}" ${k === (st.frame || "none") ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        </details>
        <details class="frame" ${st.image || this._iconOpen === "set" ? "open" : ""}><summary><h4>Bild</h4></summary>
          ${this._imgCtrls("set", st)}
          ${(this._images || []).length ? `<div class="sub" style="margin-top:8px">Bibliothek (hochgeladene Bilder und gewählte Icons):</div>
          <div class="imglib">${(this._images || []).map((x) => `<div class="imgitem"><img src="data:image/png;base64,${x.thumb}" alt=""/><span>${this._esc(x.name)}</span>
            <button data-act="imgdel" data-img="${x.id}" class="flat">Löschen</button></div>`).join("")}</div>` : ""}
        </details>
        <div class="sub" style="margin-top:10px">So sieht das Label aus (12-mm-Band, Beispiel):</div>
        ${this._preview ? `<img class="preview" src="${this._preview}" alt="Vorschau"/>` : ""}
      </details>
      <details class="sec" data-sec="Schnitt" ${this._secOpen("Schnitt")} ${this._xHide()}><summary><h3>Schnitt</h3></summary>
        ${chk("auto_cut", "Automatisch abschneiden")}
        ${chk("half_cut", "Halbschnitt (Trägerband bleibt ganz)")}
        <div class="sub">Entweder ganzer Schnitt oder Halbschnitt – nur eins von beiden. Kettendruck geht mit beidem.</div>
        ${chk("chain", "Kettendruck (Band sparen, letztes Label nicht abschneiden)")}
      </details>
      <details class="sec" data-sec="Band und Ränder" ${this._secOpen("Band und Ränder")} ${this._xHide()}><summary><h3>Band und Ränder</h3></summary>
        <label class="row">Rand vorn und hinten (mm) ${info("margin_mm")}
          <input type="number" min="1" max="30" step="0.5" data-num="margin_mm" value="${this._esc(st.margin_mm)}"/></label>
        <label class="row">Zusätzlicher Rand hinten zum Zentrieren (mm) ${info("trail_mm")}
          <input type="number" min="0" max="30" step="0.5" data-num="trail_mm" value="${this._esc(st.trail_mm ?? 0)}"/></label>
        <div class="sub">Der Drucker lässt vorne immer etwas Band frei (Abstand Druckkopf–Messer). Den gleichen Wert hier eintragen, dann sitzt der Inhalt mittig.</div>
        <label class="row">Maximale Labellänge (mm) ${info("max_len_mm")}
          <input type="number" min="0" max="1000" step="1" data-num="max_len_mm" placeholder="leer = ohne Begrenzung" value="${st.max_len_mm ? this._esc(st.max_len_mm) : ""}"/></label>
        <div class="sub">Leer lassen = Labels wie bisher. Mit Zahl wird der Inhalt verkleinert, bis das Label samt Rändern höchstens so lang ist.</div>
        <label class="row">Kopien pro Druck ${info("copies")}
          <input type="number" min="1" max="10" step="1" data-num="copies" value="${this._esc(st.copies)}"/></label>
      </details>
      <details class="sec" data-sec="Druckerfunktionen" ${this._secOpen("Druckerfunktionen")} ${this._xHide()}><summary><h3>Druckerfunktionen</h3></summary>
        ${chk("high_res", "Hohe Auflösung (360 dpi entlang des Bands, langsamer)")}
        ${chk("mirror", "Spiegelschrift (z. B. für Band hinter Glas)")}
        ${chk("invert", "Invertiert (weiße Schrift auf schwarzem Grund)")}
        <div class="sub">Was ein Drucker nicht kann, ist ausgegraut und wird bei ihm nicht verwendet.</div>
      </details>
      <details class="sec" data-sec="Drucker" ${this._secOpen("Drucker")}><summary><h3>Drucker</h3></summary>
        <h4>Drucker in Home Assistant</h4>
        ${this._printers().length > 1 ? `<label class="row">Standarddrucker ${info("default_printer")}
          <select data-setsel="default_printer">${this._printers().map((x) =>
            `<option value="${this._esc(x.id)}" ${x.id === st.default_printer ? "selected" : ""}>${this._esc(x.name)}</option>`).join("")}</select></label>
        <div class="sub">„Jetzt drucken“, Benachrichtigungen, automatisches Drucken und Automationen ohne Angabe nutzen den Standarddrucker. Im Druckdialog unter „Alle Optionen“ lässt sich ein anderer wählen.</div>` : ""}
        <div class="more"><button data-act="devpage" class="outline" ${this._cfg.printer_device_id ? "" : "disabled"}>Geräteseite öffnen</button></div>
        <div class="sub">Dort stehen die Knöpfe, Schalter und Sensoren des Druckers, z. B. Status, Bandbreite und Warteschlange.</div>
        ${this._expert() ? this._powerHtml() : ""}
        <h4>Drucker an diesem Browser (USB)</h4>
        ${this._usbOk() ? `
        ${this._data.browser_printer
          ? '<div class="sub">Bei der Einrichtung wurde „USB am Webbrowser“ gewählt: P-Toucher druckt immer über einen Browser, in dem diese Seite offen ist – auch Aufträge aus Automationen.</div>'
          : chk("browser_usb", "Über diesen Browser per USB drucken")}
        <div class="more"><button data-act="usbpick" class="outline">${this._usbKnown() ? "Drucker neu auswählen …" : "Drucker auswählen …"}</button>
          <span class="sub">${this._usbName ? `Freigegeben: ${this._esc(this._usbName)}` : "Noch kein Drucker freigegeben."}</span></div>
        <div class="sub">Gilt nur für diesen Browser. Gedruckt wird nur, solange die P-Toucher-Seite offen ist. Automationen und das automatische Drucken neuer Geräte nutzen weiter den Drucker in Home Assistant.</div>
        <div class="sub">Beim P-Touch muss „Editor Lite“ aus sein. Unter Windows kann der Brother-Druckertreiber den Drucker belegen.</div>`
        : `<div class="sub">${this._esc(this._usbWhy())}</div>`}
      </details>
      <details class="sec" data-sec="Aufräumen" ${this._secOpen("Aufräumen")} ${this._xHide()}><summary><h3>Aufräumen</h3></summary>
        <div class="sub">Was wann von selbst aus den Listen verschwindet. 0 = nie.</div>
        <label class="row">Neue Geräte wandern nach … Stunden nach „Ausgeblendet“ ${info("keep_new_h")}
          <input type="number" min="0" max="8760" step="1" data-num="keep_new_h" value="${this._esc(st.keep_new_h ?? 24)}"/></label>
        <label class="row">Ausgeblendete werden nach … Tagen gelöscht ${info("keep_hidden_d")}
          <input type="number" min="0" max="365" step="1" data-num="keep_hidden_d" value="${this._esc(st.keep_hidden_d ?? 7)}"/></label>
        <label class="row">Gedruckte werden nach … Tagen gelöscht ${info("keep_printed_d")}
          <input type="number" min="0" max="365" step="1" data-num="keep_printed_d" value="${this._esc(st.keep_printed_d ?? 7)}"/></label>
        <label class="row">Offene Druckaufträge werden nach … Tagen gelöscht ${info("keep_queue_d")}
          <input type="number" min="0" max="365" step="1" data-num="keep_queue_d" value="${this._esc(st.keep_queue_d ?? 7)}"/></label>
        <div class="sub">Gelöscht wird nur aus den P-Toucher-Listen, die Geräte in Home Assistant bleiben.</div>
      </details>
      <details class="sec" data-sec="Allgemein" ${this._secOpen("Allgemein")}><summary><h3>Allgemein</h3></summary>
        <label class="row">Sprache ${info("language")}
          <select data-setsel="language">
            ${[["auto", "Automatisch (Home Assistant)"], ["de", "Deutsch"], ["en", "English"], ["fr", "Français"], ["es", "Español"], ["it", "Italiano"]]
              .map(([v, l]) => `<option value="${v}" ${(st.language || "auto") === v ? "selected" : ""}>${l}</option>`).join("")}
          </select></label>
        ${chk("show_sidebar", "In der Seitenleiste anzeigen")}
      </details>
      <details class="sec" data-sec="Schnittstellen" ${this._secOpen("Schnittstellen")} ${this._xHide()}><summary><h3>Schnittstellen</h3></summary>
        ${chk("mqtt_enabled", "Druckaufträge über MQTT annehmen")}
        <label class="row">MQTT-Thema ${info("mqtt_topic")} <input class="mqtopic" value="${this._esc(st.mqtt_topic || "ptoucher")}"/></label>
        <div class="sub">Nutzt den MQTT-Broker von Home Assistant. Andere Programme (z. B. Node-RED, ioBroker, openHAB oder ein Skript) schicken an:</div>
        <pre class="mq">${this._esc(st.mqtt_topic || "ptoucher")}/print          {"lines": ["Zeile 1", "Zeile 2"], "qr": "https://…", "copies": 1}
${this._esc(st.mqtt_topic || "ptoucher")}/print          Zeile 1|Zeile 2
${this._esc(st.mqtt_topic || "ptoucher")}/print_device   {"entity_id": "light.kueche"}
${this._esc(st.mqtt_topic || "ptoucher")}/print_cable    {"text": "Patch 12", "diameter": 6, "qr": "Switch 3"}</pre>
        <div class="sub">Rückmeldung zu jedem Auftrag kommt auf <b>${this._esc(st.mqtt_topic || "ptoucher")}/job</b> (queued, printed, error). Mit "ref" im Auftrag lässt sich die Rückmeldung zuordnen, mit "options" lassen sich Druckoptionen setzen (z. B. {"frame": "round"}).</div>
      </details>
      <div class="resetbox" ${this._xHide()}><button data-act="settingsreset" class="resetbtn">Alle Einstellungen auf Werkszustand zurücksetzen</button>
        <div class="sub">Drucker und Standarddrucker bleiben erhalten, ebenso Verlauf und Warteschlange.</div></div>
    </div>${saveBar}`;
  }

  _readCustom() {
    const r = this.shadowRoot;
    const v = (id) => (r.querySelector("#" + id) || {}).value;
    if (!r.querySelector("#cl1")) return;
    this._custom = { ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => ["l" + i, v("cl" + i) || ""])),
      qrOn: !!(r.querySelector("#cqron") || {}).checked, qr: v("cqr") || "" };
  }

  _readCable() {
    const r = this.shadowRoot;
    if (!r.querySelector("#ktext")) return;
    this._cable = { text: r.querySelector("#ktext").value || "",
      dia: Number(r.querySelector("#kdia").value) || 6, kind: r.querySelector("#kkind").value || "flag",
      qr: r.querySelector("#kqr") ? r.querySelector("#kqr").value : ((this._cable || {}).qr || ""),
      edited: !!(this._cable || {}).edited };
  }

  _cablePayload() {
    const text = this._cable.text.trim();
    return { text, diameter: this._cable.dia, kind: this._cable.kind, qr: this._ktQr() };
  }

  // ----- Ziel fuers Kabellabel: Geraet suchen (auch nach Integration) und Port waehlen -----
  // QR-Code fuers Kabellabel: Link zur Geraeteseite des Ziels oder eigener Inhalt
  _ktQr() {
    const kt = this._kt || {};
    const mode = kt.qrMode !== undefined ? kt.qrMode : ((this._cable.qr || "").trim() ? "own" : "");
    if (!kt.dev || mode === "own") return (this._cable.qr || "").trim();
    if (mode === "dev" && kt.dev) {
      const st = (this._cfg && this._cfg.settings) || {};
      const urls = (this._cfg && this._cfg.urls) || {};
      const base = ((st.url_mode === "custom" && (st.custom_url || "").trim()) ? st.custom_url.trim() : (urls.internal || urls.external || "")).replace(/\/+$/, "");
      if (!base) return "";
      // Ist ein Port gewaehlt, der in Home Assistant ein eigenes Geraet oder eine eigene Entitaet hat, zeigt der QR-Code dorthin
      const pt = /^\d+$/.test((kt.port || "").trim()) ? this._ktPortTarget(kt.dev, Number(kt.port)) : null;
      if (pt && pt.device) return `${base}/config/devices/device/${pt.device}`;
      if (pt && pt.entity) return `${base}/config/entities?search=${encodeURIComponent(pt.entity)}`;
      return `${base}/config/devices/device/${kt.dev}`;
    }
    return "";
  }

  // Text des Kabellabels aus Ziel und Port vorbelegen, solange er nicht von Hand geaendert wurde
  // Leeres Textfeld wird beim Waehlen von Geraet oder Port wieder vorbelegt
  _ktFill() {
    if (this._cable.edited && (this._cable.text || "").trim()) return;
    this._cable.edited = false;
    this._cable.text = this._ktLabel();
  }

  // Text fuers Kabellabel: Geraet oben, Port in der Zeile darunter
  _ktLabel() { return this._ktTarget().split(" · ").join("\n"); }

  _ktTarget() {
    const kt = this._kt || {};
    if (!kt.dev) return "";
    const d = (this._hass.devices || {})[kt.dev];
    const name = d ? (d.name_by_user || d.name || "") : (kt.name || "");
    const port = (kt.port || "").trim();
    return [name, port ? (/^\d+$/.test(port) ? `Port ${port}` : port) : ""].filter(Boolean).join(" · ");
  }

  _ktIntegrations(devId) {
    const doms = new Set();
    const d = (this._hass.devices || {})[devId];
    // Integration ueber die Konfigurationseintraege des Geraets (klappt auch ohne aktive Entitaeten)
    for (const id of (d && d.config_entries) || []) if (this._ktEntries && this._ktEntries[id]) doms.add(this._ktEntries[id]);
    if (!doms.size) for (const e of Object.values(this._hass.entities || {})) if (e.device_id === devId && e.platform) doms.add(e.platform);
    return [...doms];
  }

  _ktLoadEntries() {
    if (this._ktEntries || this._ktEntLoading) return;
    this._ktEntLoading = true;
    this._hass.callWS({ type: "config_entries/get" })
      .then((l) => { this._ktEntries = Object.fromEntries(l.map((e) => [e.entry_id, e.domain])); })
      .catch(() => { this._ktEntries = {}; })
      .finally(() => { this._ktEntLoading = false; });
  }

  // Ports, die Home Assistant als eigene Geraete fuehrt (z. B. UniFi „Port 5“), nicht als Ziel anbieten
  _ktIsPortDev(d) { return !!(d && /^port\s*\d+$/i.test((d.name || "").trim())); }

  _ktDomTitle(dom) {
    let t = "";
    try { t = this._hass.localize(`component.${dom}.title`); } catch (e) { t = ""; }
    return t || { unifi: "UniFi Network", fritz: "FRITZ!Box Tools", mqtt: "MQTT", zha: "Zigbee (ZHA)", tplink_omada: "TP-Link Omada", mikrotik: "MikroTik" }[dom] || dom;
  }

  _ktSearch(q) {
    q = (q || "").trim().toLowerCase();
    if (q.length < 2) return [];
    const areas = this._hass.areas || {};
    const out = [];
    this._ktLoadEntries();
    for (const d of Object.values(this._hass.devices || {})) {
      if (d.entry_type === "service" || this._ktIsPortDev(d)) continue;
      const doms = this._ktIntegrations(d.id);
      const hay = [d.name, d.name_by_user, d.manufacturer, d.model, (areas[d.area_id] || {}).name, ...doms, ...doms.map((x) => this._ktDomTitle(x))]
        .filter(Boolean).join(" ").toLowerCase();
      if (!hay.includes(q)) continue;
      const nm = (d.name_by_user || d.name || "?");
      const ports = this._ktPorts(d.id).length;
      // Treffer im Namen zaehlen mehr als Treffer im Bereich; Geraete mit Ports (Switches, Router) zuerst
      const score = (nm.toLowerCase().startsWith(q) ? 0 : nm.toLowerCase().includes(q) ? 1 : 2) * 2 + (ports ? 0 : 1);
      out.push({ id: d.id, name: nm, area: (areas[d.area_id] || {}).name || "", dom: doms[0] || "", ports, score,
        client: /tracked device/i.test(d.model || "") ? 1 : 0 });
    }
    out.sort((a, b) => a.score - b.score || a.client - b.client || a.name.localeCompare(b.name));
    return out;
  }

  // Wohin ein Port in Home Assistant gehoert: eigenes Geraet (UniFi „Port 5“) oder sonst eine Entitaet des Geraets
  _ktPortTarget(devId, num) {
    const me = (this._hass.devices || {})[devId] || {};
    const macs = new Set(((me.connections) || []).filter((c) => c[0] === "mac").map((c) => String(c[1]).toLowerCase()));
    for (const d of Object.values(this._hass.devices || {})) {
      if (d.id === devId) continue;
      const m = /^port\s*(\d{1,3})/i.exec(d.name || "");
      if (d.via_device_id === devId && m && Number(m[1]) === num) return { device: d.id };
      for (const idf of d.identifiers || []) {
        const k = /^port-([0-9a-f:]{17})_(\d{1,3})$/i.exec(String(idf[1] || ""));
        if (k && macs.has(k[1].toLowerCase()) && Number(k[2]) === num) return { device: d.id };
      }
    }
    const re = new RegExp(`port[ _-]?${num}(?!\\d)`, "i");
    const ents = Object.values(this._hass.entities || {}).filter((e) => e.device_id === devId && re.test(e.entity_id));
    // Schalter (Port an/aus, PoE) zuerst, sonst die erste passende Entitaet
    const e = ents.find((x) => x.entity_id.startsWith("switch.")) || ents[0];
    return e ? { entity: e.entity_id } : null;
  }

  _ktPorts(devId) {
    const nums = new Set();
    for (const e of Object.values(this._hass.entities || {})) {
      if (e.device_id !== devId) continue;
      const st = (this._hass.states || {})[e.entity_id];
      const label = [e.entity_id, e.name, st && st.attributes.friendly_name].filter(Boolean).join(" ");
      for (const m of label.matchAll(/port[ _-]?(\d{1,3})/gi)) nums.add(Number(m[1]));
    }
    // Ports als eigene Geraete: am Switch haengend (via_device) oder ueber die MAC des Switches (UniFi: „port-<MAC>_5“)
    const me = (this._hass.devices || {})[devId] || {};
    const macs = new Set(((me.connections) || []).filter((c) => c[0] === "mac").map((c) => String(c[1]).toLowerCase()));
    for (const d of Object.values(this._hass.devices || {})) {
      if (d.id === devId) continue;
      if (d.via_device_id === devId) {
        const m = /^port\s*(\d{1,3})/i.exec(d.name || "");
        if (m) nums.add(Number(m[1]));
      }
      for (const idf of d.identifiers || []) {
        const m = /^port-([0-9a-f:]{17})_(\d{1,3})$/i.exec(String(idf[1] || ""));
        if (m && macs.has(m[1].toLowerCase())) nums.add(Number(m[2]));
      }
    }
    return [...nums].sort((a, b) => a - b);
  }

  _ktResultsHtml(list) {
    if (!list.length) return (this._kt || {}).q && this._kt.q.trim().length >= 2 ? '<div class="sub">Keine Treffer.</div>' : "";
    const n = (this._kt || {}).all ? list.length : Math.min(8, list.length);
    const rows = list.slice(0, n).map((x) => `<button class="ktrow" data-act="ktpick" data-dev="${this._esc(x.id)}">
        <span class="ktname">${this._esc(x.name)}</span>
        <span class="ktmeta">${[x.dom ? this._esc(this._ktDomTitle(x.dom)) : "", x.ports ? `${x.ports} Ports` : "", x.area ? this._esc(x.area) : ""].filter(Boolean).join(" · ")}</span>
      </button>`).join("");
    const more = list.length > n ? `<button class="flat ktmore" data-act="ktall">${list.length - n} weitere Treffer anzeigen ▾</button>` : "";
    return `<div class="sub">${list.length} Treffer – das passende Gerät antippen:</div><div class="ktlist">${rows}</div>${more}`;
  }

  // Beim Waehlen eines Geraets: schon eingetippter eigener QR-Inhalt bleibt, sonst Link zum Ziel
  _ktPickMode() {
    const kt = this._kt || {};
    return kt.qrMode === "own" || (!kt.dev && ((this._cable || {}).qr || "").trim()) ? "own" : "dev";
  }

  _ktQrHtml() {
    const kt = this._kt || {};
    if (!kt.dev) {
      // Ohne Ziel: gleich ein freies Feld, leer = kein QR-Code
      return `<label class="row">QR-Code (optional) <input id="kqr" class="wide" placeholder="z. B. Zielport, Patchfeld oder Webadresse" value="${this._esc(this._cable.qr || "")}"/></label>
      <div class="sub">Leer lassen, dann kommt kein QR-Code aufs Label.</div>
      ${this._qrPosCtrl("jok", this._jo || {})}`;
    }
    const mode = kt.qrMode !== undefined ? kt.qrMode : ((this._cable.qr || "").trim() ? "own" : "");
    return `<label class="row">QR-Code <select id="ktqrmode">
        <option value="" ${mode === "" ? "selected" : ""}>Kein QR-Code</option>
        ${kt.dev ? `<option value="dev" ${mode === "dev" ? "selected" : ""}>Link zum Ziel in Home Assistant</option>` : ""}
        <option value="own" ${mode === "own" ? "selected" : ""}>Eigener Inhalt …</option></select></label>
      ${mode === "own" ? `<label class="row">QR-Inhalt <input id="kqr" class="wide" placeholder="z. B. Zielport, Patchfeld oder Webadresse" value="${this._esc(this._cable.qr || "")}"/></label>` : ""}
      ${mode === "dev" && kt.dev ? `<div class="sub">${(() => {
        const pt = /^\d+$/.test((kt.port || "").trim()) ? this._ktPortTarget(kt.dev, Number(kt.port)) : null;
        return pt ? "Der QR-Code öffnet in Home Assistant den gewählten Port." : "Der QR-Code öffnet die Seite des Geräts in Home Assistant – wie bei den Gerätelabels.";
      })()}</div>` : ""}
      ${mode ? this._qrPosCtrl("jok", this._jo || {}) : ""}`;
  }

  // ----- Geraete-QR-Code scannen: in der Home-Assistant-App mit dem Scanner der App, sonst mit der Kamera des Browsers -----
  _ktScanMsg(msg, err) {
    this._kt = { ...(this._kt || {}), scanMsg: msg, scanErr: !!err, open: true };
    this._render();
  }

  async _ktScan() {
    const ext = this._hass && this._hass.auth && this._hass.auth.external;
    if (ext && ext.config && ext.config.hasBarCodeScanner && typeof ext.fireMessage === "function") {
      this._ktScanApp(ext);
      return;
    }
    if (!("BarcodeDetector" in window)) {
      this._ktScanMsg("Dieser Browser kann keine QR-Codes lesen. Nimm die Home-Assistant-App auf dem Handy oder Chrome.", true);
      return;
    }
    let fmts = [];
    try { fmts = await window.BarcodeDetector.getSupportedFormats(); } catch (e) { fmts = []; }
    if (!fmts.includes("qr_code")) {
      this._ktScanMsg("Dieser Browser kann keine QR-Codes lesen. Nimm die Home-Assistant-App auf dem Handy oder Chrome.", true);
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this._ktScanMsg("Keine Kamera verfügbar.", true);
      return;
    }
    this._ktScanCam();
  }

  // Scanner der Home-Assistant-App (Android und iOS): Ergebnis kommt als Befehl über die Verbindung zur App
  _ktScanApp(ext) {
    const orig = ext._commandHandler;
    const done = () => { ext._commandHandler = orig; };
    ext._commandHandler = (msg) => {
      if (msg && (msg.command === "bar_code/scan_result" || msg.command === "bar_code/aborted")) {
        try { ext.fireMessage({ id: msg.id, type: "result", success: true, result: null }); } catch (e) { /* egal */ }
        if (msg.command === "bar_code/scan_result") {
          if (msg.payload && msg.payload.format && msg.payload.format !== "qr_code") {
            try { ext.fireMessage({ type: "bar_code/notify", payload: { message: tr("Das ist kein QR-Code.") } }); } catch (e) { /* egal */ }
            return true;
          }
          done();
          try { ext.fireMessage({ type: "bar_code/close" }); } catch (e) { /* egal */ }
          this._ktScanned((msg.payload && msg.payload.rawValue) || "");
        } else {
          done();
        }
        return true;
      }
      return orig ? orig(msg) : false;
    };
    ext.fireMessage({ type: "bar_code/scan", payload: {
      title: tr("Geräte-QR-Code scannen"),
      description: tr("Halte die Kamera auf den QR-Code am Gerät."),
      alternative_option_label: tr("Abbrechen") } });
  }

  // Kamera im Browser: Vollbild ausserhalb des Panels, damit das regelmaessige Neuzeichnen sie nicht schliesst
  async _ktScanCam() {
    const box = document.createElement("div");
    box.style.cssText = "position:fixed;inset:0;z-index:10000;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:var(--paper-font-body1_-_font-family,sans-serif)";
    box.innerHTML = `<div style="color:#fff;font-size:1.1em;text-align:center;padding:0 16px">${tr("Halte die Kamera auf den QR-Code am Gerät.")}</div>
      <video playsinline muted autoplay style="max-width:100%;max-height:70vh;border:3px solid #fff;border-radius:8px"></video>
      <button style="font-size:1.1em;padding:10px 26px;border-radius:8px;border:2px solid #fff;background:#333;color:#fff;cursor:pointer">${tr("Abbrechen")}</button>`;
    document.body.appendChild(box);
    const video = box.querySelector("video");
    let stream = null, stop = false;
    const close = () => {
      stop = true;
      if (stream) stream.getTracks().forEach((t) => t.stop());
      box.remove();
    };
    box.querySelector("button").addEventListener("click", close);
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
    } catch (e) {
      close();
      this._ktScanMsg("Die Kamera ließ sich nicht öffnen. Bitte den Zugriff auf die Kamera erlauben.", true);
      return;
    }
    if (stop) { stream.getTracks().forEach((t) => t.stop()); return; }
    video.srcObject = stream;
    try { await video.play(); } catch (e) { /* startet trotzdem */ }
    const det = new window.BarcodeDetector({ formats: ["qr_code"] });
    while (!stop) {
      try {
        if (video.readyState >= 2) {
          const codes = await det.detect(video);
          if (codes && codes.length && codes[0].rawValue) { const v = codes[0].rawValue; close(); this._ktScanned(v); return; }
        }
      } catch (e) { /* naechster Versuch */ }
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  // Port-Geraet (z. B. UniFi „Port 5“) auf Switch und Portnummer zurueckfuehren
  _ktPortOf(devId) {
    const devs = this._hass.devices || {};
    const d = devs[devId];
    if (!d) return null;
    const m = /^port\s*(\d{1,3})/i.exec((d.name_by_user || d.name || "").trim()) || /^port\s*(\d{1,3})/i.exec((d.name || "").trim());
    for (const idf of d.identifiers || []) {
      const u = /^port-([0-9a-f:]{17})_(\d{1,3})$/i.exec(String(idf[1] || ""));
      if (u) {
        const mac = u[1].toLowerCase();
        const par = Object.values(devs).find((x) => x.id !== devId && (x.connections || []).some((c) => c[0] === "mac" && String(c[1]).toLowerCase() === mac));
        if (par) return { dev: par.id, port: u[2] };
      }
    }
    if (m && d.via_device_id && devs[d.via_device_id]) return { dev: d.via_device_id, port: m[1] };
    return null;
  }

  // Gelesenen Inhalt einem Geraet (und Port) zuordnen
  _ktMatch(raw) {
    const devs = this._hass.devices || {};
    const ents = this._hass.entities || {};
    const text = String(raw || "").trim();
    const fromDev = (id) => {
      if (!devs[id]) return null;
      return this._ktPortOf(id) || { dev: id, port: "" };
    };
    const fromEnt = (eid) => {
      const e = ents[eid];
      if (!e || !e.device_id || !devs[e.device_id]) return null;
      const pd = this._ktPortOf(e.device_id);
      if (pd) return pd;
      const st = (this._hass.states || {})[eid];
      const label = [eid, e.name, st && st.attributes.friendly_name].filter(Boolean).join(" ");
      const pm = /port[ _-]?(\d{1,3})/i.exec(label);
      return { dev: e.device_id, port: pm && this._ktPorts(e.device_id).includes(Number(pm[1])) ? pm[1] : "" };
    };
    let m = /\/config\/devices\/device\/([0-9a-z]+)/i.exec(text);
    if (m) return fromDev(m[1]);
    let q = "";
    try { const u = new URL(text); q = u.searchParams.get("search") || u.searchParams.get("entity_id") || ""; } catch (e) { q = ""; }
    if (!q) { m = /\/config\/entities\/(?:entity\/)?([a-z_]+\.[0-9a-z_]+)/i.exec(text); if (m) q = m[1]; }
    if (q && ents[q]) return fromEnt(q);
    if (ents[text]) return fromEnt(text);
    if (devs[text]) return fromDev(text);
    // MAC-Adresse irgendwo im Inhalt
    const hex = (text.match(/[0-9a-f]{2}(?:[:\-]?[0-9a-f]{2}){5}/i) || [""])[0].replace(/[^0-9a-f]/gi, "").toLowerCase();
    if (hex.length === 12) {
      const mac = hex.match(/../g).join(":");
      const d = Object.values(devs).find((x) => (x.connections || []).some((c) => c[0] === "mac" && String(c[1]).toLowerCase() === mac));
      if (d) return fromDev(d.id);
    }
    // Seriennummer
    const sn = Object.values(devs).find((x) => x.serial_number && text && String(x.serial_number).trim().toLowerCase() === text.toLowerCase());
    if (sn) return fromDev(sn.id);
    return null;
  }

  _ktScanned(raw) {
    this._readCable();
    const text = String(raw || "").trim();
    if (!text) { this._ktScanMsg("Kein QR-Code gelesen.", true); return; }
    const hit = this._ktMatch(text);
    const kt = this._kt || {};
    if (hit) {
      this._kt = { ...kt, dev: hit.dev, port: hit.port ? String(hit.port) : "", portCustom: false, all: false, open: true,
        qrMode: this._ktPickMode() };
      this._ktFill(); this._kprev = "";
      const d = (this._hass.devices || {})[hit.dev] || {};
      const name = d.name_by_user || d.name || "";
      this._ktScanMsg(hit.port ? `Erkannt: ${name} · Port ${hit.port}` : `Erkannt: ${name}`, false);
      return;
    }
    // Nichts Eindeutiges: Inhalt als Suchbegriff
    this._kt = { ...kt, dev: "", port: "", portCustom: false, all: false, open: true, q: text.length > 80 ? text.slice(0, 80) : text };
    this._ktFill(); this._kprev = "";
    this._ktScanMsg("Kein passendes Gerät gefunden. Der gelesene Inhalt steht jetzt im Suchfeld.", true);
  }

  _ktHtml() {
    const kt = this._kt || (this._kt = { q: "", dev: "", port: "" });
    let pick = "";
    if (kt.dev) {
      const ports = this._ktPorts(kt.dev);
      const custom = kt.port && !ports.includes(Number(kt.port));
      const doms = this._ktIntegrations(kt.dev);
      pick = `<div class="ktcard"><div><div class="ktname">${this._esc(this._ktTarget().split(" · ")[0])}</div>
          <div class="ktmeta">${[doms[0] ? this._esc(this._ktDomTitle(doms[0])) : "", ports.length ? `${ports.length} Ports` : ""].filter(Boolean).join(" · ")}</div></div>
          <button data-act="ktclear" class="outline">Anderes Gerät</button></div>
        ${ports.length && !kt.portCustom && !custom
          ? `<label class="row">Port <select id="ktportsel"><option value="">– kein Port –</option>${ports.map((n) =>
              `<option value="${n}" ${String(n) === String(kt.port) ? "selected" : ""}>Port ${n}</option>`).join("")}<option value="__own">Eigene Angabe …</option></select></label>`
          : `<label class="row">Port <input id="ktport" placeholder="z. B. 5 oder LAN 2" value="${this._esc(kt.port || "")}"/></label>`}`;
    }
    const scan = `<div class="ktscan"><button data-act="ktscan" class="outline">📷 Geräte-QR-Code scannen</button>
        <span class="sub">Liest den QR-Code auf dem Gerät, zum Beispiel ein Gerätelabel von P-Toucher.</span></div>
        ${kt.scanMsg ? `<div class="${kt.scanErr ? "prndown" : "ktok"}">${this._esc(kt.scanMsg)}</div>` : ""}`;
    return `<details class="frame" ${kt.dev || kt.open !== false ? "open" : ""} data-kt="1"><summary><h4>Ziel: Gerät, Port und QR-Code</h4></summary>
        ${scan}
        ${kt.dev ? pick : `<label class="row">Gerät suchen <input id="ktq" class="wide" placeholder="Name, Bereich oder Integration – z. B. Fritz, UniFi, Switch Flur" value="${this._esc(kt.q || "")}"/></label>
        <div class="ktres">${this._ktResultsHtml(this._ktSearch(kt.q))}</div>`}
        ${this._ktQrHtml()}
        <div class="sub">Optional: So steht auf dem Kabellabel auch, wohin das Kabel führt – etwa „Switch Flur · Port 5“ beim Netzwerkkabel oder „Steckdose Küche“ beim Stromkabel. Das Ziel wird hinter den Text gesetzt.</div>
      </details>`;
  }

  _customPayload() {
    const c = this._custom;
    // Nur so viele Zeilen, wie aufs eingelegte Band passen
    return { lines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => c["l" + i] || "").filter((x) => x.trim()), qr: c.qrOn ? c.qr.trim() : "" };
  }

  // Eigenes Label und Kabellabel: gemeinsame Vorschau und gemeinsamer Druck
  _labelReq(cable) {
    this._readCustom();
    this._customJo();
    const jp = this._joPayload();
    const extra = { opts: jp.opts, copies: jp.copies, ...(jp.printer ? { printer: jp.printer } : {}) };
    if (cable) {
      this._readCable();
      const c = this._cablePayload();
      if (!c.text && !c.qr && !jp.opts.image) return { err: "Bitte Text, QR-Code oder ein Bild fürs Kabellabel angeben." };
      return { prev: { lines: [c.text], cable: c, opts: jp.opts }, print: { lines: [], qr: "", cable: c, ...extra } };
    }
    const p = this._customPayload();
    if (!p.lines.length && !p.qr && !jp.opts.image) return { err: "Bitte Text, QR-Inhalt oder ein Bild eingeben." };
    return { prev: { lines: p.lines, qr_text: p.qr, orientation: jp.opts.orientation, opts: jp.opts, ...(jp.printer ? { printer: jp.printer } : {}) },
      // In den Verlauf nur, was hier auf der Seite entstanden ist – nicht „Erneut drucken“ aus „Gedruckt“
      print: { lines: p.lines, qr: p.qr, history: !this._noHist, ...extra } };
  }

  async _labelPreview(cable) {
    const key = cable ? "_kprev" : "_cprev";
    const req = this._labelReq(cable);
    if (req.err) { this[key] = ""; this._msg = this._cmsg = req.err; this._render(); return; }
    try {
      const font = req.prev.opts.font || (this._cfg && this._cfg.settings.font) || "system";
      const r = await this._hass.callWS({ type: "ptoucher/preview", font, qr: false, ...req.prev });
      this[key] = "data:image/png;base64," + r.png;
      this._msg = this._cmsg = "";
    } catch (e) {
      this._msg = this._cmsg = "Vorschau fehlgeschlagen: " + (e.message || e);
    }
    this._render();
  }

  async _labelPrint(cable) {
    const req = this._labelReq(cable);
    if (req.err) { this._msg = this._cmsg = req.err; this._render(); return; }
    try {
      const r = await this._printWS({ type: "ptoucher/print_custom", ...req.print });
      this._msg = this._cmsg = `Druckauftrag ${r.job} ist in der Warteschlange.`; this._follow(r);
    } catch (e) {
      this._msg = this._cmsg = "Druckauftrag fehlgeschlagen: " + (e.message || e);
    }
    await this._load();
  }

  // Druckoptionen auf der Seite „Eigenes Label“: vorbelegt mit den Einstellungen
  _customJo() {
    if (this._joFor !== "custom" || !this._jo) { this._initJo({}); this._joFor = "custom"; }
    if (!this._images && !this._imgLoading) {
      this._imgLoading = true;
      this._loadImages().then(() => { this._imgLoading = false; this._readCustom(); this._readCable(); this._render(); });
    }
  }

  async _customHist(act, cid) {
    const h = (this._data.custom || []).find((x) => x.id === cid);
    if (!h) return;
    this._readCustom(); this._readCable();
    if (act === "chuse") {
      // Text, QR-Code und Optionen in die Felder oben holen
      const l = h.lines || [];
      this._custom = { ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => ["l" + i, l[i - 1] || ""])), qrOn: !!h.qr, qr: h.qr || "" };
      this._customJo();
      Object.assign(this._jo, h.opts || {});
      this._cprev = ""; this._render(); return;
    }
    if (act === "chdel") {
      await this._hass.callWS({ type: "ptoucher/custom", action: "delete", custom_id: cid });
      await this._load(); return;
    }
    try {
      const r = await this._printWS({ type: "ptoucher/custom", action: "print", custom_id: cid });
      this._msg = `Druckauftrag ${r.job} ist in der Warteschlange.`; this._follow(r);
    } catch (e) {
      this._msg = "Druckauftrag fehlgeschlagen: " + (e.message || e);
    }
    await this._load();
  }

  // Druckdialog unter „Eigenes Label“ bzw. „Kabellabel“ – wie bei den Geraeten: erst „Jetzt drucken“, auf Wunsch alle Optionen
  _cprBox(kind) {
    if (this._cpr !== kind) return "";
    const more = !!this._cprMore;
    return `<div class="cprbox">
      ${this._prnHint((this._jo || {}).printer, more)}
      ${more ? `<div class="sub">${this._cprLast ? "Vorbelegt mit den Optionen vom letzten Druck. Gilt nur für diesen Druck." : "Vorbelegt mit den Einstellungen. Gilt nur für diesen Druck."} <button data-act="joresetc" class="outline jodef">Auf Standard zurücksetzen</button></div>
        <div class="jomore">${this._joSections("printer")}${this._joSections("look")}</div>
        <button data-act="${kind}go" class="primary">Mit diesen Optionen drucken</button>`
        : `<div class="jostd"><button data-act="${kind}go" class="primary">Jetzt drucken</button> <span class="sub">Wie in den Einstellungen</span></div>`}
      <div style="margin-top:8px"><button data-act="cprmore" class="flat">${more ? "Optionen ausblenden ▴" : "Alle Optionen ▾"}</button>
        <button data-act="cprclose" class="flat">Abbrechen</button></div>
    </div>`;
  }

  // Vorschaubilder fuer den Verlauf eigener Labels: einmal laden, dann aus dem Zwischenspeicher
  // Vorschaubilder in den Listen? (Einstellung; ab Werk an)
  _prevOn() { return ((this._cfg && this._cfg.settings) || {}).show_previews !== false; }

  // Expertenmodus (Einstellung; ab Werk aus): ohne ihn sind Feineinstellungen ausgeblendet
  _expert() { return ((this._cfg && this._cfg.settings) || {}).expert_mode === true; }
  _xHide() { return this._expert() ? "" : "hidden"; }

  _prevChk() {
    return `<label class="pprev" title="${this._esc(INFO.show_previews)}"><input type="checkbox" class="pprevchk" ${this._prevOn() ? "checked" : ""}/> Vorschau laden</label>`;
  }

  _hpKey(h) { return `${h.id}|${JSON.stringify([h.lines, h.qr, h.opts || {}])}`; }

  async _loadHistPrev() {
    if (this._hpBusy || !this._prevOn()) return;
    const hist = this._data.custom || [];
    this._histPrev = this._histPrev || {};
    const todo = hist.filter((h) => !(this._hpKey(h) in this._histPrev));
    if (!todo.length) return;
    this._hpBusy = true;
    try {
      for (const h of todo) {
        const o = h.opts || {};
        const font = o.font || (this._cfg && this._cfg.settings.font) || "system";
        try {
          const r = await this._hass.callWS({ type: "ptoucher/preview", font, qr: false, lines: h.lines || [], qr_text: h.qr || "",
            ...(o.orientation ? { orientation: o.orientation } : {}), opts: o });
          this._histPrev[this._hpKey(h)] = "data:image/png;base64," + r.png;
        } catch (e) {
          this._histPrev[this._hpKey(h)] = "";
          continue;
        }
        const td = [...this.shadowRoot.querySelectorAll("td.hprev")][hist.indexOf(h)];
        if (td) td.innerHTML = `<img src="${this._histPrev[this._hpKey(h)]}" alt=""/>`;
      }
    } finally { this._hpBusy = false; }
  }

  // Gedruckte eigene Labels und Kabellabel (Reiter Labels → Gedruckt)
  _lpKey(it) { return `L${it.id}|${JSON.stringify([it.kind, it.lines, it.qr, it.cable, it.opts || {}])}`; }

  // Reiter Gedruckt: Geraetelabels, eigene Labels und Kabellabel in einer Liste, mit Filter nach Herkunft
  _printedHtml() {
    const devs = this._data.printed || [];
    const L = this._data.labels || [];
    const f = this._pf || "all";
    const n = { all: devs.length + L.length, device: devs.length, custom: L.filter((x) => x.kind === "custom").length, cable: L.filter((x) => x.kind === "cable").length };
    const bar = `<div class="pfilter">${[["all", "Alle"], ["device", "Gerätelabels"], ["custom", "Eigene Labels"], ["cable", "Kabellabel"]].map(([k, l]) =>
      `<button data-act="pfilter" data-pf="${k}" class="${f === k ? "on" : ""}">${l} (${n[k]})</button>`).join("")}
      ${this._prevChk()}</div>
      ${this._lhmsg ? `<div class="cmsg">${this._esc(this._lhmsg)}</div>` : ""}`;
    const rows = [];
    if (f === "all" || f === "device") for (const r of devs) rows.push({ at: r.printed_at || 0, html: () => this._rowHtml(r), dev: r });
    if (f !== "device") for (const it of L) if (f === "all" || f === it.kind) rows.push({ at: it.at || 0, html: () => this._labelRowHtml(it) });
    if (!rows.length) return bar + '<div class="empty">Noch nichts gedruckt.</div>';
    rows.sort((a, b) => b.at - a.at);
    const dr = rows.filter((x) => x.dev);
    const all = dr.length && dr.every((x) => this._sel.has(x.dev.device_id));
    return bar + `<table><thead><tr><th class="c">${dr.length ? `<input type="checkbox" class="selall" ${all ? "checked" : ""} title="Alle auswählen"/>` : ""}</th><th>Name</th><th>Bereich</th><th>Hersteller / Modell</th><th>Integration</th>
      <th>Gedruckt am</th><th>Gedruckt</th><th></th></tr></thead><tbody>${rows.map((x) => x.html()).join("")}</tbody></table>`;
  }

  _labelRowHtml(it) {
    const kindL = { custom: "Eigenes Label", cable: "Kabellabel" };
    const txt = it.kind === "cable" ? ((it.cable || {}).text || "").split("\n").join(" · ") : (it.lines || []).join(" · ");
    const qr = it.kind === "cable" ? (it.cable || {}).qr : it.qr;
    const pv = (this._histPrev || {})[this._lpKey(it)];
    const at = it.at ? new Date(it.at * 1000).toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" }) : "";
    return `<tr>
        <td class="c"></td>
        <td>${this._prevOn() ? `<div class="hprev" data-lid="${it.id}">${pv ? `<img src="${pv}" alt="Vorschau"/>` : '<span class="sub">Vorschau …</span>'}</div>` : ""}
          <b>${this._esc(txt || (qr ? "nur QR-Code" : ""))}</b>${qr ? '<span class="sub"> · QR</span>' : ""}</td>
        <td></td>
        <td>${kindL[it.kind] || it.kind}</td>
        <td></td>
        <td>${this._esc(at)}</td>
        <td class="c">✔</td>
        <td class="btns"><button data-act="lhprint" data-lid="${it.id}" class="primary">Erneut drucken</button>
          <button data-act="lhdel" data-lid="${it.id}" class="flat">Löschen</button></td>
      </tr>`;
  }

  // Vorschau eines Auftrags in der Warteschlange (Streifen und Vorschub ohne Vorschau)
  _qpReq(j) {
    if (j.feed || (j.items && j.items.length)) return null;
    const o = j.opts || {};
    const font = o.font || (this._cfg && this._cfg.settings.font) || "system";
    if (j.cable) return { font, qr: false, lines: [j.cable.text || ""], cable: j.cable, opts: o };
    if (j.device_id) return { font, device_id: j.device_id, ...(j.fields ? { fields: j.fields } : {}), ...(j.texts ? { texts: j.texts } : {}), opts: o, ...(o.orientation ? { orientation: o.orientation } : {}) };
    if ((j.lines || []).length || j.qr_text) return { font, qr: false, lines: j.lines || [], qr_text: j.qr_text || "", opts: o, ...(o.orientation ? { orientation: o.orientation } : {}) };
    return null;
  }

  _qpKey(j) { return `Q${j.id}|${JSON.stringify([j.lines, j.qr_text, j.cable, j.opts || {}])}`; }

  _dpKey(r) { return `D${r.device_id}|${JSON.stringify([r.name_by_user || r.name, r.area_name, r.last || null])}`; }

  async _loadLabelPrev() {
    if (this._lpBusy) return;
    if (!this._cfg) {
      // Einstellung „Vorschau laden“ erst kennen, bevor Bilder berechnet werden
      this._lpBusy = true;
      try { this._cfg = await this._hass.callWS({ type: "ptoucher/settings" }); } catch (e) { /* ohne */ }
      this._lpBusy = false;
      this._render();
      return;
    }
    if (!this._prevOn()) return;
    const L = this._data.labels || [];
    this._histPrev = this._histPrev || {};
    const todo = L.filter((it) => !(this._lpKey(it) in this._histPrev));
    const tab = this._tab;
    const devs = (tab === "printed" ? (this._data.printed || []) : tab === "hidden" ? (this._data.hidden || []) : tab === "new" ? [...(this._data.new || []), ...(this._search || [])] : [])
      .filter((r) => !(this._dpKey(r) in this._histPrev));
    const jobs = tab === "queue" ? (this._data.queue || []).filter((j) => j.status !== "fertig" && this._qpReq(j) && !(this._qpKey(j) in this._histPrev)) : [];
    if (tab !== "printed") todo.length = 0;
    if (!todo.length && !devs.length && !jobs.length) return;
    this._lpBusy = true;
    try {
      // Auftraege in der Warteschlange
      for (const j of jobs) {
        const req = this._qpReq(j);
        try {
          const res = await this._hass.callWS({ type: "ptoucher/preview", ...req });
          this._histPrev[this._qpKey(j)] = "data:image/png;base64," + res.png;
        } catch (e) { this._histPrev[this._qpKey(j)] = ""; continue; }
        if (this._tab !== tab) break;
        const box = this.shadowRoot.querySelector(`div.hprev[data-job="${j.id}"]`);
        if (box && this._histPrev[this._qpKey(j)]) box.innerHTML = `<img src="${this._histPrev[this._qpKey(j)]}" alt=""/>`;
      }
      // Geraetelabels: so, wie sie zuletzt gedruckt wurden (Felder, Texte und Optionen vom letzten Druck)
      for (const r of devs) {
        const last = r.last || {};
        const o = last.opts || {};
        const font = o.font || (this._cfg && this._cfg.settings.font) || "system";
        try {
          const res = await this._hass.callWS({ type: "ptoucher/preview", font, device_id: r.device_id,
            ...(last.fields ? { fields: last.fields } : {}), ...(last.texts ? { texts: last.texts } : {}), opts: o,
            ...(o.orientation ? { orientation: o.orientation } : {}) });
          this._histPrev[this._dpKey(r)] = "data:image/png;base64," + res.png;
        } catch (e) { this._histPrev[this._dpKey(r)] = ""; continue; }
        if (this._tab !== tab) break;
        const box = this.shadowRoot.querySelector(`div.hprev[data-dev="${r.device_id}"]`);
        if (box && this._histPrev[this._dpKey(r)]) box.innerHTML = `<img src="${this._histPrev[this._dpKey(r)]}" alt=""/>`;
      }
      for (const it of todo) {
        const o = it.opts || {};
        const font = o.font || (this._cfg && this._cfg.settings.font) || "system";
        const req = it.kind === "cable"
          ? { lines: [(it.cable || {}).text || ""], cable: it.cable || {} }
          : { lines: it.lines || [], qr_text: it.qr || "", ...(o.orientation ? { orientation: o.orientation } : {}) };
        try {
          const r = await this._hass.callWS({ type: "ptoucher/preview", font, qr: false, opts: o, ...req });
          this._histPrev[this._lpKey(it)] = "data:image/png;base64," + r.png;
        } catch (e) { this._histPrev[this._lpKey(it)] = ""; continue; }
        if (this._tab !== "printed") break;
        const box = this.shadowRoot.querySelector(`div.hprev[data-lid="${it.id}"]`);
        if (box && this._histPrev[this._lpKey(it)]) box.innerHTML = `<img src="${this._histPrev[this._lpKey(it)]}" alt=""/>`;
      }
    } finally { this._lpBusy = false; }
  }

  _customHtml() {
    const c = this._custom;
    if (!this._cfg && !this._cfgLoading) {
      // Schriften und Standardwerte fuer die Druckoptionen nachladen
      this._cfgLoading = true;
      this._hass.callWS({ type: "ptoucher/settings" }).then(async (cfg) => { this._cfg = cfg; await this._loadImages(); this._joFor = null; this._render(); })
        .catch(() => {}).finally(() => { this._cfgLoading = false; });
    }
    this._customJo();
    const hist = this._data.custom || [];
    const frameL = Object.fromEntries(FRAMES);
    const customSec = `      <section>
        <h3>Eigenes Label ${this._tapeHint()}</h3>
        <div class="sub">Freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).</div>
        ${[1, 2, 3, 4].map((i) => `<label class="row">Zeile ${i} <input id="cl${i}" class="wide cline" value="${this._esc(c["l" + i] || "")}"/></label>`).join("")}
        <details class="xlines" ${[5, 6, 7, 8, 9, 10, 11, 12].some((i) => (c["l" + i] || "").trim()) || this._cxOpen ? "open" : ""} data-cx="1"><summary>Weitere Zeilen (5 bis 12)</summary>
          ${[5, 6, 7, 8, 9, 10, 11, 12].map((i) => `<label class="row">Zeile ${i} <input id="cl${i}" class="wide cline" value="${this._esc(c["l" + i] || "")}"/></label>`).join("")}
        </details>
        <label class="row"><input type="checkbox" id="cqron" ${c.qrOn ? "checked" : ""}/> QR-Code dazu</label>
        <label class="row">QR-Inhalt <input id="cqr" class="wide" placeholder="z. B. https://..." value="${this._esc(c.qr)}"/></label>
        ${this._qrPosCtrl("jo", this._jo || {})}
        <details class="frame" ${(this._jo || {}).image || this._iconOpen === "jo" ? "open" : ""}><summary><h4>Bild</h4></summary>
          ${this._imgCtrls("jo", this._jo || {})}
        </details>
        <div style="margin-top:8px">
          <button data-act="cprev">Vorschau</button>
          <button data-act="cprint" class="primary">Drucken …</button>
          <button data-act="creset" class="outline">Alles zurücksetzen</button>
        </div>
        ${this._cmsg ? `<div class="cmsg">${this._esc(this._cmsg)}</div>` : ""}
        ${this._cprBox("c")}
        ${this._cprev ? `<img class="preview" src="${this._cprev}" alt="Vorschau"/>` : ""}
      </section>
`;
    const cableSec = `      <section>
        <h3>Kabellabel</h3>
        <div class="sub">Erst das Ziel wählen – Gerät und Port landen dann von selbst im Text. Den Text kannst du danach noch ändern.</div>
        ${this._ktHtml()}
        <label class="row">Text auf dem Label <textarea id="ktext" class="wide ktext" rows="2" placeholder="z. B. Server oder USW Flur – neue Zeile mit der Eingabetaste">${this._esc(this._cable.text)}</textarea></label>
        <div class="row" style="margin-top:-2px"><button data-act="ktxdel" class="flat">Text löschen</button></div>
        <div class="sub">${this._cable.edited ? (this._cable.text.trim() ? "Selbst geändert – ein neues Ziel überschreibt den Text nicht mehr." : "Ohne Text – aufs Label kommen nur QR-Code und Bild.") : "Wird aus Ziel und Port vorbelegt."}</div>
        <label class="row">Art <select id="kkind">
          <option value="flag" ${this._cable.kind === "flag" ? "selected" : ""}>Fahne</option>
          <option value="wrap" ${this._cable.kind === "wrap" ? "selected" : ""}>Umwickeln</option></select></label>
        <label class="row">Kabeldurchmesser (mm) <input id="kdia" type="number" min="1" max="60" step="0.5" value="${this._esc(this._cable.dia)}"/></label>
        <div class="sub">Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt. Aus dem Durchmesser ergibt sich die Länge.</div>
        <details class="frame" ${(this._jo || {}).image || this._iconOpen === "jok" ? "open" : ""}><summary><h4>Bild</h4></summary>
          ${this._imgCtrls("jok", this._jo || {})}
          <div class="sub">Bild sowie Lage von Bild und QR-Code gelten für eigenes Label und Kabellabel gemeinsam. Bei der Fahne wird das zweite Ende gespiegelt angeordnet.</div>
        </details>
        <div style="margin-top:8px">
          <button data-act="kprev">Vorschau</button>
          <button data-act="kprint" class="primary">Drucken …</button>
          <button data-act="kreset" class="outline">Alles zurücksetzen</button>
        </div>
        ${this._cmsg ? `<div class="cmsg">${this._esc(this._cmsg)}</div>` : ""}
        ${this._cprBox("k")}
        ${this._kprev ? `<img class="preview" src="${this._kprev}" alt="Vorschau"/>` : ""}
      </section>
`;
    const histSec = `      ${hist.length ? `<section><h3>Verlauf</h3>
        <div class="sub">Eigene Labels bleiben hier, bis du sie löschst.</div>
        <table><tbody>${hist.map((h) => `<tr>${this._prevOn() ? `<td class="hprev">${(this._histPrev || {})[this._hpKey(h)]
            ? `<img src="${this._histPrev[this._hpKey(h)]}" alt="Vorschau"/>` : '<span class="sub">Vorschau …</span>'}</td>` : ""}<td>${this._esc(h.lines.join(" · "))}${h.qr ? " · QR: " + this._esc(h.qr) : ""}${
          h.opts && h.opts.frame && h.opts.frame !== "none" ? ` <span class="sub">(${this._esc(frameL[h.opts.frame] || h.opts.frame)})</span>` : ""}</td>
          <td class="btns"><button data-act="chprint" data-cid="${h.id}" class="primary">Erneut drucken</button>
            <button data-act="chuse" data-cid="${h.id}" class="flat">Übernehmen</button>
            <button data-act="chdel" data-cid="${h.id}" class="flat">Löschen</button></td></tr>`).join("")}</tbody></table>
      </section>` : ""}
    `;
    // Eigenes Label und Kabellabel haben je einen eigenen Reiter
    return `<div class="settings">${this._tab === "cable" ? cableSec : customSec + histSec}</div>`;
  }

  _rowHtml(r) {
    const areas = this._areas();
    const id = this._esc(r.device_id);
    const shown = r.name_by_user || r.name;
    const opts = ['<option value="">– kein Bereich –</option>'].concat(areas.map((a) =>
      `<option value="${this._esc(a.area_id)}" ${a.area_id === r.area_id ? "selected" : ""}>${this._esc(a.name)}</option>`)).join("");
    const added = r.added ? new Date(r.added * 1000).toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" }) : "";
    const printedAt = r.printed_at ? new Date(r.printed_at * 1000).toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" }) : "";
    const open = this._open === r.device_id;
    const def = this._data.default_fields || ["name", "area", "qr"];
    const hideBtn = r.hidden
      ? `<button data-act="unhide" data-id="${id}" class="flat">Einblenden</button>`
      : (r.tracked ? `<button data-act="hide" data-id="${id}" class="flat" title="Ausblenden">Ausblenden</button>` : "");
    return `
      <tr class="${r.default_name ? "warn" : ""}">
        <td class="c"><input type="checkbox" class="sel" data-id="${id}" ${this._sel.has(r.device_id) ? "checked" : ""}/></td>
        <td>${(this._tab === "printed" || this._tab === "hidden" || this._tab === "new") && this._prevOn() ? `<div class="hprev" data-dev="${id}">${(this._histPrev || {})[this._dpKey(r)] ? `<img src="${this._histPrev[this._dpKey(r)]}" alt="Vorschau"/>` : '<span class="sub">Vorschau …</span>'}</div>` : ""}<b>${this._esc(shown)}</b>
          ${r.default_name ? '<div class="hint">nur Standardname – gegebenenfalls umbenennen</div>' : ""}
          ${this._entsHtml(r)}</td>
        <td>${this._esc(r.area_name || "")}</td>
        <td>${this._esc(r.manufacturer)}<br><span class="sub">${this._esc(r.model)}</span></td>
        <td>${this._esc(r.integration)}</td>
        ${this._tab === "hidden" ? "" : `<td>${this._esc(this._tab === "printed" ? printedAt : added)}</td>`}
        <td class="c">${r.printed ? "✔" : ""}</td>
        <td class="btns">
          <button data-act="opts" data-id="${id}" class="primary">${r.printed ? "Erneut drucken" : "Label drucken"}</button>
          <a href="/config/devices/device/${id}">Gerät</a>
          ${hideBtn}
        </td>
      </tr>
      ${open ? `<tr class="opts"><td colspan="${this._tab === "hidden" ? 7 : 8}"><div class="optwrap">${this._optsHtml(r, id, shown)}</div></td></tr>` : ""}`;
  }

  _initJo(r) {
    this._joFor = null;
    const st = (this._cfg && this._cfg.settings) || {};
    this._jo = {
      fields: [...(this._data.default_fields || ["name", "area", "qr"])],
      t_name: "", t_entity: "", t_area: "", t_integration: "", t_app: "", entCustom: false,
      font: st.font || "system", orientation: st.orientation || "horizontal", frame: st.frame || "none",
      auto_cut: !!st.auto_cut && !st.half_cut, half_cut: !!st.half_cut, chain: !!st.chain,
      high_res: !!st.high_res, mirror: !!st.mirror, invert: !!st.invert,
      image: st.image || "", image_pos: st.image_pos || "left", qr_pos: st.qr_pos || "auto",
      margin_mm: st.margin_mm ?? 2, trail_mm: st.trail_mm ?? 0, max_len_mm: st.max_len_mm || "",
      copies: st.copies || 1,
      printer: (this._data && this._data.default_printer) || "",
    };
    this._joMore = false;
    this._joLast = 0;
  }

  // Geraet: Druckdialog mit den Optionen vom letzten Druck vorbelegen (deutlich gekennzeichnet)
  _applyLast(id) {
    const d = this._data || {};
    const r = [...(d.new || []), ...(d.printed || []), ...(d.hidden || []), ...((this._search || {}).results || this._search || [])]
      .find((x) => x && x.device_id === id);
    const last = r && r.last;
    if (!last || !last.fields) return;
    const jo = this._jo;
    jo.fields = [...last.fields];
    for (const [k, v] of Object.entries(last.texts || {})) jo["t_" + k] = v;
    for (const [k, v] of Object.entries(last.opts || {})) if (v !== null && v !== undefined) jo[k] = k === "max_len_mm" && !v ? "" : v;
    jo.copies = last.copies || jo.copies;
    if (last.printer && this._printers().some((x) => x.id === last.printer)) jo.printer = last.printer;
    this._joLast = last.at || 1;
  }

  _lastWhen() {
    try { return new Date(this._joLast * 1000).toLocaleString(LANG === "en" ? "en-GB" : LANG, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }); } catch (e) { return ""; }
  }

  _optsHtml(r, id, shown) {
    const jo = this._jo || {};
    const st = (this._cfg && this._cfg.settings) || {};
    const fonts = (this._cfg && this._cfg.fonts) || [];
    const fl = (k) => (FIELDS.find(([f]) => f === k) || [k, k])[1];
    const oriL = { horizontal: "Horizontal (Text entlang des Bands)", vertical: "Vertikal (Text quer zum Band)", stacked: "Senkrecht (Buchstaben untereinander)" };
    const fontL = (fonts.find((f) => f.id === st.font) || {}).label || st.font || "";
    const defs = this._fieldsOrdered(this._data.field_order).map(([k]) => k).filter((k) => (this._data.default_fields || []).includes(k)).map(fl).join(", ");
    const summary = `${this._printers().length > 1 ? this._pname(this._data.default_printer) + " · " : ""}${defs.split(", ").map(tr).join(", ")} · ${tr(fontL)} · ${tr(oriL[st.orientation] || oriL.horizontal)}${
      st.frame && st.frame !== "none" ? " · " + tr(Object.fromEntries(FRAMES)[st.frame] || "") : ""} · ${st.copies || 1} ×`;
    const ck = (k, l) => `<label class="row chk"><input type="checkbox" class="jo" data-k="${k}" ${jo[k] ? "checked" : ""}/> ${l}</label>`;
    const num = (k, l, min, max, step, ph = "") => `<label class="row">${l}
        <input type="number" class="jo" data-k="${k}" min="${min}" max="${max}" step="${step}" placeholder="${ph}" value="${this._esc(jo[k] ?? "")}"/></label>`;
    const more = this._joMore ? `
      <div class="jomore">
        ${this._joLast ? `<div class="lastnote">Vorbelegt mit den Optionen vom letzten Druck (${this._esc(this._lastWhen())}).
          <button data-act="joreset" data-id="${id}" class="outline jodef">Auf Standard zurücksetzen</button></div>` : ""}
        ${this._joSections("printer")}
        <section><h4>Aufs Label ${this._tapeHint()}</h4>
          ${this._fieldsOrdered(this._data.field_order).map(([k, l]) => {
            const ph = { name: shown, entity: r.entity_id || "", area: r.area_name || "", integration: r.integration || "", app: r.app || "" }[k];
            // Entitaets-ID: bei mehreren Entitaeten Auswahlliste (oder eigener Text)
            const ents = (r && r.entities) || [];
            const entCustom = jo.entCustom || (jo.t_entity && !ents.includes(jo.t_entity));
            const entSel = k === "entity" && id !== "__sel" && ents.length > 1 && !entCustom
              ? `<select class="joent">${ents.map((e, i) => `<option value="${this._esc(e)}" ${(jo.t_entity ? jo.t_entity === e : i === 0) ? "selected" : ""}>${this._esc(e)}</option>`).join("")}<option value="__custom">Eigener Text …</option></select>` : "";
            return `<div class="jfrow"><label><input type="checkbox" class="jof" value="${k}" ${(jo.fields || []).includes(k) ? "checked" : ""}/> ${l}</label>${
              k === "qr" || id === "__sel" ? "" : entSel || `<input class="jo" data-k="t_${k}" placeholder="${this._esc(ph)}" value="${this._esc(jo["t_" + k])}"/>`}</div>`;
          }).join("")}
          ${id === "__sel" ? "" : '<div class="sub">Textfeld leer = wird so gedruckt, wie es grau darin steht.</div>'}
          ${this._qrPosCtrl("jo", jo)}
          <details class="xlines" ${XFIELDS.some((k) => (jo.fields || []).includes(k)) ? "open" : ""}><summary>Weitere Zeilen (freier Text)</summary>
            ${XFIELDS.map((k) => `<div class="jfrow"><label><input type="checkbox" class="jof" value="${k}" ${(jo.fields || []).includes(k) ? "checked" : ""}/> Zeile ${k.slice(1)}</label><input class="jo xtext" data-k="t_${k}" data-x="${k}" value="${this._esc(jo["t_" + k])}"/></div>`).join("")}
            <div class="sub">${id === "__sel" ? "Angehakte Zeilen mit Text kommen unter die anderen Zeilen – bei mehreren Geräten auf jedes Label." : "Angehakte Zeilen mit Text kommen unter die anderen Zeilen."}</div>
          </details>
        </section>
        ${this._joSections("look")}
        <div class="sub">${this._joLast ? "Vorbelegt mit den Optionen vom letzten Druck. Gilt nur für diesen Druck." : "Vorbelegt mit den Einstellungen. Gilt nur für diesen Druck."} <button data-act="joreset" data-id="${id}" class="outline jodef">Auf Standard zurücksetzen</button></div>
        <button data-act="jopreview" data-id="${id}">Vorschau</button>
        <button data-act="printjo" data-id="${id}" class="primary">Mit diesen Optionen drucken</button>
        ${(this._joPrev || []).map((src) => `<img class="preview" src="${src}" alt="Vorschau"/>`).join("")}
      </div>` : "";
    return `
      ${this._joMore ? "" : `${this._prnHint((this._jo || {}).printer, false)}<div class="jostd"><button data-act="print" data-id="${id}" class="primary">Jetzt drucken</button>
        ${this._joLast ? `<span class="sub lastnote">Wie beim letzten Druck (${this._esc(this._lastWhen())}) – „Alle Optionen“ zeigt und ändert sie.</span>` : `<span class="sub">Standard: ${this._esc(summary)}</span>`}</div>`}
      <div style="margin-top:8px"><button data-act="jomore" data-id="${id}" class="flat">${this._joMore ? "Optionen ausblenden ▴" : "Alle Optionen ▾"}</button>
        <button data-act="close" data-id="${id}" class="flat">Abbrechen</button></div>
      ${more}`;
  }

  // Druckoptionen fuer einen einzelnen Druck: in den Geraete-Optionen und bei „Eigenes Label“/„Kabellabel“
  _joSections(part) {
    const jo = this._jo || {};
    const fonts = (this._cfg && this._cfg.fonts) || [];
    const oriL = { horizontal: "Horizontal (Text entlang des Bands)", vertical: "Vertikal (Text quer zum Band)", stacked: "Senkrecht (Buchstaben untereinander)" };
    // Funktionen des gewaehlten Druckers: was er nicht kann, wird ausgegraut
    const pid = jo.printer || (this._data && this._data.default_printer) || "";
    const prn = this._printers().find((x) => x.id === pid) || {};
    const caps = prn.caps || ((this._cfg && this._cfg.printers || []).find((x) => x.id === pid) || {}).caps || {};
    const ck = (k, l) => caps[k] === false
      ? `<label class="row chk off" title="Kann dieser Drucker nicht"><input type="checkbox" disabled/> ${l}</label>`
      : `<label class="row chk"><input type="checkbox" class="jo" data-k="${k}" ${jo[k] ? "checked" : ""}/> ${l}</label>`;
    const num = (k, l, min, max, step, ph = "") => `<label class="row">${l}
        <input type="number" class="jo" data-k="${k}" min="${min}" max="${max}" step="${step}" placeholder="${ph}" value="${this._esc(jo[k] ?? "")}"/></label>`;
    if (part === "printer") return `
        <section><h4>Drucker</h4>
          ${this._printers().length > 1 ? `<label class="row">Drucker <select class="jo" data-k="printer">${this._printers().map((x) =>
            `<option value="${this._esc(x.id)}" ${x.id === jo.printer ? "selected" : ""}>${this._esc(x.name)}${x.id === this._data.default_printer ? " (" + tr("Standard") + ")" : ""}</option>`).join("")}</select></label>` : ""}
          ${this._prnHint(jo.printer, true)}
          ${num("copies", "Kopien pro Druck", 1, 10, 1)}
        </section>
`;
    return `
        <section><h4>Schrift und Ausrichtung</h4>
          <label class="row">Schriftart <select class="jo" data-k="font">${fonts.map((f) =>
            `<option value="${this._esc(f.id)}" ${f.id === jo.font ? "selected" : ""}>${this._esc(f.label)}</option>`).join("")}</select></label>
          <label class="row">Ausrichtung <select class="jo" data-k="orientation">${Object.entries(oriL).map(([k, l]) =>
            `<option value="${k}" ${k === jo.orientation ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        </section>
        <section class="framesec"><details class="frame" ${(jo.frame || "none") !== "none" ? "open" : ""}><summary><h4>Rahmen</h4></summary>
          <label class="row">Rahmen <select class="jo" data-k="frame">${FRAMES.map(([k, l]) =>
            `<option value="${k}" ${k === (jo.frame || "none") ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        </details></section>
        ${this._tab === "custom" || this._tab === "cable" ? "" : `<section class="framesec"><details class="frame" ${jo.image || this._iconOpen === "jo" ? "open" : ""}><summary><h4>Bild</h4></summary>
          ${this._imgCtrls("jo", jo)}
        </details></section>`}
        <section ${this._xHide()}><h4>Schnitt</h4>
          ${ck("auto_cut", "Automatisch abschneiden")}
          ${ck("half_cut", "Halbschnitt (Trägerband bleibt ganz)")}
          ${ck("chain", "Kettendruck (Band sparen, letztes Label nicht abschneiden)")}
        </section>
        <section ${this._xHide()}><h4>Band und Ränder</h4>
          ${num("margin_mm", "Rand vorn und hinten (mm)", 1, 30, 0.5)}
          ${num("trail_mm", "Zusätzlicher Rand hinten zum Zentrieren (mm)", 0, 30, 0.5)}
          ${this._tab === "cable"
            ? `<label class="row off" title="Beim Kabellabel ergibt sich die Länge aus dem Kabeldurchmesser.">Maximale Labellänge (mm)
                <input type="number" disabled placeholder="leer = ohne Begrenzung" value=""/></label>
              <div class="sub">Beim Kabellabel ergibt sich die Länge aus dem Kabeldurchmesser.</div>`
            : num("max_len_mm", "Maximale Labellänge (mm)", 0, 1000, 1, "leer = ohne Begrenzung")}
        </section>
        <section ${this._xHide()}><h4>Druckerfunktionen</h4>
          ${ck("high_res", "Hohe Auflösung (360 dpi entlang des Bands, langsamer)")}
          ${ck("mirror", "Spiegelschrift (z. B. für Band hinter Glas)")}
          ${ck("invert", "Invertiert (weiße Schrift auf schwarzem Grund)")}
        </section>
`;
  }

  _joPayload() {
    const jo = this._jo || {};
    const texts = {};
    for (const k of ["name", "entity", "area", "integration", "app", ...XFIELDS]) if ((jo["t_" + k] || "").trim()) texts[k] = jo["t_" + k].trim();
    const opts = {
      font: jo.font, orientation: jo.orientation, frame: jo.frame || "none", auto_cut: !!jo.auto_cut, half_cut: !!jo.half_cut, chain: !!jo.chain,
      high_res: !!jo.high_res, mirror: !!jo.mirror, invert: !!jo.invert,
      image: jo.image || "", image_pos: jo.image_pos || "left", qr_pos: jo.qr_pos || "auto",
      margin_mm: Number(jo.margin_mm), trail_mm: Number(jo.trail_mm || 0),
      max_len_mm: jo.max_len_mm === "" ? 0 : Number(jo.max_len_mm),
    };
    return { fields: jo.fields || [], texts, opts,
      copies: Math.max(1, Math.min(10, Number(jo.copies) || 1)), printer: jo.printer || "" };
  }

  async _printJo(id) {
    const p = this._joPayload();
    if (!p.fields.length) { this._msg = "Bitte mindestens ein Feld auswählen."; this._render(); return; }
    await this._print(id, p);
  }

  async _joPreview(id) {
    const p = this._joPayload();
    if (!p.fields.length) { this._msg = "Bitte mindestens ein Feld auswählen."; this._render(); return; }
    // Mehrere ausgewaehlte Geraete: die ersten sechs Labels des Streifens zeigen
    const ids = id === "__sel" ? [...this._sel].slice(0, 6) : [id];
    const out = [];
    try {
      for (const did of ids) {
        const r = await this._hass.callWS({ type: "ptoucher/preview", font: p.opts.font || "system", device_id: did,
          fields: p.fields, texts: id === "__sel" ? Object.fromEntries(Object.entries(p.texts).filter(([k]) => XFIELDS.includes(k))) : p.texts, orientation: p.opts.orientation, opts: p.opts,
          ...(p.printer ? { printer: p.printer } : {}) });
        out.push("data:image/png;base64," + r.png);
      }
      this._msg = "";
    } catch (e) {
      this._msg = "Vorschau fehlgeschlagen: " + (e.message || e);
    }
    this._joPrev = out;
    this._render();
  }

  async _printSelected(extra) {
    const ids = [...this._sel];
    if (!ids.length) return;
    try {
      const r = await this._printWS({ type: "ptoucher/print_strip", device_ids: ids, ...(extra || {}) });
      this._msg = `Druckauftrag ${r.job} ist in der Warteschlange.`; this._follow(r);
    } catch (e) {
      this._msg = "Druckauftrag fehlgeschlagen: " + (e.message || e);
    }
    this._sel.clear();
    this._open = null;
    await this._load();
    if (this._tab === "new" && (this._query || "").trim()) await this._runSearch();
  }

  _selBar() {
    if (!this._sel.size) return "";
    const hideBtn = this._tab === "hidden"
      ? `<button data-act="unhidesel" class="outline">Ausgewählte einblenden (${this._sel.size})</button>`
      : `<button data-act="hidesel" class="outline">Ausgewählte ausblenden (${this._sel.size})</button>`;
    const delBtn = ["new", "printed", "hidden"].includes(this._tab)
      ? `<button data-act="forgetsel" class="outline">Aus der Liste löschen (${this._sel.size})</button>` : "";
    return `<div class="more"><button data-act="opts" data-id="__sel" class="primary">Ausgewählte drucken (${this._sel.size})</button>
      ${hideBtn}
      ${delBtn}
      <button data-act="clearsel" class="flat">Auswahl aufheben</button></div>
      ${this._open === "__sel" ? `<div class="opts selopts"><div class="sub">Die ausgewählten Labels kommen als ein Streifen in einem Durchgang heraus – das spart Band.</div>${this._optsHtml({}, "__sel", "")}</div>` : ""}`;
  }

  _table(rows, empty) {
    if (!rows.length) return `<div class="empty">${empty}</div>`;
    const all = rows.length && rows.every((r) => this._sel.has(r.device_id));
    return `<table><thead><tr><th class="c"><input type="checkbox" class="selall" ${all ? "checked" : ""} title="Alle auswählen"/></th><th>Name</th><th>Bereich</th><th>Hersteller / Modell</th><th>Integration</th>
      ${this._tab === "hidden" ? "" : `<th>${this._tab === "printed" ? "Gedruckt am" : "Hinzugefügt"}</th>`}<th>Gedruckt</th><th></th></tr></thead>
      <tbody>${rows.map((r) => this._rowHtml(r)).join("")}</tbody></table>`;
  }

  _queueHtml() {
    const q = (this._data.queue || []).filter((j) => j.status !== "fertig");
    if (!q.length) return '<div class="empty">Die Warteschlange ist leer.</div>';
    const failed = q.filter((j) => j.status === "Fehler");
    for (const id of [...this._qsel]) if (!q.some((j) => j.id === id && j.status !== "druckt")) this._qsel.delete(id);
    return `<div class="more">
        <button data-act="retrysel" class="primary" ${this._qsel.size ? "" : "disabled"}>Erneut versuchen${this._qsel.size ? ` (${this._qsel.size})` : ""}</button>
        <button data-act="delsel" class="outline" ${this._qsel.size ? "" : "disabled"}>Löschen${this._qsel.size ? ` (${this._qsel.size})` : ""}</button> ${this._prevChk()}</div>
      <table><thead><tr><th class="c"><input type="checkbox" class="qselall" title="Alle auswählen" ${q.filter((j) => j.status !== "druckt").every((j) => this._qsel.has(j.id)) && this._qsel.size ? "checked" : ""}/></th><th>Nr.</th><th>Gerät</th><th>Inhalt</th><th>Status</th><th>Zeit</th><th></th></tr></thead><tbody>
      ${q.slice().reverse().map((j) => `
        <tr>
          <td class="c">${j.status !== "druckt" ? `<input type="checkbox" class="qsel" data-job="${j.id}" ${this._qsel.has(j.id) ? "checked" : ""}/>` : ""}</td>
          <td>${j.id}</td>
          <td>${this._esc(j.name)}${this._printers().length > 1 && j.printer ? `<div class="sub">${this._esc(this._pname(j.printer))}</div>` : ""}</td>
          <td>${this._prevOn() && this._qpReq(j) ? `<div class="hprev" data-job="${j.id}">${(this._histPrev || {})[this._qpKey(j)] ? `<img src="${this._histPrev[this._qpKey(j)]}" alt="Vorschau"/>` : '<span class="sub">Vorschau …</span>'}</div>` : ""}${this._esc(j.lines.join(" · "))}${j.qr ? " · QR" : ""}</td>
          <td class="st-${this._esc(j.status)}">${this._esc(j.status)}${j.error ? `<div class="sub">${this._esc(j.error)}</div>` : ""}</td>
          <td>${new Date((j.done || j.created) * 1000).toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" })}</td>
          <td class="btns">
            ${j.status === "Fehler" ? `<button data-act="retry" data-job="${j.id}">Erneut</button>` : ""}
            ${j.status !== "druckt" ? `<button data-act="del" data-job="${j.id}" class="flat">Löschen</button>` : ""}
          </td>
        </tr>`).join("")}
      </tbody></table>`;
  }

  async _retryMany(ids) {
    for (const id of ids) await this._job(id, "retry");
    this._qsel.clear();
    this._msg = "Erneut in die Warteschlange gestellt.";
    await this._load();
  }

  _render() {
    const d = this._data;
    const p = d.printer || {};
    const pending = (d.queue || []).filter((j) => j.status !== "fertig").length;
    // Warteschlange, Gedruckt und Ausgeblendet liegen gemeinsam unter einem Reiter
    const group = ["queue", "printed", "hidden"];
    const inGroup = group.includes(this._tab);
    const tabs = [
      ["new", `Gerätelabel (${d.new.length} neu)`],
      ["cable", "Kabellabel"],
      ["custom", "Eigenes Label"],
      [inGroup ? this._tab : (pending ? "queue" : "printed"), `Labels (${pending} offen)`, inGroup],
    ];
    const subtabs = inGroup ? `<div class="tabs sub">${[
      ["queue", `Warteschlange (${pending})`],
      ["printed", `Gedruckt (${(d.printed || []).length + (d.labels || []).length})`],
      ["hidden", `Ausgeblendet (${d.hidden.length})`],
    ].map(([k, l]) => `<button data-tab="${k}" class="${this._tab === k ? "on" : ""}">${l}</button>`).join("")}</div>` : "";
    let body = "", body2 = "";
    if (this._tab === "new") {
      const shown = d.new.slice(0, this._newLimit);
      body = `<div class="pfilter"><h3 class="newsec">Erkannte Geräte</h3>${this._prevChk()}${d.new.length ? `<button data-act="newclear" class="outline nclear" title="Alle erkannten Geräte ausblenden – sie lassen sich unter „Labels“ → „Ausgeblendet“ wieder einblenden">Liste leeren</button>` : ""}</div>`
        + (this._nclmsg ? `<div class="cmsg">${this._esc(this._nclmsg)}</div>` : "")
        + this._table(shown, "Keine neuen Geräte.");
      if (d.new.length > this._newLimit) {
        body += `<div class="more"><button data-act="more">10 weitere anzeigen</button>
          <span class="sub">${shown.length} von ${d.new.length}</span></div>`;
      }
      body2 = this._searchHtml();
    }
    else if (this._tab === "printed") body = this._printedHtml();
    else if (this._tab === "hidden") body = `<div class="pfilter">${this._prevChk()}</div>` + this._table(d.hidden, "Keine ausgeblendeten Geräte.");
    else if (this._tab === "queue") body = this._queueHtml();
    else if (this._tab === "settings") body = this._settingsHtml();
    else if (this._tab === "custom" || this._tab === "cable") body = this._customHtml();

    const dot = p.ok === true ? "ok" : p.ok === false ? "bad" : "unk";
    const when = p.at ? " (" + new Date(p.at * 1000).toLocaleTimeString("de-DE") + ")" : "";

    // Waagerechte Scrollposition der Liste merken: sonst springt sie beim Neuaufbau (neue Daten) nach links
    // (alle Kästen, z. B. „Erkannte Geräte“ und „Gerät suchen“ getrennt)
    const keepX = this._lastTab === this._tab ? [...this.shadowRoot.querySelectorAll(".card")].map((c) => c.scrollLeft) : [];
    this._lastTab = this._tab;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; padding:16px; font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
                color: var(--primary-text-color); background: var(--primary-background-color); min-height:100vh; box-sizing:border-box; }
        h1 { font-size: 22px; font-weight: 400; margin: 4px 0 8px; }
        .printer { display:flex; align-items:center; gap:8px; margin-bottom: 10px; color: var(--secondary-text-color); }
        .dot { width:10px; height:10px; border-radius:50%; background: var(--disabled-text-color, #999); }
        .dot.ok { background: var(--success-color, #4caf50); } .dot.bad { background: var(--error-color, #db4437); }
        .tabs { display:flex; gap:4px; margin-bottom: 10px; flex-wrap: wrap; }
        .tabs button { border-radius: 18px; }
        .tabs button.on { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
        .forder { display:flex; align-items:center; justify-content:space-between; max-width: 360px; } .forder .arrows button { padding: 2px 8px; min-width: 0; }
        .tabs.sub { margin-top: -4px; padding-left: 12px; } .tabs.sub button { font-size: 0.9em; padding: 4px 12px; }
        .msg { margin: 0 0 10px; color: var(--secondary-text-color); min-height: 1.2em; }
        .card { background: var(--card-background-color); border-radius: 12px; overflow-x:auto;
                box-shadow: var(--ha-card-box-shadow, 0 1px 3px rgba(0,0,0,.2)); }
        table { border-collapse: collapse; width: 100%; }
        .optwrap { position: sticky; left: 0; box-sizing: border-box; }
        th, td { padding: 8px 10px; border-bottom: 1px solid var(--divider-color); text-align:left; vertical-align: middle; }
        th { font-weight: 500; color: var(--secondary-text-color); font-size: 13px; }
        tr.warn td:first-child { border-left: 4px solid var(--warning-color, orange); }
        tr.opts td { background: var(--secondary-background-color); }
        tr.opts label { margin-right: 12px; white-space: nowrap; }
        input, select { font: inherit; padding: 6px; border-radius: 6px; border: 1px solid var(--divider-color);
                        background: var(--primary-background-color); color: var(--primary-text-color); }
        input.name, select { min-width: 160px; }
        .savebar { display:flex; gap:10px; align-items:center; margin:8px 0; }
        .unsaved { color: var(--warning-color, #db8b00); font-weight: 500; }
        .jostd { display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
        .jomore { display:flex; flex-wrap:wrap; gap:16px; margin-top:10px; align-items:flex-start; }
        .jomore section { flex:1; min-width:min(300px, 100%); }
        .jomore h4 { margin:4px 0 6px; }
        pre.mq { background: var(--secondary-background-color); padding:8px 10px; border-radius:6px; overflow-x:auto; font-size:12px; margin:6px 0; }
        label.off { opacity:.45; cursor:not-allowed; }
        /* Aufklappbare Bereiche (Rahmen, Bild und Anordnung, weitere Zeilen) klar als Knopf erkennbar */
        details.frame > summary, details.xlines > summary { cursor:pointer; list-style:none; display:flex; align-items:center; gap:8px;
          padding:4px 10px; margin:4px 0; border:1px solid var(--divider-color); border-radius:8px;
          background: var(--secondary-background-color, rgba(127,127,127,.08)); width:fit-content; max-width:100%; }
        details.frame > summary:hover, details.xlines > summary:hover { border-color: var(--primary-color); }
        details.frame > summary::-webkit-details-marker, details.xlines > summary::-webkit-details-marker { display:none; }
        details.frame > summary::before, details.xlines > summary::before { content:"▸"; color: var(--primary-color); font-size:1.1em; transition: transform .15s; }
        details.frame[open] > summary::before, details.xlines[open] > summary::before { transform: rotate(90deg); }
        details.frame > summary h4 { margin:2px 0; }
        tr.opts .jomore label.row { display:flex; justify-content:space-between; align-items:center; gap:8px; white-space:normal; margin:4px 0; }
        .jomore input.jo:not([type]) { width:100%; box-sizing:border-box; margin:3px 0; }
        tr.opts .jomore label.row.chk { justify-content:flex-start; }
        .jfrow { display:flex; align-items:center; gap:10px; margin:4px 0; }
        .jfrow label { flex:0 0 130px; white-space:nowrap; }
        .jfrow input.jo { flex:1; margin:0; }
        .jfrow select.joent { flex:1; margin:0; min-width:0; max-width:100%; }
        .jomore > .sub, .jomore > button { flex-basis:100%; }
        .txts { margin: 8px 0; display:flex; gap:6px; flex-wrap:wrap; align-items:center; }
        .txts input { min-width: 140px; }
        .search { display:flex; gap:8px; padding: 12px; }
        .search input { flex: 1; }
        .hint { font-size: 12px; color: var(--warning-color, orange); margin-top: 2px; }
        .sub { font-size: 12px; color: var(--secondary-text-color); }
        .c { text-align:center; }
        .btns { white-space: nowrap; }
        .st-Fehler { color: var(--error-color, #db4437); } .st-fertig { color: var(--success-color, #4caf50); }
        button { font: inherit; padding: 6px 10px; border-radius: 6px; border: 1px solid var(--divider-color);
                 background: var(--card-background-color); color: var(--primary-text-color); cursor: pointer; margin-right: 4px; }
        button.primary { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
        /* Auch kleine Knoepfe muessen als Knopf erkennbar sein */
        button.flat { border: 1px solid var(--divider-color); background: var(--secondary-background-color, rgba(127,127,127,.08)); color: var(--primary-text-color); border-radius: 6px; cursor: pointer; }
        button.flat:hover:not(:disabled) { border-color: var(--primary-color); color: var(--primary-color); }
        button.outline { background: none; color: var(--primary-color); border: 1px solid var(--primary-color); font-weight: 500; }
        a { color: var(--primary-color); margin-right: 6px; }
        .more { padding: 10px; display:flex; gap:10px; align-items:center; }
        .empty { padding: 24px; color: var(--secondary-text-color); }
        .settings { padding: 8px 16px 16px; }
        .settings section { margin: 8px 0 18px; }
        .settings h3 { font-size: 15px; font-weight: 500; margin: 10px 0 8px; }
        label.row { display:flex; align-items:center; gap:8px; margin: 6px 0; }
        label.row input[type=number] { width: 80px; }
        label.row input[type=number][placeholder]:not([placeholder=""]) { width: 13em; flex: none; }
        input.wide, textarea.wide { flex: 1; max-width: 420px; }
        .fontsel { position: relative; display:inline-block; min-width: 320px; }
        .fontbtn { display:flex; flex-direction:column; align-items:flex-start; width:100%; padding: 8px 12px; }
        .fs { font-size: 22px; line-height: 1.3; }
        .fontlist { position:absolute; z-index:5; left:0; right:0; top:100%; margin-top:4px; max-height: 360px; overflow-y:auto;
                    background: var(--card-background-color); border:1px solid var(--divider-color); border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,.25); }
        .fontopt { padding: 8px 12px; cursor:pointer; display:flex; flex-direction:column; border-bottom:1px solid var(--divider-color); }
        .fontopt:hover { background: var(--secondary-background-color); }
        .fontopt.on { border-left: 4px solid var(--primary-color); }
        .fontopt { position: relative; }
        .fontdel { position:absolute; right:8px; top:8px; font-size:1em; color: var(--secondary-text-color); }
        .fontdel:hover { color: var(--error-color, #c00); }
        .fontadd { padding: 8px 12px; }
        td.hprev { width:1%; }
        div.hprev img { display:block; height:34px; max-width:220px; object-fit:contain; object-position:left; background:#fff; border:1px solid var(--divider-color); border-radius:3px; margin-bottom:4px; }
        [hidden] { display:none !important; }
        .card.searchcard { margin-top:16px; }
        .searchsec h3 { margin:0 10px 0 0; }
        h3.newsec { margin:0 10px 0 0; }
        .pfilter .nclear { margin-left:auto; }
        .xmode { margin:0 0 10px; padding:8px 12px; border:1px solid var(--divider-color); border-radius:8px; background:var(--secondary-background-color); }
        .pfilter { display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin:6px 0 8px; }
        .pfilter label.pprev { display:flex; align-items:center; gap:4px; margin-left:8px; cursor:pointer; }
        .pfilter button { border:1px solid var(--divider-color); border-radius:16px; padding:4px 12px; background:var(--card-background-color); color:var(--primary-text-color); cursor:pointer; }
        .pfilter button.on { background:var(--primary-color); border-color:var(--primary-color); color:var(--text-primary-color, #fff); font-weight:600; }
        td.hprev img { display:block; height:34px; max-width:220px; object-fit:contain; object-position:left; background:#fff; border:1px solid var(--divider-color); border-radius:3px; }
        img.preview { display:block; box-sizing:border-box; margin-top:6px; max-width:100%; background:#fff; border:1px solid var(--divider-color);
                      border-radius:4px; padding:6px; image-rendering: pixelated; }
        details.sec { border: 1px solid var(--divider-color); border-radius: 8px; padding: 0 12px; margin-bottom: 10px; background: var(--card-background-color); }
        details.sec > summary { cursor: pointer; list-style: none; display:flex; align-items:center; gap:8px; padding: 10px 0; }
        details.sec > summary::-webkit-details-marker { display:none; }
        details.sec > summary::before { content: "▸"; color: var(--secondary-text-color); transition: transform .15s; }
        details.sec[open] > summary::before { transform: rotate(90deg); }
        details.sec > summary h3 { margin: 0; }
        details.sec[open] { padding-bottom: 10px; }
        .lastnote { color: var(--warning-color, #e69500); }
        div.lastnote { flex-basis:100%; border-left:3px solid var(--warning-color, #e69500); padding:4px 8px; }
        details.ents summary { cursor:pointer; }
        details.ents .more { opacity:.7; white-space:nowrap; }
        details.ents > div { margin-top:2px; }
        .pwbox.off { opacity:.55; }
        .cmsg { margin:8px 0; padding:6px 10px; border-left:3px solid var(--primary-color); background: var(--secondary-background-color, rgba(127,127,127,.08)); border-radius:4px; }
        .ktres { margin:4px 0; }
        .ktlist { display:flex; flex-direction:column; gap:4px; margin:4px 0; }
        button.ktrow { display:flex; flex-direction:column; align-items:flex-start; text-align:left; width:100%; padding:6px 10px; margin:0;
          border:1px solid var(--divider-color); border-radius:8px; background: var(--card-background-color); }
        button.ktrow:hover { border-color: var(--primary-color); background: var(--secondary-background-color, rgba(127,127,127,.08)); }
        .ktname { font-weight:600; }
        .ktmeta { font-size:12px; color: var(--secondary-text-color); }
        .ktcard { display:flex; justify-content:space-between; align-items:center; gap:10px; padding:8px 12px; margin:6px 0;
          border:2px solid var(--primary-color); border-radius:8px; }
        hr.labsep { border:none; border-top:2px solid var(--divider-color); margin:18px 0; }
        .cprbox { margin-top:10px; padding:10px 12px; border:1px solid var(--primary-color); border-radius:8px; }
        textarea.ktext { font: inherit; resize: vertical; min-height: 2.6em; }
        .feedbar { display:flex; flex-wrap:wrap; align-items:center; gap:6px 10px; margin:6px 0 4px; }
        .feedbar .cmsg, .feedbar .prndown { flex-basis:100%; }
        .ktscan { display:flex; flex-wrap:wrap; align-items:center; gap:6px 10px; margin:4px 0 8px; }
        .ktok { margin:6px 0; padding:6px 10px; border-left:3px solid var(--success-color, #43a047); background: rgba(67,160,71,.10); border-radius:4px; font-size:.95em; }
        .prndown { margin:6px 0; padding:6px 10px; border-left:3px solid var(--error-color, #db4437); background: rgba(219,68,55,.08); border-radius:4px; font-size:.95em; }
        button.jodef { margin:4px 0 0 6px; padding:3px 10px; font-size:.9em; }
        .imgbtns { display:flex; gap:8px; flex-wrap:wrap; margin:4px 0; }
        .imgcur img { max-height:48px; max-width:160px; background:#fff; border-radius:4px; padding:2px; }
        .icongrid { display:grid; grid-template-columns:repeat(auto-fill, minmax(36px, 1fr)); gap:4px; max-height:180px; overflow:auto; margin:4px 0; }
        .iconbtn { padding:4px; background:var(--secondary-background-color); border:1px solid var(--divider-color); border-radius:6px; cursor:pointer; }
        .iconbtn svg { width:24px; height:24px; fill: var(--primary-text-color); }
        .imglib { display:flex; flex-direction:column; gap:4px; }
        .imgitem { display:flex; align-items:center; gap:8px; }
        .imgitem img { height:32px; max-width:80px; background:#fff; border-radius:3px; }
        .resetbox { margin-top:18px; padding-top:10px; border-top:1px solid var(--divider-color); }
        button.resetbtn { border:1px solid var(--error-color, #db4437); color: var(--error-color, #db4437); background: transparent; border-radius:6px; padding:6px 12px; cursor:pointer; }
        button.resetbtn:hover { background: rgba(219,68,55,.1); }
        .info { display:inline-block; margin-left:4px; color: var(--secondary-text-color); cursor: help; font-size: 0.95em; }
        .info:hover { color: var(--primary-color); }
        .settings h4 { margin: 14px 0 6px; font-size: 0.95em; color: var(--secondary-text-color); font-weight: 600; }
        .head { display:flex; align-items:center; justify-content:space-between; margin: 4px 0 8px; }
        .head h1 { margin: 0; display:flex; align-items:center; gap:10px; }
        .head h1 img.logo { width:40px; height:40px; flex:none; }
        .head button.hamenu { background:none; border:none; padding:6px; margin:0 -4px 0 -6px; color:var(--primary-text-color); cursor:pointer; border-radius:50%; display:flex; }
        .head button.hamenu:hover { background:var(--secondary-background-color, rgba(127,127,127,.15)); }
        .gear { line-height: 0; background: none; border: none; cursor: pointer; color: var(--secondary-text-color); padding: 6px; border-radius: 50%; }
        .gear:hover, .gear.on { color: var(--primary-color); background: var(--secondary-background-color); }
        .note { margin: 0 0 8px; padding: 6px 10px; border-left: 3px solid var(--primary-color); background: var(--secondary-background-color); font-size: 0.9em; }
        .jomore section { container-type: inline-size; }
        @container (max-width: 440px) {
          select { font-size: 14px; }
          label.row:has(> select) { flex-wrap: wrap; }
          label.row > select, tr.opts .jomore label.row > select { flex: 1 1 100%; min-width: 0; max-width: 100%; }
          .jfrow { flex-wrap: wrap; gap: 4px 10px; }
          .jfrow label { flex: 1 1 100%; }
          .jfrow input.jo, .jfrow select.joent { flex: 1 1 100%; }
        }
        @media (max-width: 600px) {
          label.row:has(> select), label.row:has(> textarea), label.row:has(> input:not([type])), label.row:has(> input[type=text]),
          label.row:has(> input[type=number][placeholder]:not([placeholder=""])) { flex-wrap: wrap; }
          label.row > textarea, label.row > input:not([type]), label.row > input[type=text],
          label.row > input[type=number][placeholder]:not([placeholder=""]) { flex: 1 1 100%; width: 100%; max-width: 100%; min-width: 0; box-sizing: border-box; }
          .jomore { gap: 6px 16px; }
          label.row > select, tr.opts .jomore label.row > select { flex: 1 1 100%; min-width: 0; max-width: 100%; }
          .fontsel { min-width: 0; width: 100%; }
          select { font-size: 14px; }
          .jfrow { flex-wrap: wrap; gap: 4px 10px; }
          .jfrow label { flex: 1 1 100%; }
          .jfrow input.jo, .jfrow select.joent { flex: 1 1 100%; }
        }
</style>
      <div class="head"><h1>${this._narrow ? `<button data-act="hamenu" class="hamenu" title="${tr("Seitenleiste öffnen")}" aria-label="${tr("Seitenleiste öffnen")}"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z"/></svg></button>` : ""}<img class="logo" src="${LOGO}" alt=""/>P-Toucher</h1>
        <button data-tab="settings" class="gear ${this._tab === "settings" ? "on" : ""}" title="Einstellungen"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="currentColor" d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"/></svg></button></div>
      ${(d.printers || []).length > 1
        ? `<div class="printer" style="flex-wrap:wrap">${d.printers.map((x) => `<span style="margin-right:14px"><span class="dot ${x.ok === true ? "ok" : (x.ok === false ? "bad" : "unk")}"></span>
             ${this._esc(x.name)}${x.id === d.default_printer ? " (" + tr("Standard") + ")" : ""}: ${this._esc(x.text || "")}</span>`).join("")}
           <button data-act="check" class="outline">⟳ Status prüfen</button></div>`
        : `<div class="printer"><span class="dot ${dot}"></span>
        <span>${this._esc(p.name || "Drucker")}: ${this._esc(p.text || "")}${this._esc(when)}</span>
        <button data-act="check" class="outline">⟳ Status prüfen</button></div>`}
      <div class="tabs">${tabs.map(([k, l, on]) => `<button data-tab="${k}" class="${on || this._tab === k ? "on" : ""}">${l}</button>`).join("")}</div>
      ${subtabs}
      ${inGroup ? `<div class="feedbar"><button data-act="feedcut" class="outline">✂ Vorschub und Schnitt</button>
        <span class="sub">Schneidet das hängende Label ab, etwa nach Kettendruck.</span>
        ${this._fcmsg ? `<div class="cmsg">${this._esc(this._fcmsg)}</div>` : ""}${this._prnHint("", false)}</div>` : ""}
      ${this._usbOn() && this._usbOk() && this._usbName === "" ? '<div class="msg"><span class="unsaved">Für den Drucker am Browser ist noch kein Drucker freigegeben – Einstellungen → „Drucker auswählen …“, oder beim ersten Druck auswählen.</span></div>' : ""}
      <div class="msg">${this._esc(this._msg)}</div>
      <div class="card">${["new", "printed", "hidden"].includes(this._tab) ? this._selBar() : ""}${body}</div>${body2 ? `<div class="card searchcard">${body2}</div>` : ""}`;

    const root = this.shadowRoot;
    if (this._en()) translateTree(root);
    if (this._tab === "custom") this._loadHistPrev();
    if (["printed", "hidden", "queue", "new"].includes(this._tab)) this._loadLabelPrev();
    if (keepX.some((x) => x)) root.querySelectorAll(".card").forEach((c, i) => { if (keepX[i]) c.scrollLeft = keepX[i]; });
    this._fitOpts();
    root.querySelectorAll("button[data-tab]").forEach((b) => b.addEventListener("click", () => {
      if (this._tab === "settings" && Object.keys(this._draft || {}).length && b.dataset.tab !== "settings"
          && !confirm(tr("Ungespeicherte Änderungen verwerfen?"))) return;
      this._draft = {};
      this._tab = b.dataset.tab; this._open = null; this._msg = ""; this._cmsg = ""; this._nclmsg = ""; this._fontOpen = false;
      if (this._tab === "settings" || ((this._tab === "custom" || this._tab === "cable") && !this._cfg)) this._loadSettings(); else this._render();
    }));
    root.querySelectorAll("button[data-act]").forEach((b) => b.addEventListener("click", async () => {
      const id = b.dataset.id, job = Number(b.dataset.job);
      switch (b.dataset.act) {
        case "save": await this._save(id); await this._load(); if (this._tab === "new" && (this._query || "").trim()) await this._runSearch(); break;
        case "opts":
          if (!this._cfg) { try { this._cfg = await this._hass.callWS({ type: "ptoucher/settings" }); } catch (e) { /* ohne */ } }
          if (!this._images) await this._loadImages();
          this._open = id; this._initJo(); this._applyLast(id); this._joPrev = []; this._render(); break;
        case "jomore": this._joMore = !this._joMore; this._render(); break;
        case "printjo": await this._printJo(id); break;
        case "jopreview": await this._joPreview(id); break;
        case "savesettings": await this._saveSettings(); break;
        case "close": this._open = null; this._render(); break;
        case "print": await this._print(id, this._joLast && this._open === id ? this._joPayload() : undefined); break;
        case "joreset": this._initJo(); this._joMore = true; this._joPrev = []; this._render(); break;
        case "joresetc": this._readCustom(); this._readCable(); this._cprLast = false; this._initJo({}); this._joFor = "custom"; this._cprev = ""; this._render(); break;
        case "hide": await this._hide(id, true); break;
        case "unhide": await this._hide(id, false); break;
        case "retry": await this._job(job, "retry"); break;
        case "retrysel": await this._retryMany([...this._qsel]); break;
        case "delsel": {
          // nur die angehakten Auftraege loeschen
          for (const id of [...this._qsel]) await this._job(id, "delete");
          this._qsel.clear();
          this._msg = "Ausgewählte Aufträge gelöscht.";
          await this._load();
          break;
        }
        case "del": await this._job(job, "delete"); break;
        case "hamenu": this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true })); break;
        case "check": await this._check(); break;
        case "more": this._newLimit += 10; this._render(); break;
        case "reprint": this._readCustom(); this._readCable(); await this._job(job, "reprint"); if (this._tab === "custom" || this._tab === "cable") this._msg = "Erneut in die Warteschlange gestellt."; this._render(); break;
        case "search": await this._runSearch(); break;
        case "cprev": await this._labelPreview(false); break;
        case "chprint": case "chuse": case "chdel": await this._customHist(b.dataset.act, Number(b.dataset.cid)); break;
        case "cprint": case "kprint":
          this._readCustom(); this._readCable();
          this._cprSnap = { jo: JSON.parse(JSON.stringify(this._jo || {})), joFor: this._joFor };
          this._cpr = b.dataset.act === "cprint" ? "c" : "k"; this._cprMore = false; this._cprLast = false; this._render(); break;
        case "ktpick": this._readCable(); this._kt = { ...(this._kt || {}), scanMsg: "", dev: b.dataset.dev, port: "", portCustom: false, qrMode: this._ktPickMode() }; this._ktFill(); this._kprev = ""; this._render(); break;
        case "ktclear": this._readCable(); this._kt = { ...(this._kt || {}), scanMsg: "", dev: "", port: "", portCustom: false, all: false, qrMode: (this._kt || {}).qrMode === "dev" ? "" : (this._kt || {}).qrMode }; this._ktFill(); this._kprev = ""; this._render();
          setTimeout(() => { const i = this.shadowRoot.querySelector("#ktq"); if (i) { i.focus(); i.select(); } }, 0); break;
        case "creset": case "kreset": {
          const cab = b.dataset.act === "kreset";
          if (!confirm(tr(cab ? "Kabellabel ganz zurücksetzen? Ziel, Text, QR-Code, Form sowie Bild und Anordnung werden geleert bzw. auf die Einstellungen zurückgesetzt."
            : "Eigenes Label ganz zurücksetzen? Alle Zeilen, QR-Code sowie Bild und Anordnung werden geleert bzw. auf die Einstellungen zurückgesetzt."))) break;
          if (cab) { this._readCustom(); this._kt = { q: "", dev: "", port: "" }; this._cable = { text: "", dia: 6, kind: "flag", qr: "" }; this._kprev = ""; }
          else { this._readCable(); this._custom = { ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => ["l" + i, ""])), qrOn: false, qr: "" }; this._cxOpen = false; this._cprev = ""; }
          this._initJo({}); this._joFor = "custom"; this._iconOpen = ""; this._cpr = ""; this._cprMore = false;
          this._msg = this._cmsg = "Alles zurückgesetzt."; this._render(); break;
        }
        case "pfilter": this._pf = b.dataset.pf; this._lhmsg = ""; this._render(); break;
        case "lhprint": {
          // Wie bei Geraetelabels: erst der Druckdialog mit Vorschau, vorbelegt mit Inhalt und Optionen vom letzten Druck
          const it = (this._data.labels || []).find((x) => x.id === Number(b.dataset.lid));
          if (!it) break;
          this._readCustom(); this._readCable();
          // Abbrechen fuehrt dorthin zurueck, wo man herkam, ohne Aenderungen aus dem Dialog
          this._cprSnap = { jo: JSON.parse(JSON.stringify(this._jo || {})), joFor: this._joFor, back: this._tab,
            custom: JSON.parse(JSON.stringify(this._custom || {})), cable: JSON.parse(JSON.stringify(this._cable || {})),
            kt: JSON.parse(JSON.stringify(this._kt || {})), cprev: this._cprev, kprev: this._kprev };
          this._joFor = ""; this._customJo(); Object.assign(this._jo, it.opts || {});
          if (it.kind === "cable") {
            const c = it.cable || {};
            this._kt = { q: "", dev: "", port: "" };
            this._cable = { text: c.text || "", dia: c.diameter || 6, kind: c.kind || "flag", qr: c.qr || "", edited: true };
            this._kprev = ""; this._tab = "cable"; this._cpr = "k";
          } else {
            const l = it.lines || [];
            this._custom = { ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => ["l" + i, l[i - 1] || ""])), qrOn: !!it.qr, qr: it.qr || "" };
            this._cprev = ""; this._tab = "custom"; this._cpr = "c";
          }
          this._cprMore = true; this._cprLast = true; this._msg = ""; this._lhmsg = "";
          this._render();
          break;
        }
        case "lhdel": {
          const lid = Number(b.dataset.lid);
          try {
            if (b.dataset.act === "lhdel") {
              await this._hass.callWS({ type: "ptoucher/label_hist", action: "delete", label_id: lid });
              this._lhmsg = "";
            } else {
              const r = await this._printWS({ type: "ptoucher/label_hist", action: "print", label_id: lid });
              this._lhmsg = `Druckauftrag ${r.job} ist in der Warteschlange.`; this._follow(r, true);
            }
          } catch (e) { this._lhmsg = "Fehlgeschlagen: " + (e.message || e); }
          await this._load(); break;
        }
        case "feedcut":
          try {
            const r = await this._printWS({ type: "ptoucher/feed_cut" });
            this._fcmsg = `Auftrag ${r.job}: Vorschub und Schnitt ist in der Warteschlange.`; this._follow(r, true);
          } catch (e) { this._fcmsg = "Vorschub und Schnitt fehlgeschlagen: " + (e.message || e); }
          await this._load(); break;
        case "ktxdel": this._readCable(); this._cable = { ...this._cable, text: "", edited: true }; this._kprev = ""; this._render();
          setTimeout(() => { const t = this.shadowRoot.querySelector("#ktext"); if (t) t.focus(); }, 0); break;
        case "ktscan": this._readCable(); this._ktScan(); break;
        case "ktall": this._readCable(); this._kt = { ...(this._kt || {}), all: true }; this._render(); break;
        case "cprmore": this._readCustom(); this._readCable(); this._cprMore = !this._cprMore; this._render(); break;
        case "cprclose": {
          this._readCustom(); this._readCable();
          const s = this._cprSnap; this._cprSnap = null;
          if (s) {
            this._jo = s.jo; this._joFor = s.joFor;
            if (s.back) { this._custom = s.custom; this._cable = s.cable; this._kt = s.kt; this._cprev = s.cprev; this._kprev = s.kprev; this._tab = s.back; }
            else { this._cprev = ""; this._kprev = ""; }
          }
          this._cpr = ""; this._cprLast = false; this._render(); break;
        }
        case "cgo":
          // „Erneut drucken“ aus „Gedruckt“ kommt nicht in den Verlauf von „Eigenes Label“
          this._noHist = !!(this._cprSnap && this._cprSnap.back === "printed");
          this._cpr = ""; this._cprSnap = null;
          try { await this._labelPrint(false); } finally { this._noHist = false; }
          break;
        case "kgo": this._cpr = ""; this._cprSnap = null; await this._labelPrint(true); break;
        case "kprev": await this._labelPreview(true); break;
        case "forgetsel": {
          const ids = [...this._sel];
          if (!confirm(tr(`${ids.length} Einträge aus der Liste löschen? Die Geräte in Home Assistant bleiben erhalten.`))) break;
          try { await this._hass.callWS({ type: "ptoucher/forget", device_ids: ids }); } catch (e) { this._msg = "Löschen fehlgeschlagen: " + (e.message || e); }
          this._sel.clear();
          if (!this._msg) this._msg = `${ids.length} aus der Liste gelöscht.`;
          await this._load();
          break;
        }
        case "hidesel": case "unhidesel": {
          const hide = b.dataset.act === "hidesel";
          const ids = [...this._sel];
          for (const d of ids) { try { await this._hass.callWS({ type: "ptoucher/hide", device_id: d, hidden: hide }); } catch (e) { /* weiter */ } }
          this._sel.clear();
          this._msg = hide ? `${ids.length} ausgeblendet. Zu finden unter „Ausgeblendet“.` : `${ids.length} wieder eingeblendet.`;
          await this._load();
          if (this._tab === "new" && (this._query || "").trim()) await this._runSearch();
          break;
        }
        case "newclear": {
          const ids = (this._data.new || []).map((x) => x.device_id);
          let n = 0;
          for (const d of ids) { try { await this._hass.callWS({ type: "ptoucher/hide", device_id: d, hidden: true }); n++; } catch (e) { /* weiter */ } }
          this._sel.clear();
          this._nclmsg = `${n} Geräte ausgeblendet. Du findest sie unter „Labels“ → „Ausgeblendet“ und kannst sie dort wieder einblenden.`;
          await this._load();
          break;
        }
        case "clearsel": this._sel.clear(); this._render(); break;
        case "devpage":
          if (this._cfg && this._cfg.printer_device_id) {
            history.pushState(null, "", `/config/devices/device/${this._cfg.printer_device_id}`);
            window.dispatchEvent(new CustomEvent("location-changed"));
          }
          break;
        case "fup": case "fdown": {
          const st = { ...this._cfg.settings, ...(this._draft || {}) };
          const order = this._fieldsOrdered(st.field_order).map(([k]) => k).filter((k) => k !== "qr");
          const i = order.indexOf(b.dataset.k), j = b.dataset.act === "fup" ? i - 1 : i + 1;
          if (i >= 0 && j >= 0 && j < order.length) { [order[i], order[j]] = [order[j], order[i]]; this._stage("field_order", order); }
          break;
        }
        case "usbpick": await this._usbPick(); await this._usbInfo(); break;
        case "fonttoggle": this._fontOpen = !this._fontOpen; this._render(); break;
        case "pwread": this._powerCall(b.dataset.pid); break;
        case "pwsave": {
          const w = this._pw[b.dataset.pid] || {};
          this._powerCall(b.dataset.pid, { ac: w.ac, battery: w.battery }); break;
        }
        case "imgupload": {
          const mode = b.dataset.mode;
          const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*";
          inp.onchange = async () => {
            const f = inp.files && inp.files[0]; if (!f) return;
            this._readCustom(); this._readCable();
            try { const it = await this._uploadImage(f); await this._loadImages(); this._imgChosen(mode, it.id); this._msg = ""; }
            catch (e) { this._msg = "Bild konnte nicht geladen werden: " + (e.message || e); }
            this._render();
          };
          inp.click(); break;
        }
        case "icontoggle": this._readCustom(); this._readCable(); this._iconOpen = this._iconOpen === b.dataset.mode ? "" : b.dataset.mode; this._render(); break;
        case "iconpick":
          this._readCustom(); this._readCable();
          try { const it = await this._iconImage(b.dataset.icon); await this._loadImages(); this._imgChosen(b.dataset.mode, it.id); }
          catch (e) { this._msg = String(e.message || e); }
          this._render(); break;
        case "imgdel":
          if (!confirm(tr("Bild aus der Bibliothek löschen?"))) break;
          try { await this._hass.callWS({ type: "ptoucher/image_delete", image_id: b.dataset.img }); await this._loadImages(); await this._loadSettings(); } catch (e) { this._msg = String(e.message || e); }
          this._render(); break;
        case "settingsreset":
          if (!confirm(tr("Wirklich alle Einstellungen auf Werkszustand zurücksetzen? Drucker, Verlauf und Warteschlange bleiben erhalten."))) break;
          try { await this._hass.callWS({ type: "ptoucher/settings_reset" }); this._draft = {}; this._histPrev = {}; await this._loadSettings(); await this._load(); this._msg = "Einstellungen auf Werkszustand zurückgesetzt."; } catch (e) { this._msg = String(e.message || e); }
          this._render(); break;
        case "fontrestore":
          try { await this._hass.callWS({ type: "ptoucher/font_restore" }); await this._loadSettings(); } catch (e) { /* egal */ }
          this._render(); break;
      }
    }));
    root.querySelectorAll("details.ents").forEach((d) => d.addEventListener("toggle", () => {
      this._entOpen = this._entOpen || new Set();
      if (d.open) this._entOpen.add(d.dataset.dev); else this._entOpen.delete(d.dataset.dev);
    }));
    root.querySelectorAll("a[data-ent]").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      this.dispatchEvent(new CustomEvent("hass-more-info", {
        detail: { entityId: a.dataset.ent }, bubbles: true, composed: true,
      }));
    }));
    root.querySelectorAll("input.name[data-id]").forEach((el) => el.addEventListener("change", async () => {
      await this._save(el.dataset.id);
      await this._load();
      if (this._tab === "new" && (this._query || "").trim()) await this._runSearch();
    }));
    root.querySelectorAll("input.qsel").forEach((c) => c.addEventListener("change", () => {
      const id = Number(c.dataset.job);
      if (c.checked) this._qsel.add(id); else this._qsel.delete(id);
      this._render();
    }));
    root.querySelectorAll("input.qselall").forEach((c) => c.addEventListener("change", () => {
      root.querySelectorAll("input.qsel").forEach((x) => { const id = Number(x.dataset.job); if (c.checked) this._qsel.add(id); else this._qsel.delete(id); });
      this._render();
    }));
    root.querySelectorAll("input.sel").forEach((c) => c.addEventListener("change", () => {
      if (c.checked) this._sel.add(c.dataset.id); else this._sel.delete(c.dataset.id);
      this._render();
    }));
    root.querySelectorAll("input.selall").forEach((c) => c.addEventListener("change", () => {
      (c.closest("table") || root).querySelectorAll("input.sel").forEach((x) => { if (c.checked) this._sel.add(x.dataset.id); else this._sel.delete(x.dataset.id); });
      this._render();
    }));
    root.querySelectorAll("input.curl").forEach((c) => c.addEventListener("change", () => this._stage("custom_url", c.value.trim())));
    root.querySelectorAll("input.mqtopic").forEach((c) => c.addEventListener("change", () => this._stage("mqtt_topic", c.value.trim())));
    root.querySelectorAll("select[data-setsel]").forEach((c) => c.addEventListener("change", () => this._stage(c.dataset.setsel, c.value)));
    root.querySelectorAll(".fontopt").forEach((o) => o.addEventListener("click", async (e) => {
      if (e.target.closest(".fontdel")) return;
      this._fontOpen = false;
      this._stage("font", o.dataset.font);
    }));
    root.querySelectorAll(".fontdel").forEach((b) => b.addEventListener("click", async (e) => {
      e.stopPropagation();
      const fid = b.dataset.fontdel;
      const f = (this._cfg.fonts || []).find((x) => x.id === fid) || {};
      if (f.user && !confirm(`„${f.label}“ löschen?`)) return;
      try {
        await this._hass.callWS({ type: "ptoucher/font_remove", font: fid });
        await this._loadSettings();
      } catch (err) { this._msg = "Entfernen fehlgeschlagen: " + (err.message || err); }
      this._render();
    }));
    const ff = root.querySelector("#fontfile");
    if (ff) ff.addEventListener("change", async () => {
      const file = ff.files && ff.files[0];
      if (!file) return;
      if (file.size > 2500000) { this._msg = "Die Schriftdatei ist zu groß (höchstens 2,5 MB)."; this._render(); return; }
      try {
        const buf = new Uint8Array(await file.arrayBuffer());
        const r = await this._hass.callWS({ type: "ptoucher/font_add", name: file.name, data: this._b64(buf) });
        await this._loadSettings();
        this._stage("font", r.id);
        this._msg = `Schrift „${file.name}“ hinzugefügt.`;
      } catch (err) { this._msg = "Schrift hinzufügen fehlgeschlagen: " + (err.message || err); }
      this._render();
    });
    // Ganzer Schnitt oder Halbschnitt: nur eins von beiden (Kettendruck geht mit beidem)
    const CUT_PAIR = { auto_cut: "half_cut", half_cut: "auto_cut", ask_on_new: "auto_print", auto_print: "ask_on_new" };
    root.querySelectorAll("details.sec").forEach((d) => d.addEventListener("toggle", () => {
      if (!this._secs) this._secs = new Set();
      if (d.open) this._secs.add(d.dataset.sec); else this._secs.delete(d.dataset.sec);
    }));
    root.querySelectorAll("input.ntgt").forEach((c) => c.addEventListener("change", () =>
      this._stage("notify_targets", [...root.querySelectorAll("input.ntgt")].filter((x) => x.checked).map((x) => x.value))));
    root.querySelectorAll("input[data-set]").forEach((c) => c.addEventListener("change", () => {
      const other = CUT_PAIR[c.dataset.set];
      if (other && c.checked) { this._stage(other, false); this._stage(c.dataset.set, true, true); return; }
      this._stage(c.dataset.set, c.checked);
    }));
    root.querySelectorAll("input[data-num]").forEach((c) => c.addEventListener("change", () =>
      this._stage(c.dataset.num, c.dataset.num === "max_len_mm" && c.value === "" ? 0 : Number(c.value))));
    root.querySelectorAll("input[data-field]").forEach((c) => c.addEventListener("change", () => {
      const f = [...root.querySelectorAll("input[data-field]")].filter((x) => x.checked).map((x) => x.value);
      if (!f.length) { c.checked = true; this._msg = "Mindestens ein Feld muss aktiv bleiben."; this._render(); return; }
      this._stage("default_fields", f);
    }));
    const ktq = root.querySelector("#ktq");
    if (ktq) ktq.addEventListener("input", () => {
      this._kt = { ...(this._kt || {}), q: ktq.value, open: true };
      const box = root.querySelector(".ktres");
      box.innerHTML = this._ktResultsHtml(this._ktSearch(ktq.value));
      translateTree(box);
      this._kt.all = false;
      box.innerHTML = this._ktResultsHtml(this._ktSearch(ktq.value));
      translateTree(box);
      box.querySelectorAll('button[data-act="ktpick"]').forEach((b) => b.addEventListener("click", () => {
        this._readCable(); this._kt = { ...this._kt, dev: b.dataset.dev, port: "", portCustom: false, qrMode: this._ktPickMode() }; this._ktFill(); this._kprev = ""; this._render();
      }));
      box.querySelectorAll('button[data-act="ktall"]').forEach((b) => b.addEventListener("click", () => {
        this._kt.all = true; box.innerHTML = this._ktResultsHtml(this._ktSearch(ktq.value)); translateTree(box);
        box.querySelectorAll('button[data-act="ktpick"]').forEach((bb) => bb.addEventListener("click", () => {
          this._readCable(); this._kt = { ...this._kt, dev: bb.dataset.dev, port: "", portCustom: false, qrMode: this._ktPickMode() }; this._ktFill(); this._kprev = ""; this._render();
        }));
      }));
    });
    const xmc = root.querySelector(".xmodechk");
    if (xmc) xmc.addEventListener("change", async () => {
      const value = xmc.checked;
      try {
        await this._hass.callWS({ type: "ptoucher/set", key: "expert_mode", value });
        if (this._cfg && this._cfg.settings) this._cfg.settings.expert_mode = value;
        this._xmsg = "";
      } catch (e) { xmc.checked = !value; this._xmsg = "Speichern fehlgeschlagen: " + (e.message || e); }
      this._render();
    });
    root.querySelectorAll(".pprevchk").forEach((ppc) => ppc.addEventListener("change", async () => {
      const value = ppc.checked;
      try {
        await this._hass.callWS({ type: "ptoucher/set", key: "show_previews", value });
        if (this._cfg && this._cfg.settings) this._cfg.settings.show_previews = value;
        else { try { this._cfg = await this._hass.callWS({ type: "ptoucher/settings" }); } catch (e) { /* ohne */ } }
        this._lhmsg = "";
      } catch (e) { ppc.checked = !value; this._lhmsg = "Speichern fehlgeschlagen: " + (e.message || e); }
      this._render();
    }));
    const kqm = root.querySelector("#ktqrmode");
    if (kqm) kqm.addEventListener("change", () => { this._readCable(); this._kt = { ...(this._kt || {}), qrMode: kqm.value }; this._kprev = ""; this._render(); });
    const kps = root.querySelector("#ktportsel");
    if (kps) kps.addEventListener("change", () => {
      if (kps.value === "__own") { this._readCable(); this._kt = { ...this._kt, port: "", portCustom: true }; this._ktFill(); this._render(); return; }
      this._readCable(); this._kt = { ...this._kt, port: kps.value }; this._ktFill(); this._kprev = ""; this._render();
    });
    const kp = root.querySelector("#ktport");
    if (kp) kp.addEventListener("input", () => {
      this._kt = { ...this._kt, port: kp.value };
      const t = root.querySelector("#ktext");
      if (!this._cable.edited || (t && !t.value.trim())) { this._cable.edited = false; this._cable.text = this._ktLabel(); if (t) t.value = this._cable.text; }
    });
    const kte = root.querySelector("#ktext");
    if (kte) kte.addEventListener("input", () => {
      // von Hand geaendert? Leer oder gleich dem Ziel = wieder automatisch
      // leer gemacht zaehlt auch als Absicht: dann kommt nur QR-Code bzw. Bild aufs Label
      this._cable.edited = kte.value.trim() !== this._ktLabel();
    });
    root.querySelectorAll('details[data-cx]').forEach((d) => d.addEventListener("toggle", () => { this._cxOpen = d.open; }));
    root.querySelectorAll('details[data-kt]').forEach((d) => d.addEventListener("toggle", () => { this._kt = { ...(this._kt || {}), open: d.open }; }));
    root.querySelectorAll("select[data-pw]").forEach((el) => el.addEventListener("change", () => {
      const w = this._pw[el.dataset.pw] = this._pw[el.dataset.pw] || {};
      w[el.dataset.pwk] = Number(el.value); w.dirty = true; w.msg = "";
      this._render();
    }));
    root.querySelectorAll(".jo").forEach((el) => el.addEventListener(el.tagName === "INPUT" && el.type !== "checkbox" ? "input" : "change", () => {
      if (!this._jo) return;
      this._jo[el.dataset.k] = el.type === "checkbox" ? el.checked : el.value;
      if (el.dataset.k === "printer") { this._readCustom(); this._readCable(); this._render(); return; }
      const other = { auto_cut: "half_cut", half_cut: "auto_cut" }[el.dataset.k];
      if (other && el.checked) {
        this._jo[other] = false;
        const o = root.querySelector(`.jo[data-k="${other}"]`);
        if (o) o.checked = false;
      }
    }));
    // Entitaet aus der Liste waehlen: Feld anhaken; „Eigener Text …“ zeigt das Textfeld
    root.querySelectorAll("select.joent").forEach((el) => el.addEventListener("change", () => {
      if (!this._jo) return;
      if (el.value === "__custom") { this._jo.entCustom = true; this._jo.t_entity = ""; this._render(); return; }
      const first = el.options[0].value;
      this._jo.t_entity = el.value === first ? "" : el.value;
      const box = root.querySelector('.jof[value="entity"]');
      if (box && !box.checked) { box.checked = true; box.dispatchEvent(new Event("change")); }
    }));
    // Freie Zusatzzeile: beim Tippen automatisch anhaken
    root.querySelectorAll("input.xtext").forEach((el) => el.addEventListener("input", () => {
      const box = root.querySelector(`.jof[value="${el.dataset.x}"]`);
      if (box && el.value.trim() && !box.checked) { box.checked = true; box.dispatchEvent(new Event("change")); }
    }));
    root.querySelectorAll(".jof").forEach((el) => el.addEventListener("change", () => {
      if (!this._jo) return;
      this._jo.fields = [...root.querySelectorAll(".jof")].filter((x) => x.checked).map((x) => x.value);
    }));
    const q = root.querySelector("#q");
    if (q) {
      q.addEventListener("keydown", (e) => { if (e.key === "Enter") { clearTimeout(this._qt); this._runSearch(); } });
      // Suche schon beim Tippen (kurz warten, bis die Eingabe ruht)
      q.addEventListener("input", () => {
        clearTimeout(this._qt);
        this._qt = setTimeout(async () => {
          const pos = q.selectionStart;
          await this._runSearch();
          const n = this.shadowRoot.querySelector("#q");
          if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { /* egal */ } }
        }, 300);
      });
    }
    root.querySelectorAll("input.scope").forEach((c) => c.addEventListener("change", () => {
      const sc = [...root.querySelectorAll("input.scope")].filter((x) => x.checked).map((x) => x.value);
      this._scope = sc.length ? sc : ["device", "entity", "area", "maker", "integration"];
      this._runSearch();
    }));
  }
}
if (!customElements.get("ptoucher-panel")) customElements.define("ptoucher-panel", PtouchLabelPanel);
