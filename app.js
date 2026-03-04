const fs = require("fs")
const validator = require("validator")
const getWeatherData = require("./weather_modules/weather.js")
const geocoding = require("./weather_modules/geocoding.js")


const address = process.argv[2]
const validAddress = validator.isAlpha(address)

if (!validAddress) {
    console.log("Please enter a valid country name using letters only!")
    return
} 

geocoding(address, (error, geoData) => {
    if (error) {
        console.log(`Error: ${error}`)
        return
    }

    getWeatherData(geoData.latitude, geoData.longitude, (error, weatherData) => {
        if (error) {
            console.log(`Error: ${error}`)
            return
        }

        const dayStatus = weatherData.isDay ? "Day ☀️" : "Night 🌙"

        const weatherDetails = `
Weather Details for ${weatherData.country}:
=> Country: ${weatherData.country}
=> Latitude: ${geoData.latitude}
=> Longitude: ${geoData.longitude}
=> Temperature: ${weatherData.temperature}°C
=> Condition: ${weatherData.condition}
=> Time: ${dayStatus}
=> Wind: ${weatherData.wind} km/h
=> Humidity: ${weatherData.humidity}%
=> Pressure: ${weatherData.pressure} mb
        `
        
        fs.writeFileSync("weatherData.txt", weatherDetails)
    })
    
})