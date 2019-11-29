/* Initialization Code*/

/* 
We keep two separate arrays to store last 14 price increments or losses.
*/

variable.last14U = []
variable.last14D = []


/* Loop Code */

/* 
Calculation method credit: https://www.macroption.com/rsi-calculation/

RSI Calculation Formula

    RSI = 100 – 100 / ( 1 + RS )
    RS = Relative Strength = AvgU / AvgD
    AvgU = average of all up moves in the last N price bars
    AvgD = average of all down moves in the last N price bars
    N = the period of RSI
    There are 3 different commonly used methods for the exact calculation of AvgU and AvgD (see details below)

RSI Calculation Step by Step

    Calculate up moves and down moves (get U and D)
    Average the up moves and down moves (get AvgU and AvgD)
    Calculate Relative Strength (get RS)
    Calculate the Relative Strength Index (get RSI)
*/

/* Calculating Up Moves and Down Moves */

//let candle = record.current // Our main dependencies are candles 
//let candlePrevious = record.previous

if (record.current.close > record.previous.close) {
    variable.last14U.push(record.current.close - record.previous.close) // Add win to last 14 array.
} else {
    variable.last14U.push(0) // Add 0 to keep proper count of records in the last 14 array.
}

if (record.current.close < record.previous.close) {
    variable.last14D.push(record.previous.close - record.current.close) // Add win to last 14 array.
} else {
    variable.last14D.push(0) // Add 0 to keep proper count of records in the last 14 array.
}

if (variable.last14U.length > 14) {
    variable.last14U.splice(0, 1) // Remove the first element of the array to keep it at a maximun of 14 elements.
}

if (variable.last14D.length > 14) {
    variable.last14D.splice(0, 1) // Remove the first element of the array to keep it at a maximun of 14 elements.
}

/* Calculating Averages of Up Moves and Down Moves */

variable.avgU = calculateAVGU(14)

function calculateAVGU(periods) {  // Having a function avoids us to repeat code.
    /* We check we have enough values to make the calculation */
    if (variable.last14U.length < periods) { return 0 } // If we dont, we define the value is zero.

    let sumU = 0 // Initialize sum variable. 
    for (let j = variable.last14U.length - periods; j < variable.last14U.length; j++) { // Iterate through the last periods
        sumU = sumU + variable.last14U[j]
    }
    let averageU = sumU / periods
    return averageU
}

variable.avgD = calculateAVGD(14)

function calculateAVGD(periods) {  // Having a function avoids us to repeat code.
    /* We check we have enough values to make the calculation */
    if (variable.last14D.length < periods) { return 0 } // If we dont, we define the value is zero.

    let sumD = 0 // Initialize sum variable. 
    for (let i = variable.last14D.length - periods; i < variable.last14D.length; i++) { // Iterate through the last periods
        sumD = sumD + variable.last14D[i]
    }
    let averageD = sumU / periods
    return averageD
}

/* Calculating Relative Strength */

if (variable.avgD > 0) {
    relativeStrength = variable.avgU / variable.avgD
} else {
    relativeStrength = 0
}

/* Calculating RSI */

variable.value = 100 – 100 / ( 1 + relativeStrength)






















/* EMA3 and EMA10 Calculation */

variable.ema3 = calculateEMA(3, variable.sma3, variable.previousEMA3)
variable.previousEMA3 = variable.ema3 
 
variable.ema10 = calculateEMA(10, variable.sma10, variable.previousEMA10)
variable.previousEMA10 = variable.ema10 

function calculateEMA(periods, currentSMA, previousEMA) {
    let k = 2 / (periods + 1)
    return currentSMA * k + previousEMA * (1-k)
}


/* MACD Line Calculation */

variable.line = variable.ema3 - variable.ema10 

/* Signal Line Calculation (EMA9 of MACD Line) */

variable.signal = calculateSignalEMA(9, variable.line, variable.previousSignal)
variable.previousSignal = variable.signal 
 
function calculateSignalEMA(periods, currentSignal, previousEMA) {
    let k = 2 / (periods + 1)
    return currentSignal * k + variable.previousSignal * (1-k)
}

/* Histogram Calculation */

variable.histogram = variable.line - variable.signal


















/* Logic */

//1. Calculate a 12 day EMA of closing prices
//2. Calculate a 26 day EMA of closing prices
//3. Subtract the longer EMA in (2) from the shorter EMA in (1)
//4. Calculate a 9 day EMA of the MACD line gotten in (3)



/* Initialization Code*/

variable.previousEMA30 = 0
variable.previousEMA60 = 0
variable.previousEMA90 = 0
variable.previousEMA112 = 0
variable.previousEMA150 = 0
variable.previousEMA300 = 0
variable.previousEMA600 = 0
variable.previousEMA900 = 0
variable.previousEMA1120 = 0
variable.previousEMA1500 = 0


/* Loop Code */

variable.ema30 = calculateEMA(30, record.current.sma30, variable.previousEMA30)
variable.previousEMA30 = variable.ema30

variable.ema60 = calculateEMA(60, record.current.sma60, variable.previousEMA60)
variable.previousEMA60 = variable.ema60

variable.ema90 = calculateEMA(90, record.current.sma90, variable.previousEMA90)
variable.previousEMA90 = variable.ema90

variable.ema120 = calculateEMA(120, record.current.sma120, variable.previousEMA120)
variable.previousEMA120 = variable.ema120

variable.ema150 = calculateEMA(150, record.current.sma150, variable.previousEMA150)
variable.previousEMA150 = variable.ema150

variable.ema300 = calculateEMA(300, record.current.sma300, variable.previousEMA300)
variable.previousEMA300 = variable.ema300

variable.ema600 = calculateEMA(600, record.current.sma600, variable.previousEMA600)
variable.previousEMA600 = variable.ema600

variable.ema900 = calculateEMA(900, record.current.sma900, variable.previousEMA900)
variable.previousEMA900 = variable.ema900

variable.ema1200 = calculateEMA(1200, record.current.sma1200, variable.previousEMA1200)
variable.previousEMA1200 = variable.ema1200

variable.ema1500 = calculateEMA(1500, record.current.sma1500, variable.previousEMA1500)
variable.previousEMA1500 = variable.ema1500

function calculateEMA(periods, currentSMA, previousEMA) {
    let k = 2 / (periods + 1)
    return currentSMA * k + previousEMA * (1-k)
}
















/* Initialization Code*/

variable.previousEMA = 0
variable.previousEMA = 0
variable.previousEMA = 0
variable.previousEMA = 0
variable.previousEMA = 0
variable.previousEMA = 0
variable.previousEMA = 0
variable.previousEMA = 0
variable.previousEMA = 0
variable.previousEMA = 0
variable.previousEMA = 0
variable.previousEMA = 0


/* Loop Code */

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX

variable.emaXX = calculateEMA(XX, record.current.smaXX, variable.previousEMAXX)
variable.previousEMAXX = variable.emaXX



function calculateEMA(periods, currentSMA, previousEMA) {
    let k = 2 / (periods + 1)
    return currentSMA * k + previousEMA * (1-k)
}