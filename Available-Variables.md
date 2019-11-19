## Topics

* [Candles](#candles-1)
* [Bollinger Bands](#bollinger-bands-1)
* [Percentage Bandwidth](#percentage-bandwidth)
* [Bollinger Channels](#bollinger-channels-1)
* [Bollinger SubChannels](#bollinger-subchannels)
* [Internal](#internal)

## Candles

**candle.min:** The minimum price of the last closed candle (low).

**candle.max:** The maximum price of the last closed candle (high).

**candle.open:** The price at which the last closed candle opened.

**candle.close:** The price at which the last closed candle closed.

**candle.direction:** 
* ```"Down"```: candle.close < candle.open (bearish candle)
* ```"Up"```: candle.close > candle.open (bullish candle)
* ```"Side"```: candle.close = candle.open (neutral candle)

**candle.previous:** This refers to the previous candle. You may use _candle.previous_ to fetch any of the variables of the previous candle (i.e.: _candle.previous.close_). You may also use as many _.previous_ modifiers as required to fetch values of more than one period behind the current one (i.e.: _candle.previous.previous.max_ returns the maximum value of two candles before the current one).

> **NOTE:** Previous Property: The _.previous_ property is a property common to all indicators. You may use the property on each of the indicators in a similar way.

## Bollinger Bands

**bollingerBand.movingAverage:** The value of the current moving average (20 periods).

**bollingerBand.standardDeviation:** The value of current the [standard deviation](https://en.wikipedia.org/wiki/Standard_deviation).

**bollingerBand.deviation:** bollingerBand.standardDeviation * 2

**bollingerBand.direction:**  
* ```"Down"```: bollingerBand.previous.movingAverage > bollingerBand.movingAverage 
* ```"Up"```: bollingerBand.previous.movingAverage < bollingerBand.movingAverage
* ```"Side"```: bollingerBand.previous.movingAverage = bollingerBand.movingAverage)

**bollingerBand.previous:** Use _.previous_ like with candles (see _candle.previous_ above).

> **NOTE:** Learn more about the [Bollinger Bands](https://en.wikipedia.org/wiki/Bollinger_bands)

## Percentage Bandwidth

**percentageBandwidth.value:** A numeric value between 0 and 100; the current value of the percentage bandwidth.

**percentageBandwidth.movingAverage:** A numeric value between 0 and 100; the current value of the percentage bandwidth moving average.

**percentageBandwidth.bandwidth:** A numeric value between 0 and 100; the current bandwidth.

**percentageBandwidth.direction:** 
* ```"Down"```: percentageBandwidth.previous.movingAverage > percentageBandwidth.movingAverage
* ```"Up"```: percentageBandwidth.previous.movingAverage < percentageBandwidth.movingAverage
* ```"Side"```: percentageBandwidth.previous.movingAverage = percentageBandwidth.movingAverage)

**percentageBandwidth.previous:** Use the _.previous_ property like with candles (see _candle.previous_ above).

## Bollinger Channels

**bollingerChannel.direction:** Possible values are ```"Down"```, ```"Up"```, and ```"Side"```.

**bollingerChannel.period:** The number of periods the channel spans at the moment the variable is being read. For instance, if a channel spans 10 candles and the variable is checked on the fourth candle, then _bollingerChannel.period_ = 4. Put in other words, it is the current span of the channel.

## Bollinger SubChannels

**bollingerSubChannel.direction:** Possible values are ```"Down"```, ```"Up"```, and ```"Side"```.

**bollingerSubChannel.period:** The number of periods the subchannel spans at the moment the variable is being read. For instance, if a subchannel spans 10 candles and the variable is checked on the fourth candle, then _bollingerChannel.period_ = 4. Put in other words, it is the current span of the subchannel.

**bollingerSubChannel.slope:** Indicates how steep the slope of the subchannel is. Possible values are ```"Side"```, ```"Gentle"```, ```"Medium"```, ```"Steep"```, ```"Extreme"``` (in order from lowest to highest).

## Internal

**strategyStage:** Possible values are ```"No Stage"```, ```"Trigger Stage"```, ```"Open Stage"```, ```"Manage Stage"```, and ```"Close Stage"```.

**stopLoss:** The value of your Stop in the active phase.

**stopLossPhase:** The number of the active Stop phase (0, 1, 2, ...).

**takeProfit:** The value of the Take Profit in the active phase.

**takeProfitPhase:** The number of the active Stop phase (0, 1, 2, ...).

**positionRate:** The price at which the position was taken.

**positionSize:** The size of the position.

**balanceAssetA:** Your BTC balance.

**balanceAssetB:** Your USDT balance.

**lastTradeProfitLoss:** The P&L value for the latest completed trade (roundtrip).

**lastTradeROI:** The ROI of your latest trade.

**profit:** The total P&L during the current execution period.

**roundtrips:** The total number of trades in the current execution.

**fails:** The number of trades resulting in losses in the current execution.

**hits:** The number of trades resulting in profits in the current execution.

**periods:** The number of candles evaluated in the current execution.

**positionPeriods:** The number of candles in the current open position.

**positionDays:** The number of days in the current open position.

**distanceToLast.triggerOn:** The number of periods between the last Trigger On and the current candle.

**distanceToLast.triggerOff:** The number of periods between the last Trigger Off and the current candle.

**distanceToLast.takePosition:** The number of periods between the last Take Position and the current candle.

**distanceToLast.closePosition:** The number of periods between the last Close Position and the current candle.