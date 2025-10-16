// Function that returns gardening advice based on the season and type of plant
function getGardeningAdvice(season, plantType) {
    // Initialize an empty string to store advice messages
    let advice = "";

    // Check the season and provide corresponding advice
    if (season === "summer") {
        // Summer advice
        advice += "Water your plants regularly and provide some shade.\n";
    } else if (season === "winter") {
        // Winter advice
        advice += "Protect your plants from frost with covers.\n";
    } else {
        // Default message for unrecognized seasons
        advice += "No advice for this season.\n";
    }

    // Check the type of plant and add specific advice
    if (plantType === "flower") {
        // Advice for flowers
        advice += "Use fertiliser to encourage blooms.";
    } else if (plantType === "vegetable") {
        // Advice for vegetables
        advice += "Keep an eye out for pests!";
    } else {
        // Default message for unknown plant types
        advice += "No advice for this type of plant.";
    }

    // Return the full advice message
    return advice;
}

// Example usage: log advice for summer flowers
console.log(getGardeningAdvice("summer", "flower"));
