When building your conditions and formulas, you may want to include analysis concerning a different time period than the one in which you intend to run your simulation and live-trading.

The variables explained above, written as described, always refer to the time period on which the simulation or live-trading is running. To refer to other time periods, you need to use a mechanism built-in the app, implementing the following syntax:

```chart.at + time period + . + your variable```

For example:

```chart.at04hs.candle.close > chart.at04hs.candle.previous.close```

The above statement compares the current 4 hours candle to the previous 4 hours candle, no matter what time period you are simulating in.

| Time Period | Syntax |
| :---: | :---: |
| 1 min | ```chart.at01min.``` |
| 2 min | ```chart.at02min.``` |
| 3 min | ```chart.at03min.``` |
| 4 min | ```chart.at04min.``` |
| 5 min | ```chart.at05min.``` |
| 10 min | ```chart.at10min.``` |
| 15 min | ```chart.at15min.``` |
| 20 min | ```chart.at20min.``` |
| 30 min | ```chart.at30min.``` |
| 40 min | ```chart.at40min.``` |
| 45 min | ```chart.at45min.``` |
| 1 h | ```chart.at01hs.``` |
| 2 hs | ```chart.at02hs.``` |
| 3 hs | ```chart.at03hs.``` |
| 4 hs | ```chart.at04hs.``` |
| 6 hs | ```chart.at06hs.``` |
| 8 hs | ```chart.at08hs.``` |
| 12 hs | ```chart.at12hs.``` |
| 24 hs | ```chart.at24hs.``` |
