To run your first backtest you will need a functional strategy. 

**1. Import the right template**:

If you haven't yet, start by importing either ```Share - Workspace - Bull run rider - USDT- 1hr.json``` or ```Share - Workspace - Weak-hands buster - BTC - 1hr.json```. To do that, follow the instructions above to drag one of the files from the ```Superalgos Desktop App/Quick-Start-Examples``` folder and drop it in the *Designer* section of the app.

**2. Start processes**:

| Definition | Superalgos Network | Network Node | Task Manager |
| :---: | :---: | :---: | :---: |
| ![text](https://user-images.githubusercontent.com/13994516/67235441-64a68200-f447-11e9-9a14-298f3cceb4f4.png) | ![network](https://user-images.githubusercontent.com/13994516/66855353-59ed7800-ef83-11e9-8de9-db40971faa7b.png) | ![network-node](https://user-images.githubusercontent.com/13994516/66855357-5a860e80-ef83-11e9-917d-95cd8394588b.png) |![task](https://user-images.githubusercontent.com/13994516/66308205-ca9eef80-e906-11e9-8864-f7dba886bc7d.png) |

Open up the Designer section of the app by dragging the horizontal bar upwards. You may also use <kbd>Alt</kbd> + <kbd>&#8593;</kbd> in your keyboard.

Now click and drag the dark background to pan towards the white semicircle in the bottom. That is your *definition*, which is the top level of the hierarchical structure the stores all the information you need to trade.

[![Getting-Started-Guide-03-Move-to-Definition](https://user-images.githubusercontent.com/13994516/67234224-0d071700-f445-11e9-8c77-b00c0d4a39d1.gif)](https://user-images.githubusercontent.com/13994516/67234224-0d071700-f445-11e9-8c77-b00c0d4a39d1.gif)

Now follow the dotted line to the left. You will find the *Superalgos Network* element, and further down the line, you will find the *Node* element. Then there is a fork, with one line going down and left, and another going up and left. Follow the one going down until you reach the *Task Manager* element. Hover the mouse pointer over the element and click *Run All Tasks* on the menu. Notice the name of the Task Manager showing on top of the icon when you hover your mouse: "*Keep Datasets Up-to-Date*"

[![Getting-Started-Guide-04-Task-Manager-1](https://user-images.githubusercontent.com/13994516/67234227-0d9fad80-f445-11e9-988d-deb6f3405950.gif)](https://user-images.githubusercontent.com/13994516/67234227-0d9fad80-f445-11e9-988d-deb6f3405950.gif)

You just started the *sensors* that extract live data from the exchange and the *indicators* that process raw trades data.

These processes will remain running for as long as you keep the browser open running the app. The bots processing exchange data and building indicators datasets will work to bring your data up to date. In our experience, it may take between 10 to 20 minutes per day's worth of Poloniex data to be processed. The time it will take for these processes to complete the job depends on several things:

* The date of the release tells you how many days you are behind with the data set you just downloaded.
* The speed and processing power of your machine will make a difference too.
* The average number of trades per day at the exchange determines the volume of data the app needs to retrieve and process.
* The number of trades the exchange returns per each request determines the size of the pipeline the exchanges allow API users to use.

You will not see any immediate effect in your browser, but notice how your console application is buzzing with activity:

[![Getting-Started-Guide-05-Console](https://user-images.githubusercontent.com/13994516/67233532-b8af6780-f443-11e9-98e0-8efec4a305fe.gif)](https://user-images.githubusercontent.com/13994516/67233532-b8af6780-f443-11e9-98e0-8efec4a305fe.gif)

**3. Run your first backtest**:

| Task | Process | Backtesting Session |
| :---: | :---: | :---: |
| ![timeline](https://user-images.githubusercontent.com/13994516/67079956-73b1d980-f194-11e9-89e0-9c8d1ea2ad1d.png) |  ![process](https://user-images.githubusercontent.com/13994516/67079738-00a86300-f194-11e9-9f59-a4cc4ce6d56c.png) | ![session-backtesting](https://user-images.githubusercontent.com/13994516/66318052-e7452280-e91a-11e9-94a7-90ebe6ee6e62.png) |

Now you will go back to the Node element and follow the line going up until you find another task manager. To the left, you will see an element called Task. You will hover over it and click *Run* on the menu. Notice how the *task*, along with the *process* further down the line start showing a progress ring indicating that they are running.

Keep following the tree of child elements until you find the *Backtesting Session* element called *BCK Test 2019*. Hover the pointer to open the menu and click *Run*.

[![Getting-Started-Guide-06-Task-Manager-2](https://user-images.githubusercontent.com/13994516/67234228-0d9fad80-f445-11e9-9905-1e41e1735afc.gif)](https://user-images.githubusercontent.com/13994516/67234228-0d9fad80-f445-11e9-9905-1e41e1735afc.gif)

You just started a backtesting session with a series of pre-configured parameters, including, for instance, the date range on which the backtesting session runs. Later on, you will learn how to adjust these parameters. 

You will notice the element will display a date, signaling the progress of the session. The current session will backtest the strategy in 2019. It may take anything between 5 to 20 minutes (depending on your machine's processing power) to finish. You can tell the process finished calculating the backtesting session once the progress date disappears.

Then, you may pull down the horizontal bar to go to the charts to see the results. Make sure you are standing in the 1 hr (one hour) time period. Notice the time box at the bottom of the charts:

[![Getting-Started-Guide-06-Go-to-Charts](https://user-images.githubusercontent.com/13994516/67237146-fc599f80-f44a-11e9-8da4-c95fc6295d52.gif)](https://user-images.githubusercontent.com/13994516/67237146-fc599f80-f44a-11e9-8da4-c95fc6295d52.gif)

If you are not at the 1 hr time period use the wheel of your mouse while pointing at the charts to zoom in until you reach the 1 hr time period. You do this so that you may see the results of the backtesting session, which in the case of the example strategies, are calculated and plotted over the 1 hr charts.

[![Getting-Started-Guide-07-Zoom-In](https://user-images.githubusercontent.com/13994516/67237088-d7fdc300-f44a-11e9-8ae5-d3fd394ffc22.gif)](https://user-images.githubusercontent.com/13994516/67237088-d7fdc300-f44a-11e9-8ae5-d3fd394ffc22.gif)

Now go the *Layers Panel* on the left-hand side of the screen and use the wheel of your mouse to scroll down until you find the Layers named "*BCK Test 2019*, and turn them on with a single click on each.

[![Getting-Started-Guide-08-Turn-on-Layers](https://user-images.githubusercontent.com/13994516/67237090-d8965980-f44a-11e9-86ba-3eb1e6980ae2.gif)](https://user-images.githubusercontent.com/13994516/67237090-d8965980-f44a-11e9-86ba-3eb1e6980ae2.gif)

You may now navigate the charts by clicking and dragging, or by zooming in and out with the wheel of your mouse. If you change the time period, you will not see the simulated data, as each time period may hold its own set of simulations.

[![Getting-Started-Guide-09-Navigate](https://user-images.githubusercontent.com/13994516/67237276-3e82e100-f44b-11e9-977f-a02da0857b38.gif)](https://user-images.githubusercontent.com/13994516/67237276-3e82e100-f44b-11e9-977f-a02da0857b38.gif)

Congratulations! You've run your first simulation!

The rest of this Wiki contains all the information you need to build your own strategies, modify, test and use existing ones, and eventually start trading live.
