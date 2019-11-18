Data sets are affected by four different kinds of algorithms, sometimes called *bots* interchangeably:

* **Sensors**: extract raw trades data from exchanges and store it in a standardized minimized format with a JSON file extension, but not in the standard JSON format, to save on weight.

* **Indicators**: process the output of sensors and other indicators to produce more elaborate data sets.

* **Plotters**: create visual representations of data sets to render the information in a human-friendly manner, most likely over the charts.

* **Trading Engine**: reads a Superalgos Protocol file containing the details of trading strategies and interacts with the Superalgos Desktop App to run them as simulations (using a simulation plotter) or to trade live.

Bots' mission is—in essence—creating _products_ that others can consume. To do this, they run _processes_ that produce and store _data sets_. That is, the product a bot creates may result in one or more data sets.

Each bot may have several processes, and processes don't necessarily have a one-to-one relationship with products. That is, a product can be the result of the work of one or more processes.

The data sets processes create are the part of the _output_ of bots, and are stored in the file system. Processes also produce and store a second valuable piece of information: _status reports_.

Status reports serve as temporal annotations that bots read every time they are called by the app to know what was done in the previous run and what the state of affairs is at present. Status reports are dynamic, and they change constantly, with updates after every single run of the associated process.

Upon execution, algorithms run in a branched sequence determined by their *dependecies*. For instance, if bot A depends on the data produce by bot B, then bot A will be configured to run as soon as bot B finishes it's execution.

Each run lasts for as long as the bot may require to perform its job, usually in the order of a few seconds, and remain asleep until the next cycle is due.