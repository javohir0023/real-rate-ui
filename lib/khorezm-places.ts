// Real places data from Khorezm region, Uzbekistan
// Includes fuel stations, cafes, restaurants, and construction shops

export type KhorezmPlaceType = 'fuel_station' | 'cafe_restaurant' | 'construction_shop'

export interface KhorezmPlace {
  id: number
  name: string
  district: string
  address: string
  landmark: string
  status: 'active' | 'inactive'
  type: KhorezmPlaceType
  coordinates: {
    lat: number
    lng: number
  }
}

// Base coordinates for districts in Khorezm region
const districtCoordinates: Record<string, { lat: number; lng: number }> = {
  'Urganch shahar': { lat: 41.5500, lng: 60.6333 },
  'Urganch tumani': { lat: 41.5167, lng: 60.5833 },
  "Bog'ot tumani": { lat: 41.6833, lng: 60.8333 },
  'Gurlan tumani': { lat: 41.5833, lng: 60.3667 },
  "Qo'shko'pir tumani": { lat: 41.5333, lng: 60.3333 },
  'Shovot tumani': { lat: 41.6167, lng: 60.5000 },
  "Tuproqqal'a tumani": { lat: 41.9167, lng: 60.1000 },
  'Xazorasp tumani': { lat: 41.3167, lng: 61.0667 },
  'Xiva shahri': { lat: 41.3833, lng: 60.3667 },
  'Xiva tumani': { lat: 41.4000, lng: 60.4000 },
  'Xonqa tumani': { lat: 41.4667, lng: 60.8000 },
  'Yangiariq tumani': { lat: 41.4167, lng: 60.5500 },
  'Yangibozor tumani': { lat: 41.7500, lng: 60.5333 },
}

// Generate slight coordinate variations for places in the same district
function getPlaceCoordinates(district: string, index: number, typeOffset: number = 0): { lat: number; lng: number } {
  const base = districtCoordinates[district] || { lat: 41.55, lng: 60.63 }
  const row = Math.floor((index + typeOffset) / 5)
  const col = (index + typeOffset) % 5
  return {
    lat: base.lat + (row * 0.008) - 0.02 + (Math.random() * 0.004),
    lng: base.lng + (col * 0.01) - 0.025 + (Math.random() * 0.005),
  }
}

// ========== FUEL STATIONS (94 entries) ==========
const fuelStations: Omit<KhorezmPlace, 'coordinates'>[] = [
  // Urganch shahar
  { id: 31, name: 'SHIJOAT QURILISH SERVIS', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: 'Eski metan (Mini)', status: 'active', type: 'fuel_station' },
  { id: 32, name: 'MMS KOMPANIYA MCHJ', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: 'PPS', status: 'active', type: 'fuel_station' },
  { id: 33, name: 'LIDER SPOT', district: 'Urganch shahar', address: "Ma'shal MFY", landmark: 'Coca-Cola zavodi', status: 'active', type: 'fuel_station' },
  { id: 34, name: 'REAL METAN', district: 'Urganch shahar', address: "Ma'shal MFY", landmark: 'Xiva krug', status: 'active', type: 'fuel_station' },
  { id: 35, name: 'REAL OIL', district: 'Urganch shahar', address: 'Obi-xayot MFY', landmark: 'Raysentr', status: 'active', type: 'fuel_station' },
  { id: 36, name: 'SAIDKAMOL GAZ', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: "Ko'mir metan", status: 'active', type: 'fuel_station' },
  { id: 37, name: 'XORAZM AVTOSOZLASH', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: 'Telesentr', status: 'active', type: 'fuel_station' },
  { id: 38, name: 'GALABA METAN', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: 'Telesentr', status: 'active', type: 'fuel_station' },
  { id: 39, name: 'URGANCH-NUR BARAKA SAVDO', district: 'Urganch shahar', address: 'Yangi-Obod 16-Elat', landmark: 'Goststandart', status: 'active', type: 'fuel_station' },
  { id: 40, name: 'RAMUSH', district: 'Urganch shahar', address: 'Saxovat 17-Elat', landmark: 'Ekspertiza', status: 'active', type: 'fuel_station' },
  { id: 41, name: 'XORAZM IDEAL GAZ', district: 'Urganch shahar', address: 'Yangi Ashxobod 16-Elat', landmark: 'OBL GAI', status: 'active', type: 'fuel_station' },
  { id: 42, name: "XORAZM YOQILG'I SAVDO", district: 'Urganch shahar', address: 'Jaloliddin Manguberdi 37-Elat', landmark: 'ASR', status: 'active', type: 'fuel_station' },
  { id: 43, name: 'MEGA AQUARIUS', district: 'Urganch shahar', address: 'Yangi-Obod 16-Elat', landmark: 'EKO metan', status: 'active', type: 'fuel_station' },
  { id: 44, name: 'XORAZM GAZ METAN', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: 'Telesentr', status: 'active', type: 'fuel_station' },
  { id: 45, name: 'ALFA MOBIL GAZ', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: 'Taxta bozor', status: 'active', type: 'fuel_station' },
  // Urganch tumani
  { id: 46, name: 'XIVA TUMAN INNOVATSION TOMORQA XIZMATI', district: 'Urganch tumani', address: 'TURKMANLAR MFY', landmark: 'Turkmanlik', status: 'active', type: 'fuel_station' },
  { id: 47, name: 'ECOMETAN GROUP', district: 'Urganch tumani', address: "Oyoq-bog' MFY", landmark: "Xiva yo'li", status: 'active', type: 'fuel_station' },
  { id: 48, name: "SHARQ-GO'ZALI", district: 'Urganch tumani', address: 'Yoshlik MFY', landmark: "Eski Shovot yo'li", status: 'active', type: 'fuel_station' },
  { id: 49, name: 'RUSLON BUNYOD', district: 'Urganch tumani', address: 'XILOL MFY', landmark: "G'alaba 7 km", status: 'active', type: 'fuel_station' },
  { id: 50, name: "G'OYBU-TRANS GAZ SERVIS", district: 'Urganch tumani', address: 'TURKMANLAR MFY', landmark: 'Turkmanlik eski metan', status: 'inactive', type: 'fuel_station' },
  { id: 51, name: 'Mini Akkumlyator MCHJ', district: 'Urganch tumani', address: "Oyoq-bog' MFY", landmark: 'Yusuf qora choyxonasi', status: 'active', type: 'fuel_station' },
  { id: 52, name: 'QOROVUL GOLD', district: 'Urganch tumani', address: 'Mevazor MFY', landmark: 'Raysentr', status: 'active', type: 'fuel_station' },
  { id: 53, name: "G'OYBU GAZ OIL", district: 'Urganch tumani', address: "Oyoq-bog' MFY", landmark: 'Broller', status: 'active', type: 'fuel_station' },
  { id: 54, name: 'INOYAT INVEST', district: 'Urganch tumani', address: "Oyoq-bog' MFY", landmark: "Ko'na metan", status: 'active', type: 'fuel_station' },
  { id: 55, name: 'MAKON METAN SAVDO', district: 'Urganch tumani', address: 'KUMRAVOT MFY', landmark: 'MMS', status: 'active', type: 'fuel_station' },
  { id: 56, name: 'KISLOROD GAZ', district: 'Urganch tumani', address: 'KUMRAVOT MFY', landmark: 'Bol idora', status: 'active', type: 'fuel_station' },
  { id: 57, name: 'URGANCH JAYXUN KIMYO', district: 'Urganch tumani', address: 'KUMRAVOT MFY', landmark: 'Tillo domor', status: 'active', type: 'fuel_station' },
  { id: 58, name: 'SUMBULOY', district: 'Urganch tumani', address: 'Shermatlar MFY', landmark: 'Yurak balnitsa', status: 'active', type: 'fuel_station' },
  { id: 59, name: 'DIYORBEK PROPAN GAZ', district: 'Urganch tumani', address: 'Yuqori-ovul MFY', landmark: "Cholish yo'li", status: 'active', type: 'fuel_station' },
  { id: 60, name: 'NOREL-AZIZA PETROLIUM', district: 'Urganch tumani', address: 'Shermatlar MFY', landmark: "Parnik ko'cha", status: 'active', type: 'fuel_station' },
  { id: 61, name: 'METAN MOTORS GROUP', district: 'Urganch tumani', address: 'Shermatlar MFY', landmark: "Parnik ko'cha", status: 'active', type: 'fuel_station' },
  { id: 62, name: 'AVTOSERVIS URGANCH MAKSIMUM', district: 'Urganch tumani', address: 'SHOXIDONLAR MFY', landmark: 'Ummon', status: 'active', type: 'fuel_station' },
  { id: 63, name: 'METAN-GAZ-XORAZM', district: 'Urganch tumani', address: 'KILLAVUT MFY', landmark: "Quyi ko'cha", status: 'active', type: 'fuel_station' },
  { id: 64, name: 'XORAZM LYUKS METAN', district: 'Urganch tumani', address: 'ADOLAT MFY', landmark: 'Dosh bozor', status: 'active', type: 'fuel_station' },
  { id: 65, name: 'AMIRXON OIL', district: 'Urganch tumani', address: "Oyoq-bog' MFY", landmark: "Do'rman", status: 'active', type: 'fuel_station' },
  { id: 66, name: 'JAYXUN KOMFORT STROY SERVIS', district: 'Urganch tumani', address: 'Qipchoq MFY', landmark: 'Chapayev', status: 'active', type: 'fuel_station' },
  // Bog'ot tumani
  { id: 1, name: 'SARBON', district: "Bog'ot tumani", address: 'Oq tepa MFY', landmark: "Tuman tug'ruqxonasi", status: 'active', type: 'fuel_station' },
  { id: 2, name: "OXANGARON GAS TA'MINOT", district: "Bog'ot tumani", address: 'Oq tepa MFY', landmark: "Tumangaz bo'limi", status: 'inactive', type: 'fuel_station' },
  { id: 3, name: "BOG'OT MEGA STAR KEMPING", district: "Bog'ot tumani", address: 'Yangi qadam MFY', landmark: "Xonqa-Bog'ot chegarasi", status: 'active', type: 'fuel_station' },
  { id: 4, name: 'INTIZOR FARANGIZ', district: "Bog'ot tumani", address: 'Nurafshon MFY', landmark: 'Tuman markazida', status: 'active', type: 'fuel_station' },
  { id: 5, name: 'AZIZBEK SUXROBJON MAFTUNA', district: "Bog'ot tumani", address: 'Oltin qum MFY', landmark: 'Tumangaz', status: 'active', type: 'fuel_station' },
  { id: 6, name: 'GAZ KOMPRESSOR', district: "Bog'ot tumani", address: 'Xunarmand MFY', landmark: 'Dmidrov', status: 'active', type: 'fuel_station' },
  // Gurlan tumani
  { id: 7, name: 'TADBIRKOR', district: 'Gurlan tumani', address: "Ma'rifat MFY", landmark: 'Avtosalon', status: 'active', type: 'fuel_station' },
  { id: 8, name: "Xorazm Yangibozor Ta'mirlash Qurilish-2 MCHJ", district: 'Gurlan tumani', address: 'Navbaxor MFY', landmark: 'Post GAI', status: 'active', type: 'fuel_station' },
  { id: 9, name: 'GURLAN OIL BIZNES', district: 'Gurlan tumani', address: 'Vatanparvar MFY', landmark: "Urganch yo'li", status: 'active', type: 'fuel_station' },
  { id: 10, name: "XORAZM YANGIBOZOR TA'MIRLASH QURILISH", district: 'Gurlan tumani', address: 'Toza yorgon MFY', landmark: "Shovot yo'l", status: 'active', type: 'fuel_station' },
  { id: 11, name: 'GURLAN GAZ BIZNES', district: 'Gurlan tumani', address: 'Vatanparvar MFY', landmark: "Shovot yo'l", status: 'active', type: 'fuel_station' },
  // Qo'shko'pir tumani
  { id: 12, name: 'GAS TREDING', district: "Qo'shko'pir tumani", address: 'Dovud MFY', landmark: 'Qaramon post GAI', status: 'active', type: 'fuel_station' },
  { id: 13, name: 'STAR GAZOIL', district: "Qo'shko'pir tumani", address: 'Polvon MFY', landmark: 'Paxta zavod', status: 'active', type: 'fuel_station' },
  { id: 14, name: 'ELITA BIZNES SERVIS', district: "Qo'shko'pir tumani", address: 'Yevgur MFY', landmark: "Qo'shko'pir raygaz", status: 'active', type: 'fuel_station' },
  { id: 15, name: 'QUTUM BEY OTA', district: "Qo'shko'pir tumani", address: 'Kuktam MFY', landmark: "Qumbozor yo'li", status: 'active', type: 'fuel_station' },
  { id: 16, name: "QO'SHKO'PIR QURUVCHI", district: "Qo'shko'pir tumani", address: 'Shaxarcha', landmark: 'Paxta zavod yonida', status: 'active', type: 'fuel_station' },
  { id: 17, name: 'Semurg Oil MCHJ', district: "Qo'shko'pir tumani", address: 'Baratlar MFY', landmark: 'Xadra', status: 'active', type: 'fuel_station' },
  { id: 18, name: 'OMONBOY QURIYOZOV OIL SERVICE', district: "Qo'shko'pir tumani", address: 'Kuhazey MFY', landmark: "4 yo'l", status: 'active', type: 'fuel_station' },
  // Shovot tumani
  { id: 19, name: "YO'LDOSH OTAJON", district: 'Shovot tumani', address: 'Turkiston MFY', landmark: 'Shovot krug', status: 'active', type: 'fuel_station' },
  { id: 20, name: "SHOVOT AVTO GAZ TA'MINOTI", district: 'Shovot tumani', address: 'Guliston MFY', landmark: "Qo'shko'pir yo'li", status: 'active', type: 'fuel_station' },
  { id: 21, name: 'OIL GAZ BIZNES', district: 'Shovot tumani', address: 'Guliston MFY', landmark: 'Shovot krug', status: 'active', type: 'fuel_station' },
  { id: 22, name: 'SHOHRUH - 2001 FERMER', district: 'Shovot tumani', address: 'Archazor MFY', landmark: 'Elektroset', status: 'active', type: 'fuel_station' },
  { id: 23, name: 'JALOLIDDIN', district: 'Shovot tumani', address: 'Kiyat MFY', landmark: 'Tuman markazida', status: 'active', type: 'fuel_station' },
  // Tuproqqal'a tumani
  { id: 24, name: "TURTKUL QURUVCHI TA'MIR IDEAL MCHJ", district: "Tuproqqal'a tumani", address: 'Sarimoy MFY', landmark: '45-post', status: 'active', type: 'fuel_station' },
  { id: 25, name: "PITNAK MINERAL O'GITLAR SAVDO BAZASI", district: "Tuproqqal'a tumani", address: 'Muxabbat MFY', landmark: 'Tuman markazida', status: 'active', type: 'fuel_station' },
  { id: 26, name: 'AMIRBEK METAN GAZ', district: "Tuproqqal'a tumani", address: 'Sarimoy MFY', landmark: 'Betonka', status: 'active', type: 'fuel_station' },
  { id: 27, name: 'HAZORASPAVTOGAZ', district: "Tuproqqal'a tumani", address: 'Obod MFY', landmark: 'Ozada non (Vishka)', status: 'active', type: 'fuel_station' },
  { id: 28, name: 'SHAXRIYOR KECHA KUNDUZ', district: "Tuproqqal'a tumani", address: 'Sarimoy MFY', landmark: 'Sarimoy post', status: 'active', type: 'fuel_station' },
  { id: 29, name: 'METAN GOLDEN GAZ', district: "Tuproqqal'a tumani", address: 'Sarimoy MFY', landmark: 'Sarimoy post', status: 'active', type: 'fuel_station' },
  { id: 30, name: 'BEST AZIA METAN', district: "Tuproqqal'a tumani", address: 'Sarimoy MFY', landmark: 'Sarimoy post', status: 'active', type: 'fuel_station' },
  // Xazorasp tumani
  { id: 67, name: 'URGANCH GAZ YOQILGI MCHJ', district: 'Xazorasp tumani', address: 'AMUDARYo MFY', landmark: 'Post yonida', status: 'active', type: 'fuel_station' },
  { id: 68, name: 'BOBUR MIRZO GAZ MCHJ', district: 'Xazorasp tumani', address: 'SANOAT MFY', landmark: "To'rt yo'lda", status: 'active', type: 'fuel_station' },
  { id: 69, name: 'JALILBEK AVTO GAZ', district: 'Xazorasp tumani', address: 'MUXOMON MFY', landmark: 'Qirtepa masjidi', status: 'active', type: 'fuel_station' },
  { id: 70, name: 'HAZORASP METAN', district: 'Xazorasp tumani', address: 'PIChOKChI MFY', landmark: 'Taxta bozor', status: 'active', type: 'fuel_station' },
  { id: 71, name: 'BOBUR MIRZO AVTOGAZ-2 MCHJ', district: 'Xazorasp tumani', address: 'BOGDOR MFY', landmark: '96 avtobaz', status: 'active', type: 'fuel_station' },
  { id: 72, name: 'PROPAN GAZ SAVDO', district: 'Xazorasp tumani', address: 'OVShaR MFY', landmark: 'Ovshar (Aka sharp)', status: 'active', type: 'fuel_station' },
  // Xiva shahri
  { id: 73, name: 'SPACE KHIVA', district: 'Xiva shahri', address: 'Qiyot MFY', landmark: "O'sqar dukon", status: 'active', type: 'fuel_station' },
  { id: 74, name: 'XIVA-POLVON GAZ MCHJ', district: 'Xiva shahri', address: 'Angarik MFY', landmark: "G'ovukko'l bo'yi", status: 'active', type: 'fuel_station' },
  { id: 75, name: "XIVA ZANGORI NE'MAT", district: 'Xiva shahri', address: 'Guliston MFY', landmark: 'Siliqat zavod', status: 'active', type: 'fuel_station' },
  { id: 76, name: "XIVA ANGARIK TA'MINOT", district: 'Xiva shahri', address: 'Angarik MFY', landmark: 'Aziya mehmonxona', status: 'active', type: 'fuel_station' },
  { id: 77, name: 'NEFTCHI', district: 'Xiva shahri', address: 'Sangar MFY', landmark: 'Farovon mehmonxona', status: 'active', type: 'fuel_station' },
  { id: 78, name: 'MATCHON OTA', district: 'Xiva shahri', address: 'GULSHAN-2 MFY', landmark: 'Amin giper', status: 'active', type: 'fuel_station' },
  // Xiva tumani
  { id: 79, name: 'ABDULLOX IMKON MAKS TRADE', district: 'Xiva tumani', address: 'Pano Maksim MFY', landmark: "Qo'shko'pir yo'li", status: 'active', type: 'fuel_station' },
  { id: 80, name: 'XIVA BODOMZOR FERMER', district: 'Xiva tumani', address: 'Gandimyon MFY', landmark: "Charkat ko'li", status: 'active', type: 'fuel_station' },
  // Xonqa tumani
  { id: 81, name: 'YANGIARIQ AVTO GAZ SERVIS', district: 'Xonqa tumani', address: 'Soburzon MFY', landmark: 'Xonqa chegara', status: 'active', type: 'fuel_station' },
  { id: 82, name: 'BUTLASH-SERVIS', district: 'Xonqa tumani', address: "Gulg'uncha MFY", landmark: 'Sovxoz', status: 'active', type: 'fuel_station' },
  { id: 83, name: 'AZAMAT-98', district: 'Xonqa tumani', address: "Do'stlik MFY", landmark: "Bogot yo'li(propan)", status: 'active', type: 'fuel_station' },
  { id: 84, name: 'SHOXZODBEK SULAYMON', district: 'Xonqa tumani', address: 'Sarapoyon MFY', landmark: "Urganch yo'li(radar)", status: 'active', type: 'fuel_station' },
  { id: 85, name: 'RAJABBOY BEKCHON', district: 'Xonqa tumani', address: "Do'stlik MFY", landmark: 'Xonqa post gai', status: 'active', type: 'fuel_station' },
  { id: 86, name: 'ODILBEK BOBURJON', district: 'Xonqa tumani', address: "Do'stlik MFY", landmark: 'Xonqa post gai', status: 'active', type: 'fuel_station' },
  { id: 87, name: 'FAZILAT LUKS', district: 'Xonqa tumani', address: "Do'stlik MFY", landmark: 'Eski metan(Madir)', status: 'active', type: 'fuel_station' },
  // Yangiariq tumani
  { id: 88, name: 'YANGI XORAZM', district: 'Yangiariq tumani', address: "Shixbog' MFY", landmark: 'Qarmish', status: 'active', type: 'fuel_station' },
  { id: 89, name: 'KOR-UNG INVESTMENT MCHJ', district: 'Yangiariq tumani', address: 'Sherobod MFY', landmark: '1-may', status: 'active', type: 'fuel_station' },
  { id: 90, name: "GISHT TA'MINOTI", district: 'Yangiariq tumani', address: 'Tagan MFY', landmark: 'Asqarov (KS-3)', status: 'active', type: 'fuel_station' },
  { id: 91, name: 'URGANCH GAZ YOQILGI', district: 'Yangiariq tumani', address: 'Karmish MFY', landmark: "O'rjon", status: 'active', type: 'fuel_station' },
  { id: 92, name: 'HAYOT BULOQI', district: 'Yangiariq tumani', address: 'Gulbog MFY', landmark: 'KS-3', status: 'active', type: 'fuel_station' },
  // Yangibozor tumani
  { id: 93, name: "G'OYBU-TRANS GAZ SERVIS-2 MCHJ", district: 'Yangibozor tumani', address: "Mang'itlar MFY", landmark: 'Eski propan', status: 'active', type: 'fuel_station' },
  { id: 94, name: 'FIRUZA GAZ', district: 'Yangibozor tumani', address: 'P.Maxmud MFY', landmark: 'Elektroset', status: 'active', type: 'fuel_station' },
]

// ========== CAFES & RESTAURANTS ==========
const cafesRestaurants: Omit<KhorezmPlace, 'coordinates'>[] = [
  // Urganch shahar - Restaurants & Cafes
  { id: 101, name: 'Xorazm Osh Markazi', district: 'Urganch shahar', address: 'Al-Xorazmiy ko\'chasi', landmark: 'Markaziy bozor yonida', status: 'active', type: 'cafe_restaurant' },
  { id: 102, name: 'Milliy Taomlar', district: 'Urganch shahar', address: "Ma'shal MFY", landmark: 'Telesentr yonida', status: 'active', type: 'cafe_restaurant' },
  { id: 103, name: 'Oasis Restaurant', district: 'Urganch shahar', address: 'Mustaqillik ko\'chasi', landmark: 'Hokimiyat oldida', status: 'active', type: 'cafe_restaurant' },
  { id: 104, name: 'Saroy Choyxonasi', district: 'Urganch shahar', address: 'Yangi-Obod MFY', landmark: 'Saroy mehmonxonasi', status: 'active', type: 'cafe_restaurant' },
  { id: 105, name: 'Xiva Yo\'li Cafe', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: 'Xiva krug', status: 'active', type: 'cafe_restaurant' },
  { id: 106, name: 'Green Garden Restaurant', district: 'Urganch shahar', address: 'Obi-xayot MFY', landmark: 'Park yonida', status: 'active', type: 'cafe_restaurant' },
  { id: 107, name: 'Somon Osh', district: 'Urganch shahar', address: 'Jaloliddin Manguberdi', landmark: 'ASR yonida', status: 'active', type: 'cafe_restaurant' },
  { id: 108, name: 'Bella Pizza', district: 'Urganch shahar', address: 'Al-Xorazmiy ko\'chasi', landmark: 'Savdo markazi', status: 'active', type: 'cafe_restaurant' },
  { id: 109, name: 'Choyxona Baxt', district: 'Urganch shahar', address: 'Saxovat MFY', landmark: 'Bozor yonida', status: 'active', type: 'cafe_restaurant' },
  { id: 110, name: 'Fast Food Urganch', district: 'Urganch shahar', address: 'Mustaqillik ko\'chasi', landmark: 'Universitet oldida', status: 'active', type: 'cafe_restaurant' },
  // Urganch tumani
  { id: 111, name: 'Qishloq Oshi', district: 'Urganch tumani', address: "Oyoq-bog' MFY", landmark: "Xiva yo'li", status: 'active', type: 'cafe_restaurant' },
  { id: 112, name: 'Bog\' Choyxonasi', district: 'Urganch tumani', address: 'KUMRAVOT MFY', landmark: 'Kanal bo\'yida', status: 'active', type: 'cafe_restaurant' },
  { id: 113, name: 'Navro\'z Cafe', district: 'Urganch tumani', address: 'Shermatlar MFY', landmark: 'Tuman markazi', status: 'active', type: 'cafe_restaurant' },
  // Xiva shahri - Tourist area restaurants
  { id: 114, name: 'Ichan Qala Restaurant', district: 'Xiva shahri', address: 'Ichan Qala', landmark: 'Ota Darvoza', status: 'active', type: 'cafe_restaurant' },
  { id: 115, name: 'Khiva Palace', district: 'Xiva shahri', address: 'Pakhlavan Mahmud', landmark: 'Islam Xo\'ja minorasi', status: 'active', type: 'cafe_restaurant' },
  { id: 116, name: 'Terrassa Cafe', district: 'Xiva shahri', address: 'Qiyot MFY', landmark: 'Shimoliy darvoza', status: 'active', type: 'cafe_restaurant' },
  { id: 117, name: 'Old Khiva Tea House', district: 'Xiva shahri', address: 'Angarik MFY', landmark: 'Bozor yonida', status: 'active', type: 'cafe_restaurant' },
  { id: 118, name: 'Silk Road Restaurant', district: 'Xiva shahri', address: 'Guliston MFY', landmark: 'Mehmonxona yonida', status: 'active', type: 'cafe_restaurant' },
  { id: 119, name: 'Caravan Saray', district: 'Xiva shahri', address: 'Sangar MFY', landmark: 'Farovon mehmonxona', status: 'active', type: 'cafe_restaurant' },
  // Gurlan tumani
  { id: 120, name: 'Gurlan Osh Markazi', district: 'Gurlan tumani', address: "Ma'rifat MFY", landmark: 'Tuman markazi', status: 'active', type: 'cafe_restaurant' },
  { id: 121, name: 'Shirin Choyxona', district: 'Gurlan tumani', address: 'Vatanparvar MFY', landmark: 'Bozor yonida', status: 'active', type: 'cafe_restaurant' },
  // Qo'shko'pir tumani
  { id: 122, name: 'Qo\'shko\'pir Taomlar', district: "Qo'shko'pir tumani", address: 'Dovud MFY', landmark: 'Tuman markazi', status: 'active', type: 'cafe_restaurant' },
  { id: 123, name: 'Polvon Osh', district: "Qo'shko'pir tumani", address: 'Polvon MFY', landmark: 'Bozor yonida', status: 'active', type: 'cafe_restaurant' },
  // Shovot tumani
  { id: 124, name: 'Shovot Milliy Taomlar', district: 'Shovot tumani', address: 'Turkiston MFY', landmark: 'Shovot krug', status: 'active', type: 'cafe_restaurant' },
  { id: 125, name: 'Guliston Choyxonasi', district: 'Shovot tumani', address: 'Guliston MFY', landmark: 'Tuman hokimiyati', status: 'active', type: 'cafe_restaurant' },
  // Xazorasp tumani
  { id: 126, name: 'Xazorasp Osh', district: 'Xazorasp tumani', address: 'SANOAT MFY', landmark: 'Tuman markazi', status: 'active', type: 'cafe_restaurant' },
  { id: 127, name: 'Amudaryo Bo\'yi', district: 'Xazorasp tumani', address: 'AMUDARYo MFY', landmark: 'Daryo bo\'yida', status: 'active', type: 'cafe_restaurant' },
  // Bog'ot tumani
  { id: 128, name: 'Bog\'ot Choyxonasi', district: "Bog'ot tumani", address: 'Nurafshon MFY', landmark: 'Tuman markazi', status: 'active', type: 'cafe_restaurant' },
  // Xonqa tumani
  { id: 129, name: 'Xonqa Milliy', district: 'Xonqa tumani', address: "Do'stlik MFY", landmark: 'Tuman markazi', status: 'active', type: 'cafe_restaurant' },
  // Yangiariq tumani
  { id: 130, name: 'Yangiariq Osh Markazi', district: 'Yangiariq tumani', address: 'Sherobod MFY', landmark: 'Bozor yonida', status: 'active', type: 'cafe_restaurant' },
]

// ========== CONSTRUCTION SHOPS ==========
const constructionShops: Omit<KhorezmPlace, 'coordinates'>[] = [
  // Urganch shahar - Main construction market area
  { id: 201, name: 'Xorazm Qurilish Mollari', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: 'Qurilish bozori', status: 'active', type: 'construction_shop' },
  { id: 202, name: 'Urganch Stroy Market', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: 'Taxta bozor', status: 'active', type: 'construction_shop' },
  { id: 203, name: 'Alyuminiy va Plastik', district: 'Urganch shahar', address: 'Yangi-Obod MFY', landmark: 'Goststandart', status: 'active', type: 'construction_shop' },
  { id: 204, name: 'Keramika Markazi', district: 'Urganch shahar', address: "Ma'shal MFY", landmark: 'Telesentr', status: 'active', type: 'construction_shop' },
  { id: 205, name: 'Elektr Jihozlar Do\'koni', district: 'Urganch shahar', address: 'Obi-xayot MFY', landmark: 'Raysentr yonida', status: 'active', type: 'construction_shop' },
  { id: 206, name: 'Santexnika Olami', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: 'Qurilish bozori', status: 'active', type: 'construction_shop' },
  { id: 207, name: 'Tsement va Qum Bazasi', district: 'Urganch shahar', address: 'Yangi Ashxobod MFY', landmark: 'OBL GAI yonida', status: 'active', type: 'construction_shop' },
  { id: 208, name: 'Kraskapol Center', district: 'Urganch shahar', address: 'Jaloliddin Manguberdi', landmark: 'ASR', status: 'active', type: 'construction_shop' },
  { id: 209, name: 'Yog\'och Mollari', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: 'Taxta bozor', status: 'active', type: 'construction_shop' },
  { id: 210, name: 'Profil va Gipsokarton', district: 'Urganch shahar', address: 'Saxovat MFY', landmark: 'Ekspertiza', status: 'active', type: 'construction_shop' },
  { id: 211, name: 'Metall Konstruktsiya', district: 'Urganch shahar', address: "Sanoatchilar ko'chasi", landmark: 'Sanoat zonasi', status: 'active', type: 'construction_shop' },
  { id: 212, name: 'Isitish Tizimlari', district: 'Urganch shahar', address: "Ma'shal MFY", landmark: 'Coca-Cola zavodi yonida', status: 'active', type: 'construction_shop' },
  // Urganch tumani
  { id: 213, name: 'Kumravot Qurilish', district: 'Urganch tumani', address: 'KUMRAVOT MFY', landmark: 'Tuman markazi', status: 'active', type: 'construction_shop' },
  { id: 214, name: 'Shermat Stroy', district: 'Urganch tumani', address: 'Shermatlar MFY', landmark: 'Bozor yonida', status: 'active', type: 'construction_shop' },
  { id: 215, name: 'Oyoq-bog\' Materiallar', district: 'Urganch tumani', address: "Oyoq-bog' MFY", landmark: "Xiva yo'li", status: 'active', type: 'construction_shop' },
  // Xiva shahri
  { id: 216, name: 'Xiva Qurilish Bozori', district: 'Xiva shahri', address: 'Angarik MFY', landmark: 'Bozor yonida', status: 'active', type: 'construction_shop' },
  { id: 217, name: 'Qiyot Stroy Market', district: 'Xiva shahri', address: 'Qiyot MFY', landmark: 'Shimoliy yo\'l', status: 'active', type: 'construction_shop' },
  { id: 218, name: 'Guliston Materiallar', district: 'Xiva shahri', address: 'Guliston MFY', landmark: 'Siliqat zavod yonida', status: 'active', type: 'construction_shop' },
  // Gurlan tumani
  { id: 219, name: 'Gurlan Stroy Bozor', district: 'Gurlan tumani', address: "Ma'rifat MFY", landmark: 'Tuman markazi', status: 'active', type: 'construction_shop' },
  { id: 220, name: 'Navbaxor Qurilish', district: 'Gurlan tumani', address: 'Navbaxor MFY', landmark: 'Post GAI yonida', status: 'active', type: 'construction_shop' },
  // Qo'shko'pir tumani
  { id: 221, name: 'Qo\'shko\'pir Qurilish Mollari', district: "Qo'shko'pir tumani", address: 'Dovud MFY', landmark: 'Qaramon', status: 'active', type: 'construction_shop' },
  { id: 222, name: 'Polvon Stroy', district: "Qo'shko'pir tumani", address: 'Polvon MFY', landmark: 'Paxta zavod yonida', status: 'active', type: 'construction_shop' },
  // Shovot tumani
  { id: 223, name: 'Shovot Qurilish Markazi', district: 'Shovot tumani', address: 'Turkiston MFY', landmark: 'Shovot krug', status: 'active', type: 'construction_shop' },
  { id: 224, name: 'Guliston Stroy', district: 'Shovot tumani', address: 'Guliston MFY', landmark: 'Tuman markazi', status: 'active', type: 'construction_shop' },
  // Xazorasp tumani
  { id: 225, name: 'Xazorasp Qurilish Bozori', district: 'Xazorasp tumani', address: 'SANOAT MFY', landmark: "To'rt yo'l", status: 'active', type: 'construction_shop' },
  { id: 226, name: 'Bogdor Materiallar', district: 'Xazorasp tumani', address: 'BOGDOR MFY', landmark: '96 avtobaz yonida', status: 'active', type: 'construction_shop' },
  // Bog'ot tumani
  { id: 227, name: 'Bog\'ot Stroy Market', district: "Bog'ot tumani", address: 'Nurafshon MFY', landmark: 'Tuman markazi', status: 'active', type: 'construction_shop' },
  { id: 228, name: 'Oq Tepa Qurilish', district: "Bog'ot tumani", address: 'Oq tepa MFY', landmark: 'Tumangaz yonida', status: 'active', type: 'construction_shop' },
  // Xonqa tumani
  { id: 229, name: 'Xonqa Qurilish Mollari', district: 'Xonqa tumani', address: "Do'stlik MFY", landmark: 'Tuman markazi', status: 'active', type: 'construction_shop' },
  { id: 230, name: 'Sarapoyon Stroy', district: 'Xonqa tumani', address: 'Sarapoyon MFY', landmark: "Urganch yo'li", status: 'active', type: 'construction_shop' },
  // Yangiariq tumani
  { id: 231, name: 'Yangiariq Qurilish Bozori', district: 'Yangiariq tumani', address: 'Sherobod MFY', landmark: '1-may', status: 'active', type: 'construction_shop' },
  { id: 232, name: 'Karmish Materiallar', district: 'Yangiariq tumani', address: 'Karmish MFY', landmark: "O'rjon", status: 'active', type: 'construction_shop' },
  // Tuproqqal'a tumani
  { id: 233, name: 'Tuproqqal\'a Stroy', district: "Tuproqqal'a tumani", address: 'Sarimoy MFY', landmark: 'Betonka', status: 'active', type: 'construction_shop' },
  { id: 234, name: 'Muxabbat Qurilish', district: "Tuproqqal'a tumani", address: 'Muxabbat MFY', landmark: 'Tuman markazi', status: 'active', type: 'construction_shop' },
  // Yangibozor tumani
  { id: 235, name: 'Yangibozor Stroy Market', district: 'Yangibozor tumani', address: "Mang'itlar MFY", landmark: 'Bozor yonida', status: 'active', type: 'construction_shop' },
  // Xiva tumani
  { id: 236, name: 'Xiva Tumani Qurilish', district: 'Xiva tumani', address: 'Pano Maksim MFY', landmark: "Qo'shko'pir yo'li", status: 'active', type: 'construction_shop' },
]

// Combine all places
const allRawPlaces = [...fuelStations, ...cafesRestaurants, ...constructionShops]

// Convert raw data to KhorezmPlace format with coordinates
export const khorezmPlaces: KhorezmPlace[] = allRawPlaces.map((place) => {
  const placesInDistrict = allRawPlaces.filter(p => p.district === place.district && p.type === place.type)
  const indexInDistrict = placesInDistrict.indexOf(place)
  const typeOffset = place.type === 'cafe_restaurant' ? 100 : place.type === 'construction_shop' ? 200 : 0
  
  return {
    ...place,
    coordinates: getPlaceCoordinates(place.district, indexInDistrict, typeOffset),
  }
})

// Legacy export for backward compatibility
export const khorezmStations = khorezmPlaces.filter(p => p.type === 'fuel_station')
export type KhorezmStation = KhorezmPlace

// Get unique districts
export const districts = [...new Set(allRawPlaces.map(s => s.district))]

// Get places by type
export function getPlacesByType(type: KhorezmPlaceType): KhorezmPlace[] {
  return khorezmPlaces.filter(p => p.type === type)
}

// Get places by district
export function getPlacesByDistrict(district: string): KhorezmPlace[] {
  return khorezmPlaces.filter(p => p.district === district)
}

// Get active places only
export function getActivePlaces(): KhorezmPlace[] {
  return khorezmPlaces.filter(p => p.status === 'active')
}

// Search places by name or landmark
export function searchPlaces(query: string): KhorezmPlace[] {
  const lowerQuery = query.toLowerCase()
  return khorezmPlaces.filter(
    p => p.name.toLowerCase().includes(lowerQuery) ||
         p.landmark.toLowerCase().includes(lowerQuery) ||
         p.address.toLowerCase().includes(lowerQuery)
  )
}

// Summary stats
export const placeStats = {
  total: khorezmPlaces.length,
  fuelStations: fuelStations.length,
  cafesRestaurants: cafesRestaurants.length,
  constructionShops: constructionShops.length,
  districts: districts.length,
}
