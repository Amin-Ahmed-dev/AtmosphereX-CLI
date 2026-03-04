const request = require("request")


const getWeatherData = (latitude, longitude, callback) => {
    const weatherApiUrl = `http://api.weatherapi.com/v1/current.json?key=7db81c6008d145638f9195213260203&q=${latitude},${longitude}&aqi=no`

    request({url: weatherApiUrl, json: true}, (error, response) => {
        if (error) {
            callback("ERROR 404 PAGE NOT FOUND!", undefined)
        } else if (response.body.error) {
            callback(response.body.error.message, undefined)
        } else {
            callback(undefined, {
                country: response.body.location.country,
                condition: response.body.current.condition.text,
                temperature: response.body.current.temp_c,
                isDay: response.body.current.is_day,
                wind: response.body.current.wind_kph,
                humidity: response.body.current.humidity,
                pressure: response.body.current.pressure_mb
            })
        }
    })
}

module.exports = getWeatherData