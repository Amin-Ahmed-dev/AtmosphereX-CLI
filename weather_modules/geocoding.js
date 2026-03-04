const request = require("request")


const geocoding = (address, callback) => {
    const geocodingUrl = `https://api.geoapify.com/v1/geocode/search?text=${address}&apiKey=43c69a750f1d46a78161e98a23108cc4`

    request({url: geocodingUrl, json: true}, (error, response) => {
        if (error) {
            callback("ERROR 404 PAGE NOT FOUND!", undefined)
        } else if (response.body.error) {
            callback(`${response.body.error} - ${response.body.message}`, undefined)
        } else if (response.body.features.length === 0) {
            callback("Country name is not existed!", undefined)
        } else {
            callback(undefined, {
                latitude: response.body.features[0].properties.lat,
                longitude: response.body.features[0].properties.lon
            })
        }
    })
}

module.exports = geocoding