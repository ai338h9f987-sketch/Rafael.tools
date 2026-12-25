/*
 * Car catalog for the comparison tool.
 * Figures are approximate manufacturer data for the listed engine/gearbox version.
 * Versions differ by market; use null when a value isn't known.
 *
 * power hp (л.с.) · torque Nm · accel 0–100 km/h s · vmax km/h · fuel l/100 km (combined)
 * range km (EVs) · sizes mm · weight kg (curb) · trunk l · tank l
 */
window.CARS = [
  { id: "lada-granta", brand: "Lada", model: "Granta", gen: "седан, с 2018", country: "Россия", body: "Седан", shape: "sedan", from: 2018,
    engine: "1.6 бензин", fuelType: "Бензин", power: 90, torque: 143, accel: 11.6, vmax: 170, fuel: 6.8, range: null,
    drive: "Передний", gearbox: "5-ст. механика", length: 4280, width: 1700, height: 1500, wheelbase: 2476, clearance: 180, weight: 1160, trunk: 520, tank: 50 },
  { id: "lada-vesta", brand: "Lada", model: "Vesta", gen: "седан, 2015–2022", country: "Россия", body: "Седан", shape: "sedan", from: 2015,
    engine: "1.6 бензин", fuelType: "Бензин", power: 106, torque: 148, accel: 11.8, vmax: 178, fuel: 6.9, range: null,
    drive: "Передний", gearbox: "5-ст. механика", length: 4410, width: 1764, height: 1497, wheelbase: 2635, clearance: 178, weight: 1230, trunk: 480, tank: 55 },
  { id: "lada-niva-legend", brand: "Lada", model: "Niva Legend", gen: "3 двери, с 1977", country: "Россия", body: "Внедорожник", shape: "suv", from: 1977,
    engine: "1.7 бензин", fuelType: "Бензин", power: 83, torque: 129, accel: 17.0, vmax: 142, fuel: 9.9, range: null,
    drive: "Полный", gearbox: "5-ст. механика", length: 3740, width: 1680, height: 1640, wheelbase: 2200, clearance: 200, weight: 1285, trunk: 265, tank: 42 },
  { id: "kia-rio", brand: "Kia", model: "Rio", gen: "4-е поколение, 2017–2022", country: "Южная Корея", body: "Седан", shape: "sedan", from: 2017,
    engine: "1.6 бензин", fuelType: "Бензин", power: 123, torque: 151, accel: 11.2, vmax: 192, fuel: 6.6, range: null,
    drive: "Передний", gearbox: "6-ст. автомат", length: 4400, width: 1740, height: 1470, wheelbase: 2600, clearance: 160, weight: 1198, trunk: 480, tank: 50 },
  { id: "vw-polo", brand: "Volkswagen", model: "Polo", gen: "лифтбек, с 2020", country: "Германия", body: "Лифтбек", shape: "hatch", from: 2020,
    engine: "1.6 бензин", fuelType: "Бензин", power: 110, torque: 155, accel: 11.9, vmax: 184, fuel: 6.2, range: null,
    drive: "Передний", gearbox: "6-ст. автомат", length: 4483, width: 1706, height: 1471, wheelbase: 2552, clearance: 163, weight: 1215, trunk: 550, tank: 55 },
  { id: "skoda-octavia", brand: "Škoda", model: "Octavia", gen: "A8, с 2020", country: "Чехия", body: "Лифтбек", shape: "hatch", from: 2020,
    engine: "1.4 турбо", fuelType: "Бензин", power: 150, torque: 250, accel: 8.6, vmax: 220, fuel: 6.1, range: null,
    drive: "Передний", gearbox: "8-ст. автомат", length: 4689, width: 1829, height: 1470, wheelbase: 2686, clearance: null, weight: 1365, trunk: 600, tank: 50 },
  { id: "toyota-camry", brand: "Toyota", model: "Camry", gen: "XV70, 2017–2024", country: "Япония", body: "Седан", shape: "sedan", from: 2017,
    engine: "2.5 бензин", fuelType: "Бензин", power: 200, torque: 243, accel: 8.7, vmax: 210, fuel: 7.6, range: null,
    drive: "Передний", gearbox: "8-ст. автомат", length: 4885, width: 1840, height: 1445, wheelbase: 2825, clearance: 155, weight: 1550, trunk: 493, tank: 60 },
  { id: "toyota-rav4", brand: "Toyota", model: "RAV4", gen: "XA50, с 2019", country: "Япония", body: "Кроссовер", shape: "suv", from: 2019,
    engine: "2.0 бензин", fuelType: "Бензин", power: 149, torque: 206, accel: 11.0, vmax: 180, fuel: 7.3, range: null,
    drive: "Полный", gearbox: "Вариатор", length: 4600, width: 1855, height: 1685, wheelbase: 2690, clearance: 195, weight: 1615, trunk: 580, tank: 55 },
  { id: "bmw-330i", brand: "BMW", model: "330i", gen: "G20, с 2019", country: "Германия", body: "Седан", shape: "sedan", from: 2019,
    engine: "2.0 турбо", fuelType: "Бензин", power: 258, torque: 400, accel: 5.8, vmax: 250, fuel: 6.4, range: null,
    drive: "Задний", gearbox: "8-ст. автомат", length: 4709, width: 1827, height: 1442, wheelbase: 2851, clearance: null, weight: 1545, trunk: 480, tank: 59 },
  { id: "mercedes-c200", brand: "Mercedes-Benz", model: "C 200", gen: "W206, с 2021", country: "Германия", body: "Седан", shape: "sedan", from: 2021,
    engine: "1.5 турбо + мягкий гибрид", fuelType: "Бензин", power: 204, torque: 300, accel: 7.3, vmax: 246, fuel: 6.9, range: null,
    drive: "Задний", gearbox: "9-ст. автомат", length: 4751, width: 1820, height: 1438, wheelbase: 2865, clearance: null, weight: 1640, trunk: 455, tank: 66 },
  { id: "tesla-model-3", brand: "Tesla", model: "Model 3 Long Range", gen: "с 2024", country: "США", body: "Седан", shape: "sedan", from: 2024,
    engine: "Два электромотора", fuelType: "Электро", power: null, torque: null, accel: 4.4, vmax: 201, fuel: null, range: 629,
    drive: "Полный", gearbox: "Редуктор", length: 4720, width: 1850, height: 1441, wheelbase: 2875, clearance: 138, weight: 1828, trunk: 594, tank: null },
  { id: "geely-monjaro", brand: "Geely", model: "Monjaro", gen: "с 2022", country: "Китай", body: "Кроссовер", shape: "suv", from: 2022,
    engine: "2.0 турбо", fuelType: "Бензин", power: 238, torque: 350, accel: 7.7, vmax: 215, fuel: 8.1, range: null,
    drive: "Полный", gearbox: "8-ст. автомат", length: 4770, width: 1895, height: 1689, wheelbase: 2845, clearance: 200, weight: 1765, trunk: null, tank: 62 }
];

/* ---- Wider catalog, one car per line ----
   id, brand, model, generation, country, body, shape, from, engine, fuel type,
   hp, Nm, 0–100 s, vmax, l/100 km, EV range km, drive, gearbox, [length, width, height, wheelbase],
   clearance, weight, trunk, tank, Wikipedia articles for the photo */
(function () {
  const car = ([id, brand, model, gen, country, body, shape, from, engine, fuelType, power, torque, accel, vmax, fuel, range,
    drive, gearbox, [length, width, height, wheelbase], clearance, weight, trunk, tank, wiki]) =>
    ({ id, brand, model, gen, country, body, shape, from, engine, fuelType, power, torque, accel, vmax, fuel, range,
      drive, gearbox, length, width, height, wheelbase, clearance, weight, trunk, tank, wiki });
  const P = "Передний", F = "Полный", Z = "Задний", E = "Электро", B = "Бензин", D = "Дизель";
  window.CARS.push(...[
    // Россия
    ["lada-largus", "Lada", "Largus", "универсал, с 2021", "Россия", "Универсал", "hatch", 2021, "1.6 бензин", B, 90, 143, 14.3, 156, 7.9, null, P, "5-ст. механика", [4470, 1750, 1670, 2905], 170, 1260, 560, 50, ["Lada Largus"]],
    ["lada-niva-travel", "Lada", "Niva Travel", "с 2021", "Россия", "Внедорожник", "suv", 2021, "1.7 бензин", B, 80, 127, 19.0, 140, 9.8, null, F, "5-ст. механика", [4099, 1804, 1690, 2450], 220, 1440, 415, 58, ["Lada Niva Travel", "Chevrolet Niva"]],
    ["uaz-patriot", "UAZ", "Patriot", "с 2005, рестайлинг 2019", "Россия", "Внедорожник", "suv", 2005, "2.7 бензин", B, 150, 235, 20.0, 150, 11.5, null, F, "5-ст. механика", [4785, 1900, 2005, 2760], 210, 2125, 1130, 72, ["UAZ Patriot"]],
    // Южная Корея
    ["kia-k5", "Kia", "K5", "3-е поколение, с 2020", "Южная Корея", "Седан", "sedan", 2020, "2.5 бензин", B, 194, 246, 8.6, 210, 7.7, null, P, "8-ст. автомат", [4905, 1860, 1445, 2850], 155, 1520, 510, 60, ["Kia K5", "Kia Optima"]],
    ["kia-ceed", "Kia", "Ceed", "3-е поколение, с 2018", "Южная Корея", "Хэтчбек", "hatch", 2018, "1.6 бензин", B, 128, 155, 10.4, 192, 7.0, null, P, "6-ст. автомат", [4310, 1800, 1447, 2650], 150, 1300, 395, 50, ["Kia Ceed"]],
    ["kia-seltos", "Kia", "Seltos", "1-е поколение, с 2019", "Южная Корея", "Кроссовер", "suv", 2019, "2.0 бензин", B, 149, 179, 10.4, 186, 7.6, null, P, "Вариатор", [4370, 1800, 1645, 2610], 190, 1380, 433, 50, ["Kia Seltos"]],
    ["kia-sportage", "Kia", "Sportage", "5-е поколение, с 2021", "Южная Корея", "Кроссовер", "suv", 2021, "2.0 бензин", B, 150, 192, 11.5, 186, 8.6, null, F, "6-ст. автомат", [4660, 1865, 1660, 2755], 181, 1590, 591, 54, ["Kia Sportage"]],
    ["kia-sorento", "Kia", "Sorento", "4-е поколение, с 2020", "Южная Корея", "Кроссовер", "suv", 2020, "2.5 бензин", B, 180, 232, 9.9, 195, 9.5, null, F, "8-ст. автомат", [4810, 1900, 1700, 2815], 176, 1800, 705, 67, ["Kia Sorento"]],
    ["kia-ev6", "Kia", "EV6", "с 2021", "Южная Корея", "Кроссовер", "suv", 2021, "Два электромотора", E, 325, 605, 5.2, 185, null, 506, F, "Редуктор", [4680, 1880, 1550, 2900], 160, 2090, 490, null, ["Kia EV6"]],
    ["hyundai-solaris", "Hyundai", "Solaris", "2-е поколение, 2017–2022", "Южная Корея", "Седан", "sedan", 2017, "1.6 бензин", B, 123, 151, 11.2, 192, 6.6, null, P, "6-ст. автомат", [4405, 1729, 1469, 2600], 160, 1198, 480, 50, ["Hyundai Solaris", "Hyundai Accent"]],
    ["hyundai-elantra", "Hyundai", "Elantra", "7-е поколение, с 2020", "Южная Корея", "Седан", "sedan", 2020, "1.6 бензин", B, 128, 155, 10.9, 200, 6.8, null, P, "Вариатор", [4675, 1825, 1430, 2720], 150, 1260, 474, 47, ["Hyundai Elantra"]],
    ["hyundai-creta", "Hyundai", "Creta", "1-е поколение, 2016–2021", "Южная Корея", "Кроссовер", "suv", 2016, "1.6 бензин", B, 123, 151, 12.1, 169, 7.8, null, P, "6-ст. автомат", [4270, 1780, 1630, 2590], 190, 1340, 402, 55, ["Hyundai Creta"]],
    ["hyundai-tucson", "Hyundai", "Tucson", "4-е поколение, с 2020", "Южная Корея", "Кроссовер", "suv", 2020, "2.0 бензин", B, 150, 192, 11.6, 181, 8.6, null, F, "6-ст. автомат", [4630, 1865, 1665, 2755], 181, 1576, 620, 54, ["Hyundai Tucson"]],
    ["hyundai-santa-fe", "Hyundai", "Santa Fe", "4-е поколение, 2018–2023", "Южная Корея", "Кроссовер", "suv", 2018, "2.5 бензин", B, 179, 232, 9.9, 190, 9.8, null, F, "6-ст. автомат", [4785, 1900, 1685, 2765], 185, 1720, 625, 67, ["Hyundai Santa Fe"]],
    ["hyundai-ioniq-5", "Hyundai", "Ioniq 5", "с 2021", "Южная Корея", "Кроссовер", "suv", 2021, "Два электромотора", E, 325, 605, 5.2, 185, null, 481, F, "Редуктор", [4635, 1890, 1605, 3000], 160, 2100, 527, null, ["Hyundai Ioniq 5"]],
    // Япония
    ["toyota-corolla", "Toyota", "Corolla", "E210, с 2018", "Япония", "Седан", "sedan", 2019, "1.6 бензин", B, 122, 153, 11.0, 185, 6.6, null, P, "Вариатор", [4630, 1780, 1435, 2700], 150, 1295, 470, 50, ["Toyota Corolla (E210)", "Toyota Corolla"]],
    ["toyota-prius", "Toyota", "Prius", "5-е поколение, с 2023", "Япония", "Лифтбек", "hatch", 2023, "2.0 гибрид", "Гибрид", 196, 188, 7.4, 177, 4.4, null, P, "Вариатор", [4600, 1780, 1430, 2750], null, 1420, 410, 43, ["Toyota Prius (XW60)", "Toyota Prius"]],
    ["toyota-prado", "Toyota", "Land Cruiser Prado", "J150, 2009–2023", "Япония", "Внедорожник", "suv", 2009, "2.7 бензин", B, 163, 246, 13.9, 165, 11.0, null, F, "6-ст. автомат", [4840, 1885, 1880, 2790], 215, 2100, null, 87, ["Toyota Land Cruiser Prado", "Toyota Land Cruiser Prado (J150)"]],
    ["toyota-land-cruiser-300", "Toyota", "Land Cruiser 300", "J300, с 2021", "Япония", "Внедорожник", "suv", 2021, "3.5 V6 битурбо", B, 415, 650, 6.7, 210, 13.4, null, F, "10-ст. автомат", [4985, 1980, 1945, 2850], 230, 2560, null, 80, ["Toyota Land Cruiser (J300)", "Toyota Land Cruiser"]],
    ["lexus-rx", "Lexus", "RX 350", "5-е поколение, с 2022", "Япония", "Кроссовер", "suv", 2022, "2.4 турбо", B, 279, 430, 7.5, 200, 9.5, null, F, "8-ст. автомат", [4890, 1920, 1695, 2850], 190, 2020, 461, 65, ["Lexus RX"]],
    ["mazda-3", "Mazda", "3", "BP, с 2019", "Япония", "Хэтчбек", "hatch", 2019, "2.0 бензин", B, 150, 213, 10.4, 197, 6.3, null, P, "6-ст. автомат", [4460, 1795, 1435, 2725], null, 1350, 358, 51, ["Mazda3"]],
    ["mazda-6", "Mazda", "6", "GJ, 2012–2023", "Япония", "Седан", "sedan", 2012, "2.5 бензин", B, 194, 258, 8.1, 223, 6.6, null, P, "6-ст. автомат", [4870, 1840, 1450, 2830], 165, 1468, 429, 62, ["Mazda6"]],
    ["mazda-cx-5", "Mazda", "CX-5", "KF, с 2017", "Япония", "Кроссовер", "suv", 2017, "2.5 бензин", B, 194, 258, 9.0, 195, 7.4, null, F, "6-ст. автомат", [4550, 1840, 1680, 2700], 192, 1610, 522, 58, ["Mazda CX-5"]],
    ["honda-civic", "Honda", "Civic", "11-е поколение, с 2021", "Япония", "Седан", "sedan", 2021, "2.0 бензин", B, 158, 187, 9.2, 200, 7.0, null, P, "Вариатор", [4674, 1802, 1415, 2735], null, 1325, 419, 47, ["Honda Civic (eleventh generation)", "Honda Civic"]],
    ["honda-cr-v", "Honda", "CR-V", "6-е поколение, с 2022", "Япония", "Кроссовер", "suv", 2022, "1.5 турбо", B, 190, 243, 8.7, 200, 7.8, null, F, "Вариатор", [4706, 1867, 1681, 2700], 198, 1650, 589, 57, ["Honda CR-V"]],
    ["nissan-qashqai", "Nissan", "Qashqai", "J12, с 2021", "Япония", "Кроссовер", "suv", 2021, "1.3 турбо", B, 158, 270, 9.2, 199, 6.3, null, P, "Вариатор", [4425, 1835, 1625, 2665], 180, 1455, 504, 55, ["Nissan Qashqai"]],
    ["nissan-x-trail", "Nissan", "X-Trail", "T33, с 2021", "Япония", "Кроссовер", "suv", 2021, "1.5 турбо", B, 163, 300, 9.6, 200, 7.1, null, P, "Вариатор", [4680, 1840, 1725, 2705], 205, 1590, 585, 55, ["Nissan X-Trail"]],
    ["mitsubishi-outlander", "Mitsubishi", "Outlander", "4-е поколение, с 2021", "Япония", "Кроссовер", "suv", 2021, "2.5 бензин", B, 181, 244, 10.2, 190, 8.2, null, F, "Вариатор", [4710, 1860, 1745, 2705], 210, 1630, 495, 55, ["Mitsubishi Outlander"]],
    ["mitsubishi-pajero-sport", "Mitsubishi", "Pajero Sport", "3-е поколение, с 2015", "Япония", "Внедорожник", "suv", 2015, "2.4 дизель", D, 181, 430, 11.5, 180, 8.0, null, F, "8-ст. автомат", [4785, 1815, 1805, 2800], 218, 2000, 673, 68, ["Mitsubishi Pajero Sport"]],
    ["subaru-forester", "Subaru", "Forester", "SK, 2018–2024", "Япония", "Кроссовер", "suv", 2018, "2.5 бензин", B, 185, 239, 9.5, 207, 8.1, null, F, "Вариатор", [4625, 1815, 1730, 2670], 220, 1560, 505, 63, ["Subaru Forester"]],
    // Германия
    ["vw-golf", "Volkswagen", "Golf", "Mk8, с 2019", "Германия", "Хэтчбек", "hatch", 2019, "1.5 TSI", B, 150, 250, 8.5, 224, 5.6, null, P, "7-ст. робот DSG", [4284, 1789, 1456, 2636], null, 1340, 381, 50, ["Volkswagen Golf Mk8", "Volkswagen Golf"]],
    ["vw-passat", "Volkswagen", "Passat", "B8, 2014–2023", "Германия", "Седан", "sedan", 2014, "1.4 TSI", B, 150, 250, 8.4, 220, 5.8, null, P, "7-ст. робот DSG", [4767, 1832, 1456, 2791], null, 1450, 586, 66, ["Volkswagen Passat (B8)", "Volkswagen Passat"]],
    ["vw-tiguan", "Volkswagen", "Tiguan", "2-е поколение, 2016–2024", "Германия", "Кроссовер", "suv", 2016, "2.0 TSI", B, 180, 320, 7.7, 208, 8.0, null, F, "7-ст. робот DSG", [4486, 1839, 1673, 2681], 200, 1640, 615, 58, ["Volkswagen Tiguan"]],
    ["vw-touareg", "Volkswagen", "Touareg", "CR, с 2018", "Германия", "Кроссовер", "suv", 2018, "3.0 V6 дизель", D, 249, 600, 6.8, 235, 7.3, null, F, "8-ст. автомат", [4878, 1984, 1717, 2904], 215, 2070, 810, 90, ["Volkswagen Touareg"]],
    ["vw-id4", "Volkswagen", "ID.4", "с 2020", "Германия", "Кроссовер", "suv", 2020, "Электромотор", E, 204, 310, 8.5, 160, null, 520, Z, "Редуктор", [4584, 1852, 1612, 2765], null, 2124, 543, null, ["Volkswagen ID.4"]],
    ["skoda-rapid", "Škoda", "Rapid", "2-е поколение, 2020–2022", "Чехия", "Лифтбек", "hatch", 2020, "1.6 бензин", B, 110, 155, 11.4, 189, 6.5, null, P, "6-ст. автомат", [4483, 1706, 1474, 2602], 163, 1235, 530, 55, ["Škoda Rapid (2019)", "Škoda Rapid"]],
    ["skoda-superb", "Škoda", "Superb", "B8, 2015–2023", "Чехия", "Лифтбек", "sedan", 2015, "2.0 TSI", B, 220, 350, 7.0, 245, 6.9, null, P, "6-ст. робот DSG", [4861, 1864, 1468, 2841], 149, 1505, 625, 66, ["Škoda Superb"]],
    ["skoda-kodiaq", "Škoda", "Kodiaq", "1-е поколение, 2016–2024", "Чехия", "Кроссовер", "suv", 2016, "2.0 TSI", B, 180, 320, 8.0, 207, 7.7, null, F, "7-ст. робот DSG", [4697, 1882, 1676, 2791], 190, 1700, 720, 60, ["Škoda Kodiaq"]],
    ["bmw-530i", "BMW", "530i", "G30, 2017–2023", "Германия", "Седан", "sedan", 2017, "2.0 турбо", B, 252, 350, 6.2, 250, 6.4, null, Z, "8-ст. автомат", [4936, 1868, 1479, 2975], null, 1540, 530, 68, ["BMW 5 Series (G30)", "BMW 5 Series"]],
    ["bmw-x3", "BMW", "X3 xDrive20d", "G01, 2017–2024", "Германия", "Кроссовер", "suv", 2017, "2.0 дизель", D, 190, 400, 8.0, 213, 5.7, null, F, "8-ст. автомат", [4708, 1891, 1676, 2864], 204, 1745, 550, 68, ["BMW X3 (G01)", "BMW X3"]],
    ["bmw-x5", "BMW", "X5 xDrive30d", "G05, с 2018", "Германия", "Кроссовер", "suv", 2018, "3.0 дизель", D, 286, 650, 6.1, 230, 7.4, null, F, "8-ст. автомат", [4922, 2004, 1745, 2975], 214, 2110, 650, 80, ["BMW X5 (G05)", "BMW X5"]],
    ["mercedes-e200", "Mercedes-Benz", "E 200", "W214, с 2023", "Германия", "Седан", "sedan", 2023, "2.0 турбо", B, 204, 320, 7.5, 240, 7.1, null, Z, "9-ст. автомат", [4949, 1880, 1468, 2961], null, 1735, 540, 66, ["Mercedes-Benz E-Class (W214)", "Mercedes-Benz E-Class"]],
    ["mercedes-s450", "Mercedes-Benz", "S 450 4MATIC", "W223, с 2020", "Германия", "Седан", "sedan", 2020, "3.0 турбо", B, 367, 500, 5.1, 250, 8.4, null, F, "9-ст. автомат", [5179, 1954, 1503, 3106], null, 1995, 550, 76, ["Mercedes-Benz S-Class (W223)", "Mercedes-Benz S-Class"]],
    ["mercedes-glc", "Mercedes-Benz", "GLC 200 4MATIC", "X254, с 2022", "Германия", "Кроссовер", "suv", 2022, "2.0 турбо", B, 204, 320, 7.8, 219, 7.7, null, F, "9-ст. автомат", [4716, 1890, 1640, 2888], null, 1885, 620, 62, ["Mercedes-Benz GLC (X254)", "Mercedes-Benz GLC"]],
    ["mercedes-g500", "Mercedes-Benz", "G 500", "W463, с 2018", "Германия", "Внедорожник", "suv", 2018, "4.0 V8 битурбо", B, 422, 610, 5.9, 210, 12.8, null, F, "9-ст. автомат", [4817, 1931, 1969, 2890], 241, 2429, 640, 100, ["Mercedes-Benz G-Class (W463)", "Mercedes-Benz G-Class"]],
    ["audi-a4", "Audi", "A4", "B9, 2015–2024", "Германия", "Седан", "sedan", 2015, "2.0 TFSI", B, 190, 320, 7.3, 241, 6.1, null, P, "7-ст. робот S tronic", [4762, 1847, 1431, 2820], null, 1445, 460, 54, ["Audi A4 (B9)", "Audi A4"]],
    ["audi-a6", "Audi", "A6 45 TFSI quattro", "C8, с 2018", "Германия", "Седан", "sedan", 2018, "2.0 TFSI", B, 245, 370, 6.0, 250, 7.1, null, F, "7-ст. робот S tronic", [4939, 1886, 1457, 2924], null, 1705, 530, 73, ["Audi A6 (C8)", "Audi A6"]],
    ["audi-q5", "Audi", "Q5 45 TFSI quattro", "FY, с 2016", "Германия", "Кроссовер", "suv", 2016, "2.0 TFSI", B, 249, 370, 6.3, 240, 7.7, null, F, "7-ст. робот S tronic", [4682, 1893, 1662, 2819], 200, 1795, 520, 70, ["Audi Q5"]],
    ["audi-q7", "Audi", "Q7 45 TDI", "4M, с 2015", "Германия", "Кроссовер", "suv", 2015, "3.0 V6 дизель", D, 231, 500, 7.1, 229, 7.2, null, F, "8-ст. автомат", [5063, 1970, 1741, 2994], 235, 2095, 865, 85, ["Audi Q7"]],
    ["porsche-911", "Porsche", "911 Carrera S", "992, с 2019", "Германия", "Купе", "sedan", 2019, "3.0 оппозитный битурбо", B, 450, 530, 3.7, 308, 10.1, null, Z, "8-ст. робот PDK", [4519, 1852, 1300, 2450], null, 1515, 132, 64, ["Porsche 911 (992)", "Porsche 911"]],
    ["porsche-cayenne", "Porsche", "Cayenne", "E3, с 2017", "Германия", "Кроссовер", "suv", 2017, "3.0 V6 турбо", B, 340, 450, 6.2, 245, 9.4, null, F, "8-ст. автомат", [4918, 1983, 1696, 2895], 210, 1985, 770, 75, ["Porsche Cayenne"]],
    ["porsche-taycan", "Porsche", "Taycan 4S", "с 2019", "Германия", "Седан", "sedan", 2019, "Два электромотора", E, 530, 640, 4.0, 250, null, 463, F, "2-ст. редуктор", [4963, 1966, 1379, 2900], null, 2220, 407, null, ["Porsche Taycan"]],
    // Европа
    ["renault-logan", "Renault", "Logan", "2-е поколение, 2014–2022", "Франция", "Седан", "sedan", 2014, "1.6 бензин", B, 113, 152, 11.9, 175, 7.1, null, P, "5-ст. механика", [4359, 1733, 1517, 2634], 172, 1094, 510, 50, ["Renault Logan", "Dacia Logan"]],
    ["renault-duster", "Renault", "Duster", "2-е поколение, 2021–2024", "Франция", "Кроссовер", "suv", 2021, "1.3 турбо", B, 150, 250, 10.4, 192, 7.4, null, F, "6-ст. механика", [4341, 1804, 1682, 2673], 210, 1405, 376, 50, ["Renault Duster", "Dacia Duster"]],
    ["renault-arkana", "Renault", "Arkana", "с 2019", "Франция", "Кроссовер", "suv", 2019, "1.3 турбо", B, 150, 250, 10.5, 191, 7.2, null, F, "Вариатор", [4545, 1820, 1565, 2721], 208, 1450, 409, 50, ["Renault Arkana"]],
    ["volvo-xc60", "Volvo", "XC60 B5 AWD", "2-е поколение, с 2017", "Швеция", "Кроссовер", "suv", 2017, "2.0 турбо, мягкий гибрид", B, 250, 350, 6.9, 180, 7.8, null, F, "8-ст. автомат", [4708, 1902, 1658, 2865], 216, 1820, 483, 71, ["Volvo XC60"]],
    ["volvo-xc90", "Volvo", "XC90 B5 AWD", "2-е поколение, с 2015", "Швеция", "Кроссовер", "suv", 2015, "2.0 турбо, мягкий гибрид", B, 250, 350, 7.7, 180, 8.6, null, F, "8-ст. автомат", [4953, 1958, 1776, 2984], 238, 2025, 680, 71, ["Volvo XC90"]],
    ["land-rover-defender", "Land Rover", "Defender 110 D300", "L663, с 2020", "Великобритания", "Внедорожник", "suv", 2020, "3.0 дизель", D, 300, 650, 6.7, 191, 9.6, null, F, "8-ст. автомат", [5018, 2008, 1967, 3022], 291, 2361, 786, 90, ["Land Rover Defender (L663)", "Land Rover Defender"]],
    ["range-rover-sport", "Land Rover", "Range Rover Sport P400", "L461, с 2022", "Великобритания", "Кроссовер", "suv", 2022, "3.0 турбо, мягкий гибрид", B, 400, 550, 5.9, 242, 9.8, null, F, "8-ст. автомат", [4946, 2047, 1820, 2997], null, 2310, 647, 80, ["Range Rover Sport (third generation)", "Range Rover Sport"]],
    // США
    ["ford-focus", "Ford", "Focus", "3-е поколение, 2011–2019", "США", "Хэтчбек", "hatch", 2011, "1.6 бензин", B, 125, 159, 11.9, 193, 6.6, null, P, "6-ст. робот", [4360, 1823, 1484, 2648], 165, 1280, 277, 55, ["Ford Focus (third generation)", "Ford Focus"]],
    ["ford-mustang", "Ford", "Mustang GT", "S650, с 2023", "США", "Купе", "sedan", 2023, "5.0 V8", B, 446, 540, 4.9, 250, 12.4, null, Z, "10-ст. автомат", [4811, 1916, 1397, 2720], null, 1770, 383, 61, ["Ford Mustang (seventh generation)", "Ford Mustang"]],
    ["ford-f-150", "Ford", "F-150", "14-е поколение, с 2020", "США", "Пикап", "suv", 2021, "3.5 V6 EcoBoost", B, 400, 677, 6.0, 170, 11.8, null, F, "10-ст. автомат", [5885, 2029, 1961, 3683], 239, 2300, null, 136, ["Ford F-Series (fourteenth generation)", "Ford F-150"]],
    ["chevrolet-tahoe", "Chevrolet", "Tahoe", "5-е поколение, с 2020", "США", "Внедорожник", "suv", 2021, "5.3 V8", B, 355, 519, 7.3, 180, 13.3, null, F, "10-ст. автомат", [5351, 2058, 1927, 3071], 203, 2590, 722, 91, ["Chevrolet Tahoe"]],
    ["jeep-wrangler", "Jeep", "Wrangler Unlimited", "JL, с 2018", "США", "Внедорожник", "suv", 2018, "2.0 турбо", B, 272, 400, 7.6, 177, 10.1, null, F, "8-ст. автомат", [4882, 1894, 1901, 3008], 232, 1990, 548, 81, ["Jeep Wrangler (JL)", "Jeep Wrangler"]],
    ["tesla-model-y", "Tesla", "Model Y Long Range", "с 2020, обновление 2025", "США", "Кроссовер", "suv", 2020, "Два электромотора", E, null, null, 4.8, 201, null, 586, F, "Редуктор", [4790, 1921, 1624, 2890], 167, 1997, 854, null, ["Tesla Model Y"]],
    ["tesla-model-s", "Tesla", "Model S", "с 2012, рестайлинг 2021", "США", "Лифтбек", "sedan", 2021, "Два электромотора", E, null, null, 3.2, 250, null, 634, F, "Редуктор", [4970, 1964, 1445, 2960], null, 2069, 793, null, ["Tesla Model S"]],
    // Китай
    ["haval-jolion", "Haval", "Jolion", "с 2021", "Китай", "Кроссовер", "suv", 2021, "1.5 турбо", B, 143, 210, 10.5, 180, 7.4, null, P, "7-ст. робот", [4472, 1841, 1619, 2700], 190, 1400, 337, 55, ["Haval Jolion"]],
    ["haval-f7", "Haval", "F7", "с 2019", "Китай", "Кроссовер", "suv", 2019, "2.0 турбо", B, 190, 340, 9.0, 195, 8.6, null, F, "7-ст. робот", [4620, 1846, 1690, 2725], 190, 1630, null, 64, ["Haval F7"]],
    ["chery-tiggo-7-pro-max", "Chery", "Tiggo 7 Pro Max", "с 2022", "Китай", "Кроссовер", "suv", 2022, "1.5 турбо", B, 147, 210, 11.5, 186, 7.8, null, P, "Вариатор", [4500, 1842, 1705, 2670], 190, 1500, 475, 51, ["Chery Tiggo 7"]],
    ["chery-tiggo-8-pro", "Chery", "Tiggo 8 Pro", "с 2021", "Китай", "Кроссовер", "suv", 2021, "1.6 турбо", B, 186, 275, 9.6, 200, 8.4, null, P, "7-ст. робот", [4722, 1860, 1745, 2710], 190, 1595, null, 51, ["Chery Tiggo 8"]],
    ["omoda-c5", "Omoda", "C5", "с 2022", "Китай", "Кроссовер", "suv", 2022, "1.5 турбо", B, 147, 210, 11.0, 186, 7.4, null, P, "Вариатор", [4400, 1830, 1588, 2630], 190, 1395, 378, 51, ["Omoda 5", "Chery Omoda 5"]],
    ["geely-coolray", "Geely", "Coolray", "с 2019, рестайлинг 2023", "Китай", "Кроссовер", "suv", 2019, "1.5 турбо", B, 150, 255, 8.4, 190, 6.6, null, P, "7-ст. робот", [4330, 1800, 1609, 2600], 196, 1340, 330, 45, ["Geely Coolray", "Geely Binyue"]],
    ["geely-atlas", "Geely", "Atlas", "2-е поколение, с 2023", "Китай", "Кроссовер", "suv", 2023, "2.0 турбо", B, 200, 320, 8.6, 200, 8.4, null, F, "8-ст. автомат", [4670, 1900, 1705, 2785], 200, 1730, 528, 55, ["Geely Boyue L", "Geely Atlas"]],
    ["changan-cs55-plus", "Changan", "CS55 Plus", "с 2021", "Китай", "Кроссовер", "suv", 2021, "1.5 турбо", B, 181, 300, 9.5, 190, 7.4, null, P, "7-ст. робот", [4515, 1865, 1680, 2656], 190, 1520, null, 53, ["Changan CS55 Plus", "Changan CS55"]],
    ["changan-uni-v", "Changan", "Uni-V", "с 2022", "Китай", "Лифтбек", "sedan", 2022, "1.5 турбо", B, 181, 300, 8.0, 200, 6.6, null, P, "7-ст. робот", [4680, 1838, 1430, 2750], null, 1400, null, 53, ["Changan Uni-V"]],
    ["byd-seal", "BYD", "Seal AWD", "с 2022", "Китай", "Седан", "sedan", 2022, "Два электромотора", E, 530, 670, 3.8, 180, null, 520, F, "Редуктор", [4800, 1875, 1460, 2920], null, 2185, 400, null, ["BYD Seal"]],
    ["zeekr-001", "Zeekr", "001", "с 2021", "Китай", "Универсал", "hatch", 2021, "Два электромотора", E, 544, 768, 3.8, 200, null, 580, F, "Редуктор", [4970, 1999, 1560, 3005], null, 2345, 539, null, ["Zeekr 001"]],
    // Ещё модели; null = точных данных нет
    ["nissan-leaf", "Nissan", "Leaf 40 кВт·ч", "ZE1, 2017–2025", "Япония", "Хэтчбек", "hatch", 2017, "Электромотор", E, 150, 320, 7.9, 144, null, 270, P, "Редуктор", [4490, 1788, 1540, 2700], 150, 1580, 435, null, ["Nissan Leaf"]],
    ["bmw-i4", "BMW", "i4 eDrive40", "G26, с 2021", "Германия", "Лифтбек", "hatch", 2021, "Электромотор", E, 340, 430, 5.7, 190, null, 590, Z, "Редуктор", [4783, 1852, 1448, 2856], 125, 2050, 470, null, ["BMW i4"]],
    ["mercedes-g63", "Mercedes-Benz", "AMG G 63", "W463, с 2018", "Германия", "Внедорожник", "suv", 2018, "4.0 V8 битурбо", B, 585, 850, 4.5, 220, 13.1, null, F, "9-ст. автомат", [4873, 1984, 1966, 2890], null, 2560, null, 100, ["Mercedes-AMG G63", "Mercedes-Benz G-Class"]],
    ["chevrolet-cobalt", "Chevrolet", "Cobalt", "2-е поколение, с 2011", "США", "Седан", "sedan", 2011, "1.5 бензин", B, 106, 134, 11.7, 170, 6.5, null, P, "5-ст. механика", [4479, 1735, 1514, 2620], 160, 1146, 545, 47, ["Chevrolet Cobalt (international)", "Chevrolet Cobalt"]],
    ["byd-atto-3", "BYD", "Atto 3 (Yuan Plus)", "с 2022", "Китай", "Кроссовер", "suv", 2022, "Электромотор", E, 204, 310, 7.3, 160, null, 420, P, "Редуктор", [4455, 1875, 1615, 2720], 175, 1750, 440, null, ["BYD Atto 3", "BYD Yuan Plus"]],
    // Прошлые поколения и классика; null = точных данных нет
    ["vaz-2101", "Lada", "ВАЗ-2101 «Копейка»", "1970–1988", "Россия", "Седан", "sedan", 1970, "1.2 бензин", "Бензин", 64, 87, 20.0, 140, null, null, "Задний", "4-ст. механика", [4073, 1611, 1440, 2424], 170, 955, 325, 39, ["VAZ-2101"]],
    ["vaz-2106", "Lada", "ВАЗ-2106 «Шестёрка»", "1976–2006", "Россия", "Седан", "sedan", 1976, "1.6 бензин", "Бензин", 75, 116, 17.5, 150, null, null, "Задний", "4-ст. механика", [4166, 1611, 1440, 2424], 170, 1045, 325, 39, ["VAZ-2106", "Lada Riva"]],
    ["vaz-2107", "Lada", "ВАЗ-2107 «Семёрка»", "1982–2012", "Россия", "Седан", "sedan", 1982, "1.5 бензин", "Бензин", 71, 104, 17.0, 150, null, null, "Задний", "5-ст. механика", [4145, 1620, 1446, 2424], 170, 1060, 325, 39, ["VAZ-2107", "Lada Riva"]],
    ["vaz-2109", "Lada", "ВАЗ-2109 «Девятка»", "1987–2011", "Россия", "Хэтчбек", "hatch", 1987, "1.5 бензин", "Бензин", 70, 106, null, 155, null, null, "Передний", "5-ст. механика", [4006, 1650, 1402, 2460], 165, 945, null, 43, ["Lada Samara"]],
    ["vaz-2110", "Lada", "ВАЗ-2110 «Десятка»", "1995–2007", "Россия", "Седан", "sedan", 1995, "1.5 бензин", "Бензин", 71, null, 14.0, 165, null, null, "Передний", "5-ст. механика", [4265, 1680, 1420, 2492], 165, 1010, 450, 43, ["Lada 110"]],
    ["lada-priora", "Lada", "Priora", "2007–2018", "Россия", "Седан", "sedan", 2007, "1.6 бензин", "Бензин", 98, 145, 11.5, 183, 7.2, null, "Передний", "5-ст. механика", [4350, 1680, 1420, 2492], 165, 1088, 430, 43, ["Lada Priora"]],
    ["gaz-24", "ГАЗ", "24 «Волга»", "1970–1985", "Россия", "Седан", "sedan", 1970, "2.4 бензин", "Бензин", 95, 186, null, 145, null, null, "Задний", "4-ст. механика", [4735, 1800, 1490, 2800], 174, 1420, null, 55, ["GAZ-24"]],
    ["uaz-469", "UAZ", "469", "1972–2003", "Россия", "Внедорожник", "suv", 1972, "2.4 бензин", "Бензин", 75, 167, null, 100, null, null, "Полный", "4-ст. механика", [4025, 1785, 2050, 2380], 220, 1650, null, 78, ["UAZ-469"]],
    ["moskvich-412", "Москвич", "412", "1967–1976", "Россия", "Седан", "sedan", 1967, "1.5 бензин", "Бензин", 75, 108, 19.0, 140, null, null, "Задний", "4-ст. механика", [4090, 1550, 1480, 2400], null, 1045, null, 46, ["Moskvitch 412"]],
    ["zaz-968m", "ЗАЗ", "968М «Запорожец»", "1979–1994", "Украина", "Седан", "sedan", 1979, "1.2 V4 бензин", "Бензин", 41, null, null, 118, null, null, "Задний", "4-ст. механика", [3765, 1490, 1400, 2160], 190, 840, null, 40, ["ZAZ Zaporozhets"]],
    ["mercedes-w123", "Mercedes-Benz", "240 D", "W123, 1976–1986", "Германия", "Седан", "sedan", 1976, "2.4 дизель", "Дизель", 72, 137, 22.0, 143, null, null, "Задний", "4-ст. механика", [4725, 1786, 1438, 2795], null, null, 500, 65, ["Mercedes-Benz W123"]],
    ["mercedes-w124", "Mercedes-Benz", "E 220", "W124, 1993–1995", "Германия", "Седан", "sedan", 1993, "2.2 бензин", "Бензин", 150, 210, 10.6, 210, null, null, "Задний", "5-ст. механика", [4740, 1740, 1431, 2800], null, null, 520, 70, ["Mercedes-Benz W124"]],
    ["mercedes-w140", "Mercedes-Benz", "S 500", "W140, 1991–1998", "Германия", "Седан", "sedan", 1991, "5.0 V8", "Бензин", 320, 470, 7.3, 250, null, null, "Задний", "5-ст. автомат", [5113, 1886, 1486, 3040], null, null, 525, 100, ["Mercedes-Benz S-Class (W140)"]],
    ["mercedes-w202", "Mercedes-Benz", "C 180", "W202, 1993–2000", "Германия", "Седан", "sedan", 1993, "1.8 бензин", "Бензин", 122, 170, 12.0, 193, null, null, "Задний", "5-ст. механика", [4487, 1720, 1414, 2690], null, null, 430, 62, ["Mercedes-Benz C-Class (W202)"]],
    ["mercedes-w210", "Mercedes-Benz", "E 240", "W210, 1997–2002", "Германия", "Седан", "sedan", 1997, "2.4 V6", "Бензин", 170, 225, 9.6, 223, null, null, "Задний", "5-ст. механика", [4795, 1799, 1440, 2833], null, null, 520, null, ["Mercedes-Benz E-Class (W210)"]],
    ["mercedes-w211", "Mercedes-Benz", "E 350", "W211, 2004–2009", "Германия", "Седан", "sedan", 2004, "3.5 V6", "Бензин", 272, 350, 7.0, 250, 9.7, null, "Задний", "7-ст. автомат", [4818, 1822, 1452, 2854], null, null, 540, 80, ["Mercedes-Benz E-Class (W211)"]],
    ["mercedes-w204", "Mercedes-Benz", "C 180", "W204, 2007–2014", "Германия", "Седан", "sedan", 2007, "1.8 турбо", "Бензин", 156, 250, 9.0, 223, null, null, "Задний", "7-ст. автомат", [4581, 1770, 1447, 2760], null, null, 475, null, ["Mercedes-Benz C-Class (W204)"]],
    ["bmw-e30", "BMW", "325i", "E30, 1985–1991", "Германия", "Седан", "sedan", 1985, "2.5 бензин", "Бензин", 170, 222, 8.3, 217, null, null, "Задний", "5-ст. механика", [4325, 1645, 1380, 2570], null, null, 425, null, ["BMW 3 Series (E30)"]],
    ["bmw-e34", "BMW", "525i", "E34, 1990–1995", "Германия", "Седан", "sedan", 1990, "2.5 бензин", "Бензин", 192, 245, 8.6, 230, null, null, "Задний", "5-ст. механика", [4720, 1751, 1412, 2761], null, null, 460, 80, ["BMW 5 Series (E34)"]],
    ["bmw-e36", "BMW", "318i", "E36, 1990–1998", "Германия", "Седан", "sedan", 1990, "1.8 бензин", "Бензин", 115, 168, null, 201, null, null, "Задний", "5-ст. механика", [4433, 1698, 1393, 2700], null, null, 435, 65, ["BMW 3 Series (E36)"]],
    ["bmw-e39", "BMW", "530i", "E39, 2000–2003", "Германия", "Седан", "sedan", 2000, "3.0 бензин", "Бензин", 231, 300, 7.1, 250, null, null, "Задний", "5-ст. механика", [4775, 1800, 1435, 2830], null, null, 460, 70, ["BMW 5 Series (E39)"]],
    ["bmw-e46", "BMW", "320i", "E46, 2000–2005", "Германия", "Седан", "sedan", 2000, "2.2 бензин", "Бензин", 170, 210, 8.2, 226, null, null, "Задний", "5-ст. механика", [4471, 1739, 1415, 2725], null, null, 440, 63, ["BMW 3 Series (E46)"]],
    ["bmw-e60", "BMW", "530i", "E60, 2005–2010", "Германия", "Седан", "sedan", 2005, "3.0 бензин", "Бензин", 258, 300, 6.5, 250, null, null, "Задний", "6-ст. механика", [4841, 1846, 1468, 2888], null, null, 520, 70, ["BMW 5 Series (E60)"]],
    ["bmw-e53", "BMW", "X5 3.0i", "E53, 2000–2006", "Германия", "Кроссовер", "suv", 2000, "3.0 бензин", "Бензин", 231, 300, 8.8, 202, null, null, "Полный", "5-ст. автомат", [4667, 1872, 1715, 2820], null, null, 465, 93, ["BMW X5 (E53)"]],
    ["vw-beetle", "Volkswagen", "Käfer 1200 «Жук»", "1960–1985", "Германия", "Купе", "hatch", 1960, "1.2 бензин", "Бензин", 34, null, null, 115, null, null, "Задний", "4-ст. механика", [4070, 1540, 1500, 2400], null, 760, null, 40, ["Volkswagen Beetle"]],
    ["vw-golf-4", "Volkswagen", "Golf", "Mk4, 1997–2003", "Германия", "Хэтчбек", "hatch", 1997, "1.6 бензин", "Бензин", 102, 148, null, 188, null, null, "Передний", "5-ст. механика", [4149, 1735, 1444, 2511], null, null, 330, 55, ["Volkswagen Golf Mk4"]],
    ["vw-passat-b5", "Volkswagen", "Passat 1.8T", "B5, 1996–2000", "Германия", "Седан", "sedan", 1996, "1.8 турбо", "Бензин", 150, 210, null, 223, null, null, "Передний", "5-ст. механика", [4675, 1740, 1459, 2703], null, null, 475, 62, ["Volkswagen Passat (B5)"]],
    ["opel-astra-g", "Opel", "Astra", "G, 1998–2004", "Германия", "Хэтчбек", "hatch", 1998, "1.6 бензин", "Бензин", 101, 150, null, 188, null, null, "Передний", "5-ст. механика", [4110, 1709, 1425, 2606], null, null, 370, 52, []],
    ["porsche-993", "Porsche", "911 Carrera", "993, 1993–1998", "Германия", "Купе", "sedan", 1993, "3.6 оппозитный", "Бензин", 272, 330, 5.6, 270, null, null, "Задний", "6-ст. механика", [4245, 1735, 1300, 2272], null, 1370, null, null, ["Porsche 993"]],
    ["daewoo-nexia", "Daewoo", "Nexia", "1994–2008", "Южная Корея", "Седан", "sedan", 1994, "1.5 бензин", "Бензин", 75, 123, 12.5, 175, null, null, "Передний", "5-ст. механика", [4482, 1662, 1393, 2520], null, null, 530, 50, ["Daewoo Nexia", "Daewoo LeMans"]],
    ["daewoo-matiz", "Daewoo", "Matiz", "1998–2015", "Южная Корея", "Хэтчбек", "hatch", 1998, "0.8 бензин", "Бензин", 51, 69, 17.0, 144, null, null, "Передний", "5-ст. механика", [3495, 1495, 1485, 2340], null, null, null, null, []],
    ["hyundai-accent-2", "Hyundai", "Accent", "2-е поколение, 1999–2012", "Южная Корея", "Седан", "sedan", 1999, "1.5 бензин", "Бензин", 102, 134, 10.5, 181, null, null, "Передний", "5-ст. механика", [4235, 1670, 1395, 2440], null, null, null, 45, []],
    ["chevrolet-lacetti", "Chevrolet", "Lacetti", "2004–2013", "США", "Седан", "sedan", 2004, "1.6 бензин", "Бензин", 109, 150, 10.7, 187, null, null, "Передний", "5-ст. механика", [4515, 1725, 1445, 2600], null, null, 405, 60, ["Daewoo Lacetti"]],
    ["toyota-camry-40", "Toyota", "Camry", "XV40, 2006–2011", "Япония", "Седан", "sedan", 2006, "2.4 бензин", "Бензин", 167, 224, null, 210, null, null, "Передний", "5-ст. автомат", [4815, 1820, 1480, 2775], null, null, null, 70, ["Toyota Camry (XV40)"]],
    ["toyota-corolla-150", "Toyota", "Corolla", "E150, 2006–2013", "Япония", "Седан", "sedan", 2006, "1.6 бензин", "Бензин", 124, 157, 10.4, 195, null, null, "Передний", "5-ст. механика", [4540, 1760, 1470, 2600], null, null, 450, 55, ["Toyota Corolla (E140)"]],
    ["toyota-lc100", "Toyota", "Land Cruiser 100", "J100, 1998–2007", "Япония", "Внедорожник", "suv", 1998, "4.7 V8", "Бензин", 235, null, null, 175, null, null, "Полный", "5-ст. автомат", [4890, 1940, 1860, 2850], null, null, null, 96, []],
    ["toyota-lc200", "Toyota", "Land Cruiser 200", "J200, 2007–2021", "Япония", "Внедорожник", "suv", 2007, "4.6 V8", "Бензин", 309, 439, 8.6, 195, null, null, "Полный", "6-ст. автомат", [4950, 1970, 1910, 2850], 225, null, null, null, []],
    ["toyota-supra", "Toyota", "Supra Twin Turbo", "A80, 1993–2002", "Япония", "Купе", "sedan", 1993, "3.0 битурбо", "Бензин", 330, 440, 5.1, 250, null, null, "Задний", "6-ст. механика", [4520, 1810, 1275, 2550], null, null, null, 70, []],
    ["nissan-skyline-r34", "Nissan", "Skyline GT-R", "R34, 1999–2002", "Япония", "Купе", "sedan", 1999, "2.6 битурбо", "Бензин", 280, 392, 4.9, 250, null, null, "Полный", "6-ст. механика", [4600, 1785, 1360, 2665], null, 1560, null, 65, ["Nissan Skyline GT-R"]],
    ["mazda-rx-7", "Mazda", "RX-7", "FD, 1991–2002", "Япония", "Купе", "sedan", 1991, "1.3 роторный битурбо", "Бензин", 255, 294, 5.3, 250, null, null, "Задний", "5-ст. механика", [4295, 1760, 1230, 2425], null, 1310, null, 76, ["Mazda RX-7"]],
    ["mitsubishi-lancer-9", "Mitsubishi", "Lancer", "IX, 2003–2009", "Япония", "Седан", "sedan", 2003, "1.6 бензин", "Бензин", 98, 150, 11.8, 183, null, null, "Передний", "5-ст. механика", [4535, 1715, 1445, 2600], 165, null, 430, 50, []],
    ["mitsubishi-pajero-4", "Mitsubishi", "Pajero", "IV, 2006–2021", "Япония", "Внедорожник", "suv", 2006, "3.0 V6", "Бензин", 178, 261, null, 175, null, null, "Полный", "5-ст. автомат", [4900, 1875, 1870, 2780], null, null, null, 88, ["Mitsubishi Pajero"]],
    ["honda-civic-8", "Honda", "Civic", "8-е поколение, 2005–2011", "Япония", "Седан", "sedan", 2005, "1.8 бензин", "Бензин", 140, 174, null, 205, null, null, "Передний", "5-ст. механика", [4540, 1750, 1450, 2700], null, null, null, 50, ["Honda Civic (eighth generation)"]],
    ["ford-focus-2", "Ford", "Focus", "2-е поколение, 2004–2011", "США", "Хэтчбек", "hatch", 2004, "1.6 бензин", "Бензин", 100, null, 11.9, 180, null, null, "Передний", "5-ст. механика", [4342, 1840, 1497, 2640], null, null, 385, 55, ["Ford Focus (second generation, Europe)"]],
    ["ferrari-f40", "Ferrari", "F40", "1987–1992", "Италия", "Купе", "sedan", 1987, "2.9 V8 битурбо", "Бензин", 478, 577, 4.1, 324, null, null, "Задний", "5-ст. механика", [4358, 1970, 1124, 2450], null, null, null, 120, ["Ferrari F40"]],
    ["mclaren-f1", "McLaren", "F1", "1992–1998", "Великобритания", "Купе", "sedan", 1992, "6.1 V12", "Бензин", 627, 650, 3.2, 386, null, null, "Задний", "6-ст. механика", [4287, 1820, 1140, 2718], null, 1138, null, 90, ["McLaren F1"]]
  ].map(car));
})();

(function () {
  const A = window.CARS;
  const num = v => Number(v).toLocaleString("ru-RU");
  const dec = v => String(v).replace(".", ",");
  const unit = (u, d) => v => v == null ? (d || "—") : `${typeof v === "number" ? (Number.isInteger(v) ? num(v) : dec(v)) : v}${u}`;

  const SHAPES = {
    sedan: "M6 36 L10 27 Q14 23 24 22 L40 21 L52 11.5 Q56 9 62 9 L80 9 Q86 9 90 13 L98 21 L108 23 Q114 24 115 29 L116 36 Z",
    hatch: "M6 36 L9 27 Q11 23 19 22 L35 21 L47 11 Q50 8.5 55 8.5 L92 8.5 Q97 8.5 99 12 L107 23 Q111 25 111 29 L111 36 Z",
    suv: "M5 36 L6 25 Q7 21 13 20 L29 19 L39 7 Q41 5 45 5 L93 5 Q98 5 101 9 L109 19 Q115 20 116 25 L117 36 Z"
  };
  const WIN = {
    sedan: "M44 21 L54 12.5 Q57 11 61 11 L71 11 L71 21 Z M74 21 L74 11 L80 11 Q85 11 88 14 L94 21 Z",
    hatch: "M39 21 L49 12.5 Q52 10.5 56 10.5 L70 10.5 L70 21 Z M73 21 L73 10.5 L91 10.5 Q95 10.5 97 13 L101 21 Z",
    suv: "M33 19 L41 8.5 Q43 7 46 7 L66 7 L66 19 Z M69 19 L69 7 L92 7 Q96 7 99 10 L105 19 Z"
  };
  const silhouette = (p, small) => `<svg viewBox="0 0 122 46">
      <defs><linearGradient id="cb-${p.id}${small ? "s" : ""}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4b50"/><stop offset="1" stop-color="#17181b"/></linearGradient></defs>
      <path d="${SHAPES[p.shape]}" fill="url(#cb-${p.id}${small ? "s" : ""})" stroke="rgba(255,255,255,.16)" stroke-width=".6"/>
      <path d="${WIN[p.shape]}" fill="#0b0c0e" opacity=".85"/>
      <circle cx="29" cy="36" r="7.5" fill="#0b0c0e" stroke="#5a5b60" stroke-width="1.6"/><circle cx="29" cy="36" r="2.6" fill="#3a3b3f"/>
      <circle cx="95" cy="36" r="7.5" fill="#0b0c0e" stroke="#5a5b60" stroke-width="1.6"/><circle cx="95" cy="36" r="2.6" fill="#3a3b3f"/>
      <path d="M110 27 h5" stroke="#ff6b4a" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  // Photo from the model's English Wikipedia article (free-licensed image on Wikimedia Commons).
  const WIKI = {
    "lada-granta": ["Lada Granta"],
    "lada-vesta": ["Lada Vesta"],
    "lada-niva-legend": ["Lada Niva Legend", "Lada Niva"],
    "kia-rio": ["Kia Rio"],
    "vw-polo": ["Volkswagen Polo Sedan", "Volkswagen Polo"],
    "skoda-octavia": ["Škoda Octavia (Mk4)", "Škoda Octavia"],
    "toyota-camry": ["Toyota Camry (XV70)", "Toyota Camry"],
    "toyota-rav4": ["Toyota RAV4 (XA50)", "Toyota RAV4"],
    "bmw-330i": ["BMW 3 Series (G20)", "BMW 3 Series"],
    "mercedes-c200": ["Mercedes-Benz C-Class (W206)", "Mercedes-Benz C-Class"],
    "tesla-model-3": ["Tesla Model 3"],
    "geely-monjaro": ["Geely Monjaro", "Geely Xingyue L"]
  };
  window.CarArt = { silhouette };
  const art = (p, small) => `<div class="art car photo ${small ? "sm" : ""}" data-photo="${p.id}">
      <span class="sil" aria-hidden="true">${silhouette(p, small)}</span></div>`;

  if (window.WikiPhotos) WikiPhotos({
    key: "car-photos-v2b",
    titles: Object.fromEntries(A.map(c => [c.id, c.wiki || WIKI[c.id] || [`${c.brand} ${c.model}`]])),
    alt: id => { const c = A.find(x => x.id === id); return `${c.brand} ${c.model}`; }
  });

  window.COMPARE = {
    items: A,
    noun: ["машина", "машины", "машин"],
    icon: "car",
    // Counts the whole catalog (cars/models.js) when it is loaded, else the detailed cars alone.
    caption: key => {
      const D = window.CAR_MODELS, n = window.CAR_COUNT || (D ? D.reduce((a, d) => a + d[1].length, 0) : A.length), makes = D ? D.length : new Set(A.map(p => p.brand)).size;
      return `${Site.fmtNum(n)} ${Site.plural(n, ["модель", "модели", "моделей"])} · ${makes} ${Site.plural(makes, ["марка", "марки", "марок"])} · ${key} — поиск`;
    },
    presets: {
      people: ["lada-granta", "lada-vesta", "kia-rio", "vw-polo"],
      business: ["toyota-camry", "bmw-330i", "mercedes-c200", "tesla-model-3"]
    },
    selects: [
      { id: "brand", all: "Все марки", get: p => p.brand },
      { id: "body", all: "Все кузова", get: p => p.body },
      { id: "decade", all: "Все годы", get: p => `${Math.floor(p.from / 10) * 10}-е` },
      { id: "drive", all: "Любой привод", get: p => p.drive }
    ],
    range: { label: "Разгон до 100 не дольше", step: 1, get: p => p.accel, fmt: v => `${v} с` },
    sorts: [
      { id: "new", label: "Сначала новые", cmp: (a, b) => b.from - a.from },
      { id: "old", label: "Сначала старые", cmp: (a, b) => a.from - b.from },
      { id: "power", label: "Самые мощные", cmp: (a, b) => (b.power ?? 0) - (a.power ?? 0) },
      { id: "fast", label: "Быстрый разгон", cmp: (a, b) => (a.accel ?? 99) - (b.accel ?? 99) },
      { id: "eco", label: "Экономичные", cmp: (a, b) => (a.fuel ?? (a.range ? 0 : 99)) - (b.fuel ?? (b.range ? 0 : 99)) },
      { id: "trunk", label: "Большой багажник", cmp: (a, b) => (b.trunk ?? 0) - (a.trunk ?? 0) }
    ],
    name: p => `${p.brand} ${p.model}`,
    kicker: p => `${p.country} · ${p.gen}`,
    sub: p => `${p.engine}${p.power ? `, ${p.power} л.с.` : ""}`,
    search: p => `${p.brand} ${p.model} ${p.body} ${p.country} ${p.drive} ${p.fuelType}`,
    arg: p => `${p.body.toLowerCase()} · ${p.power ? p.power + " л.с." : p.fuelType.toLowerCase()}${p.accel ? ` · 0–100 за ${dec(p.accel)} с` : ""}`,
    keys: p => [
      ["Мощность", p.power ? `${p.power} л.с.` : "—"],
      ["0–100 км/ч", p.accel ? `${dec(p.accel)} с` : "—"],
      [p.range ? "Запас хода" : "Расход", p.range ? `${p.range} км` : p.fuel != null ? `${dec(p.fuel)} л/100 км` : "—"],
      ["Привод", `${p.drive}, ${p.gearbox.toLowerCase()}`]
    ],
    art,
    specs: [
      { group: "Общее", rows: [
        { label: "Кузов", val: p => p.body },
        { label: "Поколение", val: p => p.gen },
        { label: "Страна марки", val: p => p.country },
        { label: "Двигатель", val: p => p.engine },
        { label: "Топливо", val: p => p.fuelType }
      ]},
      { group: "Динамика", rows: [
        { label: "Мощность", val: p => p.power, fmt: unit(" л.с."), better: "high" },
        { label: "Крутящий момент", val: p => p.torque, fmt: unit(" Н·м"), better: "high" },
        { label: "Разгон 0–100 км/ч", val: p => p.accel, fmt: unit(" с"), better: "low" },
        { label: "Макс. скорость", val: p => p.vmax, fmt: unit(" км/ч"), better: "high" }
      ]},
      { group: "Расход и запас хода", rows: [
        { label: "Расход (смешанный)", val: p => p.fuel, fmt: unit(" л/100 км"), better: "low" },
        { label: "Город / трасса", val: p => p.city, fmt: (v, p) => v == null ? "—" : `${dec(p.city)} / ${dec(p.hwy)} л/100 км` },
        { label: "Выброс CO₂", val: p => p.co2, fmt: unit(" г/км"), better: "low" },
        { label: "Расход электроэнергии", val: p => p.kwh, fmt: unit(" кВт·ч/100 км"), better: "low" },
        { label: "Запас хода (электро)", val: p => p.range, fmt: unit(" км"), better: "high" },
        { label: "Бак", val: p => p.tank, fmt: unit(" л") }
      ]},
      { group: "Трансмиссия", rows: [
        { label: "Привод", val: p => p.drive },
        { label: "Коробка", val: p => p.gearbox }
      ]},
      { group: "Размеры и вес", rows: [
        { label: "Длина", val: p => p.length, fmt: unit(" мм") },
        { label: "Ширина", val: p => p.width, fmt: unit(" мм") },
        { label: "Высота", val: p => p.height, fmt: unit(" мм") },
        { label: "Колёсная база", val: p => p.wheelbase, fmt: unit(" мм"), better: "high" },
        { label: "Клиренс", val: p => p.clearance, fmt: unit(" мм"), better: "high" },
        { label: "Масса", val: p => p.weight, fmt: unit(" кг"), better: "low" },
        { label: "Багажник", val: p => p.trunk, fmt: unit(" л"), better: "high" }
      ]}
    ]
  };
})();
