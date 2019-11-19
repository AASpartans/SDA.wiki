We established that bots produce products for others to consume. _Others_ include other algorithms, meaning that bots usually depend on the data sets produced by other bots. We call these _data dependencies_.

Bots consume their own status report and they might as well consume status reports from other algorithms. We call these _status dependencies_.

The declaration of such dependencies is what allows bots to add value over the product of other bots, generating new, more elaborate products by further processing data sets that other bots have created.

As you may figure, the possibilities are endless when you have the power to combine information from different sources, produce an analysis on top of that information, and store the new information separately to be consumed by other bots, including the trading engine through strategies.

Let's go through the dependencies existing among the current set of bots shipped with the app...

## Topics

* [Charly](#charly)
* [Bruce](#bruce)
* [Olivia](#olivia)
* [Tom](#tom)
* [Chris](#chris)
* [Paula](#paula)
* [Jason](#jason)

## Charly

[Charly](https://github.com/AAMasters/AACharly-Extraction-Bot) is a _sensor_. As his [README](https://github.com/AAMasters/AACharly-Extraction-Bot/blob/master/README.md) explains, he gets both historic and live trades data from exchanges and assures consistency using recursive processes before storing it in a highly fragmented and usable data set.

Charly has three different processes: Live-Trades, Historic-Trades, and Hole-Fixing. These three processes combined create the one Charly product: Trades, stored in a single data set.

The data set is stored under the _minutes_ file structure. This structure is very efficient to store large amounts of data the is to be consumed in one-minute chunks by another bot, as you will soon learn.

## Bruce

Now, let's see what [Bruce](https://github.com/AAMasters/AABruce-Indicator-Bot), an indicator, does with Charly's product. As you can learn from [Bruce's README](https://github.com/AAMasters/AABruce-Indicator-Bot/blob/master/README.md), he offers two products, *Candles* and *Volumes*, stored in two data sets: candles at 1-minute resolution and volumes at 1-minute resolution. The data sets are stored under the _daily file_ type of data set.

Now scroll down the README file and see what Bruce's dependencies are. That's right! Bruce depends on Charly's product. 

Bruce takes the trades data that Charly extracted from the exchange and stored in 1-minute files, and processes it as follows:

* finds the first and last trades to come up with the open and close values,

* goes over all trades to extract minimum and maximum values, 

* agregates buy and sell trades volume, 

With that information Bruce builds a data set of 1-minute candles and 1-minute volumes, each of them stored under the _daily file_ structure.

Notice how Charly storing 1-minute files makes Bruce's work straightforward. Bruce needs to load a single file that contains all the data it needs to build each 1-minute candle and 1-minute volume.

In other words, Bruce is adding value to Charly's product and offering a new value-added product of his own. But the value-adding chain does not stop there...

## Olivia

Let's take a look at another indicator, [Olivia](https://github.com/AAMasters/AAOlivia-Indicator-Bot). According to her [README](https://github.com/AAMasters/AAOlivia-Indicator-Bot/blob/master/README.md), Olivia offers four different products: candles at sub-hour resolutions, candles in resolutions above one hour, volumes in sub-hour resolutions and volumes in resolutions above one hour. And guess what? Indeed, Olivia uses Bruce's 1-minute candles and 1-minute volumes to produce complementary candles and volumes at different resolutions.

As a result, Olivia stores data in two different types of data sets: *daily files* and *market files*. 

From this point and onwards, all bots processing Olivia's products and subsequent derivatives will likely store data in the same two types of data sets, so as to maintain the most efficient possible data structures to serve the intended purposes.

## Tom

[Tom](https://github.com/AAMasters/AATom-Indicator-Bot) uses candles from Bruce and Olivia to produce the candle-stairs pattern data set described in the [Candle Stairs Patterns](https://github.com/Superalgos/DesktopApp/wiki/Layers#candle-stairs-patterns) layer.

## Chris

[Chris](https://github.com/AAMasters/AAChris-Indicator-Bot) uses Olivia's candles to produce the [Bollinger Bands](#bollinger-bands) indicator.

## Paula

[Paula](https://github.com/AAMasters/AAPaula-Indicator-Bot) uses Chris' Bollinger Bands data set to build the [Bollinger Channel](#bollinger-channels) indicator.

## Jason

The last link in the chain usually comes in the form of user strategies handled by the trading engine—[Jason](https://github.com/AAMasters/AAJason-Trading-Engine-Bot)—consuming data from indicators to make trading decisions.

Of course, the main goal of a strategy is to perform profitable trading. However, notice that Jason has outputs too:

* Trading-Simulation, Simulation-Strategies, Simulation-Trades, and Simulation-Conditions, are data sets that the [Trading Simulation Plotter](https://github.com/AAMasters/Plotters-Trading-Simulation) reads to create a visual representation of strategies' actions over the charts.

* Live Trading History, Trading-Execution, and Trading-Process are data sets used to render live-trading activity over the charts.