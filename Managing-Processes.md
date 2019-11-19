| Task Manager | Task | Sensor | Indicator | Trading Engine | Process |
| :---: | :---: | :---: | :---: | :---: | :---: |
| ![task](https://user-images.githubusercontent.com/13994516/66308205-ca9eef80-e906-11e9-8864-f7dba886bc7d.png) | ![timeline](https://user-images.githubusercontent.com/13994516/67079956-73b1d980-f194-11e9-89e0-9c8d1ea2ad1d.png) | ![bot-sensor](https://user-images.githubusercontent.com/13994516/67079734-000fcc80-f194-11e9-911d-2b537e4cb8f2.png) | ![bot-indicator](https://user-images.githubusercontent.com/13994516/67079733-000fcc80-f194-11e9-98d7-3426dd956d65.png) | ![trading-engine](https://user-images.githubusercontent.com/13994516/67079740-00a86300-f194-11e9-8609-793f66dd7378.png) | ![process](https://user-images.githubusercontent.com/13994516/67079738-00a86300-f194-11e9-9f59-a4cc4ce6d56c.png) |

A *task manager* is an entity that controls any number of *tasks*, and tasks are used to control *bots*, which in turn may run any number of *processes*. 

In other words, a task manager starts and stops tasks, and tasks are the devices you will use to start and stop bots.

Each bot may perform more than one job, thus, they may run one or more processes. Bots and processes are preconfigured so that you don't need to worry about their technical intricacies. 

**All you need to do is the basic operation: starting and stopping them via the corresponding tasks whenever you need them.**

There currently are three kinds of bots that you will run to provide you with the data and functions you need:

* **Sensors:** they extract raw data from the exchange;

* **Indicators:** they process data to produce more elaborate datasets;

* **Trading Engine:** it is the bot that reads a Superalgos Protocol file containing the details of trading strategies and interacts with the Superalgos Desktop App to run them as simulations (using a simulation plotter) or to trade live.

> **NOTE:** Remember all of these elements (Network, Network Node, Task Manager, Tasks and Bots) are part of your workspace. If you *do not* use one of the Quick-Start Examples workspaces supplied with the release, you will need to create all of these elements on your own, starting from the definition menu. It is unlikely that you will be able to do this properly, so we highly recommend you use one of the supplied templates.

All workspaces in the ```Quick-Start-Examples``` folder include the Superalgos Network and a network node with two task managers. Each task manager has a name, which becomes visible only upon hovering the mouse pointer:

* **Keep Datasets Up-to-Date:** This task manager has several tasks, each controlling one of the bots required to keep the datasets in your machine up to date, including both sensors and indicators. If you wish to have the data up-to-date, you need to *Start All Tasks* using the menu. This is also a pre-requisite for trading live, doing paper-trading and forward testing.

[![Network-01-Keep-Datasets-Up-to-Date](https://user-images.githubusercontent.com/13994516/67271884-be489400-f4bb-11e9-94d6-46a7244186d6.gif)](https://user-images.githubusercontent.com/13994516/67271884-be489400-f4bb-11e9-94d6-46a7244186d6.gif)

* **Tests & Live Trading:** This is the task manager you will use to run the trading engine so that you can set up your backtesting, paper-trading, forward testing and live testing sessions. In our templates, you will always find at least two tasks, so that you may run live-trading sessions isolated from your tests. This means that you will run one instance of the trading engine for live-trading and any number of instances of the trading engine for your testing sessions.

[![Network-02-Tests-Live-Trading](https://user-images.githubusercontent.com/13994516/67272045-0bc50100-f4bc-11e9-82b2-5f7c565e73e6.gif)](https://user-images.githubusercontent.com/13994516/67272045-0bc50100-f4bc-11e9-82b2-5f7c565e73e6.gif)

> **PRO TIP:** The Getting Started guide instructed you to start all tasks on the *Keep Datasets Up-to-Date* task manager, but only the required task to start a backtesting session on the *Tests & Live Trading* task manager. Once you become proficient with the app, you may want to start only individual tasks according to your specific needs.