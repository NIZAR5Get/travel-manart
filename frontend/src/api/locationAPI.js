// src/api/locationAPI.js
import axios from 'axios'
import { Country, City } from 'country-state-city'

// API REST Countries pour les pays (gratuit, sans clé API)
const REST_COUNTRIES_API = 'https://restcountries.com/v3.1'

// Récupérer tous les pays du monde
export const getAllCountries = async () => {
  try {
    const response = await axios.get(`${REST_COUNTRIES_API}/all?fields=name,cca2,flags,capital,region,translations`)
    
    return response.data.map(country => ({
      value: country.cca2,  // Code pays (TN, FR, SA...)
      labelEn: country.name.common,
      labelAr: country.translations?.ara?.common || country.name.common,
      flag: country.flags?.png,
      capital: country.capital?.[0] || '',
      region: country.region
    })).sort((a, b) => a.labelEn.localeCompare(b.labelEn))
    
  } catch (error) {
    console.error('Erreur chargement pays:', error)
    // Retourner une liste de pays par défaut en cas d'erreur API
    return getDefaultCountries()
  }
}

// Liste de pays par défaut (en cas d'échec de l'API)
const getDefaultCountries = () => {
  return [
    { value: 'TN', labelEn: 'Tunisia', labelAr: 'تونس' },
    { value: 'FR', labelEn: 'France', labelAr: 'فرنسا' },
    { value: 'IT', labelEn: 'Italy', labelAr: 'إيطاليا' },
    { value: 'ES', labelEn: 'Spain', labelAr: 'إسبانيا' },
    { value: 'TR', labelEn: 'Turkey', labelAr: 'تركيا' },
    { value: 'MA', labelEn: 'Morocco', labelAr: 'المغرب' },
    { value: 'EG', labelEn: 'Egypt', labelAr: 'مصر' },
    { value: 'DZ', labelEn: 'Algeria', labelAr: 'الجزائر' },
    { value: 'SA', labelEn: 'Saudi Arabia', labelAr: 'السعودية' },
    { value: 'AE', labelEn: 'UAE', labelAr: 'الإمارات' },
    { value: 'QA', labelEn: 'Qatar', labelAr: 'قطر' },
    { value: 'KW', labelEn: 'Kuwait', labelAr: 'الكويت' },
    { value: 'DE', labelEn: 'Germany', labelAr: 'ألمانيا' },
    { value: 'GB', labelEn: 'United Kingdom', labelAr: 'بريطانيا' },
    { value: 'US', labelEn: 'United States', labelAr: 'أمريكا' },
    { value: 'CA', labelEn: 'Canada', labelAr: 'كندا' },
  ]
}

// Récupérer les villes par pays (utilise country-state-city)
export const getCitiesByCountryCode = (countryCode) => {
  try {
    const cities = City.getCitiesOfCountry(countryCode)
    if (cities && cities.length > 0) {
      return cities.map(city => ({
        value: city.name,
        labelEn: city.name,
        labelAr: city.name,
        state: city.stateCode
      }))
    }
    // Villes par défaut pour certains pays
    return getDefaultCities(countryCode)
  } catch (error) {
    console.error('Erreur chargement villes:', error)
    return getDefaultCities(countryCode)
  }
}

// Villes par défaut (en cas d'erreur)
const getDefaultCities = (countryCode) => {
  const defaultCities = {
    'TN': ['Tunis', 'Sfax', 'Sousse', 'Hammamet', 'Monastir', 'Nabeul', 'Bizerte', 'Gabes', 'Kairouan', 'Djerba'],
    'FR': ['Paris', 'Nice', 'Lyon', 'Marseille', 'Bordeaux', 'Toulouse'],
    'IT': ['Rome', 'Venice', 'Florence', 'Milan', 'Naples'],
    'ES': ['Madrid', 'Barcelona', 'Seville', 'Valencia'],
    'TR': ['Istanbul', 'Antalya', 'Ankara', 'Izmir', 'Bodrum'],
    'MA': ['Casablanca', 'Marrakech', 'Fes', 'Tangier'],
    'EG': ['Cairo', 'Alexandria', 'Luxor', 'Sharm El Sheikh'],
    'DZ': ['Algiers', 'Oran', 'Constantine', 'Annaba'],
    'SA': ['Riyadh', 'Jeddah', 'Mecca', 'Medina'],
    'AE': ['Dubai', 'Abu Dhabi', 'Sharjah'],
    'DE': ['Berlin', 'Munich', 'Frankfurt', 'Hamburg'],
    'GB': ['London', 'Manchester', 'Liverpool', 'Edinburgh'],
    'US': ['New York', 'Los Angeles', 'Chicago', 'Miami'],
    'CA': ['Toronto', 'Montreal', 'Vancouver'],
  }
  
  const cities = defaultCities[countryCode] || ['City 1', 'City 2', 'City 3']
  return cities.map(city => ({
    value: city,
    labelEn: city,
    labelAr: city,
  }))
}