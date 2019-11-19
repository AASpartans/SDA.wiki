The tools available for you to turn an existing data set into a new, value-added product following the *input-to-output cycle* described earlier, are scattered througout the definitions of the indicator itself.

We will dive into Paula and Chris—two of the indicators that ship with the app—to learn how the bot is structured. 

It is highly recommended that you follow this exploration directly on the app, so that you may clearly see the relationship among elements and play with the hierachy as we advance. Find Paula and Chris as child elements of the Masters Team hierarchy.

> **NOTE:** At this moment, only Paula's definitions are complete and fully set up in the Masters Team.

## Top Level Structure

Paula is the indicator building Bollinger Channels, Bollinger Standard Channels, Bollinger Subchannels and Bollinger Standard Subschannels, all of them based on the Bollinger Bands created by Chris.

| Process Definition | Product Definition |
| :---: | :---: |
| ![process-definition](https://user-images.githubusercontent.com/13994516/68941695-e075bf00-07a6-11ea-9386-3fd0f3979719.png) | ![product-definition](https://user-images.githubusercontent.com/13994516/68941696-e075bf00-07a6-11ea-9a6c-8c2b7d8dd6f7.png) |

We established earlier that bots run *processes* which create *products*. As such, the first order of business to describe an indicator bot is to define its processes and products.

[![image](https://user-images.githubusercontent.com/13994516/68942711-8cb8a500-07a9-11ea-9e87-8fac12e3a143.png)](https://user-images.githubusercontent.com/13994516/68942711-8cb8a500-07a9-11ea-9e87-8fac12e3a143.png)

> **NOTE:** When we analyze the way in which elements are represented within a hierarchy, it may be important to note the *order* in which they are displayed around its parent object. In this case, the first child element of Paula is the Multi-Period-Market Process Definition, as it is the first in the clock-wise direction from the line connecting Paula to its parent element, the Masters Team. In most cases, the order of elements around its parent determine the order of execution, or the order in which elements are computed in whatever process is involved.

An indicator may have several several processes and several products. In the case of Paula, she has two processes and four products.

The reason why Paula has two processes is related to the products Paula creates and the way each data set is structured. 

The Multi-Period-Market process stores data in *market files* while the Multi-Period-Daily process stores files in the *daily file* [type of data set](https://github.com/Superalgos/DesktopApp/wiki/Outputs#types-of-data-sets). This is a common occurence in most indicators. The reason is that this is the desired behavior so that data may be consumed efficiently both in the lower and higher frequency time periods.

