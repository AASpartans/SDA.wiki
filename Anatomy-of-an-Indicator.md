We will dive into Paula—one of the indicators that ship with the app—to learn how the bot is structured. 

It is highly recommended that you follow this exploration directly on the app, so that you may clearly see the relationship among elements and play with the hierachy as we advance. Find Paula as a child element in the Masters Team hierarchy.

# Top Level Structure

| Process Definition | Product Definition |
| :---: | :---: |
| ![process-definition](https://user-images.githubusercontent.com/13994516/68941695-e075bf00-07a6-11ea-9386-3fd0f3979719.png) | ![product-definition](https://user-images.githubusercontent.com/13994516/68941696-e075bf00-07a6-11ea-9a6c-8c2b7d8dd6f7.png) |

We established earlier that bots run *processes* which create *products*. As such, the first order of business to describe an indicator bot is to define its processes and products.

[![image](https://user-images.githubusercontent.com/13994516/68942711-8cb8a500-07a9-11ea-9e87-8fac12e3a143.png)](https://user-images.githubusercontent.com/13994516/68942711-8cb8a500-07a9-11ea-9e87-8fac12e3a143.png)

> **NOTE:** When we analyze the way in which elements are represented within a hierarchy, it may be important to note the *order* in which they are displayed around its parent object. In this case, the first child element of Paula is the Multi-Period-Market Process Definition, as it is the first in the clock-wise direction from the line connecting Paula to its parent element, the Masters Team. In most cases, the order of elements around its parent determine the order of execution, or the order in which elements are computed in whatever process is involved.

An indicator may have several several processes and several products. In the case of Paula, she has two processes and four products.

The reason why Paula has two processes is related to the products Paula creates and the way each data set is structured. 

The Multi-Period-Market process stores data in *market files* while the Multi-Period-Daily process stores files in the *daily file* [type of data set](https://github.com/Superalgos/DesktopApp/wiki/Outputs#types-of-data-sets). This is a common occurence in most indicators. The reason is that this is the desired behavior so that data may be consumed efficiently both in the lower and higher frequency time periods.

## Process Definition

| Process Output | Process Dependencies | Status Report | Execution Started Event | Execution Finished Event |
| :---: | :---: | :---: | :---: | :---: |
| ![process-output](https://user-images.githubusercontent.com/13994516/68943479-9a6f2a00-07ab-11ea-9fc2-1899344e8a7c.png) | ![process-dependencies](https://user-images.githubusercontent.com/13994516/68943478-9a6f2a00-07ab-11ea-8506-5b998c83d74d.png) | ![status-report](https://user-images.githubusercontent.com/13994516/68943480-9b07c080-07ab-11ea-96bb-6fb28b0a442c.png) | ![execution-started-event](https://user-images.githubusercontent.com/13994516/68945122-f20f9480-07af-11ea-8f39-9681694631fc.png) | ![execution-finished-event](https://user-images.githubusercontent.com/13994516/68943476-9a6f2a00-07ab-11ea-8a00-3d6ea1c77302.png) |

[![image](https://user-images.githubusercontent.com/13994516/68975616-06758080-07f4-11ea-8859-399c650aa733.png)](https://user-images.githubusercontent.com/13994516/68975616-06758080-07f4-11ea-8859-399c650aa733.png)

The two fundamental elements of a process that need to be defined are the *process output* and the *process dependencies*. We will explore these two in detail.

You know from the Theoretical Framework what a [status report](https://github.com/Superalgos/DesktopApp/wiki/Outputs#Stauts-Reports) is. Status reports are handled internally by the bot and there isn't much more you need to know about them at this point. We will get back to status reports later on. 

The *execution started event* and the *execution finished event* are too going to be described in detail. 

### Process Output

| Output Dataset |
| :---: |
| ![output-dataset](https://user-images.githubusercontent.com/13994516/68977580-d9779c80-07f8-11ea-9c3b-a63d14138465.png) |

**The *process output* defines which data sets are impacted by the process. This definition is represented by the *output dataset* elements under *process output* linked to the *dataset definition* of each of Paula's product.**

For the sake of clarity, let's expand on the above statement.

We stated earlier that Paula offeres four different products. Each of this products stores two data sets, one in the *market file* type of structure and one in the *daily file* type. These products are created by two processes: one of them creates the market file for each of the products, and the other one creates the daily files.

[![Indicators-Process-Output-01](https://user-images.githubusercontent.com/13994516/68976798-f01cf400-07f6-11ea-9ffb-198b5853a220.gif)](https://user-images.githubusercontent.com/13994516/68976798-f01cf400-07f6-11ea-9ffb-198b5853a220.gif)

The image above shows that relationship.

What we can see in the image above is the definition of the *process output* **of the Multi-Period-Market process**. Notice how the *process output* element has four child elements named *output dataset*. One of the *output dataset* elements **is linked to the Market** *dataset definition* of the Bollinger Channels *product definition*.

The rest of the *output dataset* elements are linked to the corresponding Market *dataset definition* of the rest of Paula's products, which are out of the boundaries of the image.

Similarly, the *output dataset* elements of the Multi-Period-Daily process are linked to the Daily *dataset definition* of each product. Feel free to go and check for yourself.

> **NOTE:** Notice how this link is represented by a white dotted line, instead of an orange or yellow dotted line. As you already know, yellow (or orange) lines denote a hierarchical relationship between elements. On the other hand, a white dotted line represents a functional relationship.

**The ultimate effect of linking the *output dataset* with a product *dataset definition* is that—upon execution—every time the process finishes a processing cycle, it triggers an event that may be consumed by other entities. These events indicate that the corresponding data sets (the ones impacted by the process as per the *process output* definition) have been updated.**

An example of other entities that may be listening to such events is that of plotters. Plotters read data sets and create graphical representations of this data over the charts. You surely have noticed that the charts are constantly updating the information in form of candles and indicators in realtime, syncronized with the data being extracted from the exchange by Charly, the sensor bot. That kind of automatism is possible thanks to the events processes trigger every time an execution cycle is finished, signaling to everyone listening that new data is available on each of the impacted datasets.

### Process Dependencies

| Status Dependency |
| :---: |
| ![status-dependency](https://user-images.githubusercontent.com/13994516/68991345-0dd17400-085e-11ea-9146-5adb7094a08e.png) |

**The definition of *status dependencies* tell us which other processes the process depends on.**

There are three kinds of status dependencies:

* **Self Reference** is mandatory, as a process will always need to read it's own status report every time it weaks up.

* **Market Starting Point** is a status dependency existing on Multi-Period-Daily processes (processes that store data sets in the *daily file* structure) so that the process knows the datetime of the start of the market. Usually, this will come from Charly's Hitoric-Trades process status report. Multi-Period-Market processes do not have this type of status dependency as the date of the start of the market is implied in their own data set (a single file with all market data).

* **Market Ending Point** is a status dependency existing both in Multi-Period-Market and Multi-Period-Daily processes so that the process knows the datetime of the end of the market.

[![Indicators-Process-Dependencies-01](https://user-images.githubusercontent.com/13994516/68991956-dfa36280-0864-11ea-87ec-f0e4e3b7bf0f.gif)](https://user-images.githubusercontent.com/13994516/68991956-dfa36280-0864-11ea-87ec-f0e4e3b7bf0f.gif)

The image above shows Paula's Multi-Period-Market process status dependencies. As explained above, both the ```Self Reference``` and ```Market Ending Point``` are present.

Paula builds different types of Bollinger Channels based on the Bollinger Bands created by Chris. That is why the Market Ending Point status dependency links to Chris' Multi-Period-Market status report. Paula needs to know up to what date Chris has updated its data sets so that she knows up to which date to process her own.

Bear in mind that all of these bots need to be autonomous and resilient. Figure that Chris may be manually stopped, it's data may be erased, or something else may happen that makes Chris fall behind. In such cases, if Paula finds that her data is up to date with Chris' or maybe even further ahead in datetime, she will not run until Chris catches up. 

This means Paula will preserve her data set so that other's may relie on it and use it independently of the fate of Chris' data set.

| Data Dependency |
| :---: |
| ![data-dependency](https://user-images.githubusercontent.com/13994516/68991343-0dd17400-085e-11ea-8cb2-dc144082370c.png) |

**The definition of *data dependencies* tell us which data sets the processes uses as input.**

The concept is quite straightforward. Paula depends on Chris' data sets as input to build her own.

In the image below, you will see Paula's Multi-Period-Market process *data dependecy* linking to Chris' Multi-Period-Market *dataset definition* of the Bollinger Bands product. 

[![Indicators-Process-Dependencies-02](https://user-images.githubusercontent.com/13994516/68993034-7840df00-0873-11ea-804d-d24e88ce25f7.gif)](https://user-images.githubusercontent.com/13994516/68993034-7840df00-0873-11ea-804d-d24e88ce25f7.gif)

### Execution Started Event & Execution Finished Event

**The *execution started event* is the event that triggers the execution of a process. The *execution finished event* is the event that processes trigger once they have finished an execution cylce.**

You may think as the *execution finished event* as an event that is broadcasted to whoever wants to listen. It is the action of a process letting the world know it has finished its execution cycle.

This comes very handy for processes that need to wait for other processes to finish in order to start their own execution.

We have already established that Paula has a *data dependency* with Chris' data sets and that she reads Chris' status reports to know up to which datetime Chris has updated his data sets.

The one missing piece of information Paula requires is when she should run. By linking Paula's processes *execution started event* with Chris' processes *execution finished events* Paula knows exactly when to start her processes, right after Chris' have finished.

That link is what you can see in the below image.


[![Indicators-Process-Execution-Started-Finished-Events-01](https://user-images.githubusercontent.com/13994516/68993254-39605880-0876-11ea-9ee7-9f49976bd2dc.gif)](https://user-images.githubusercontent.com/13994516/68993254-39605880-0876-11ea-9ee7-9f49976bd2dc.gif)

## Product Definition





|  |  |  |
| :---: | :---: | :---: |