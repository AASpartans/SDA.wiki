## Topics

* [Introduction](#introduction)
* [Hierarchies](#hierarchies)
* [Workspace](#workspace)

## Introduction

The Designer features a visual interface in which all *elements* (pieces of information encompassing strategies, processes, source code and other concepts) are represented by icons.

Icons are organized in hierarchical structures representing the relationship among elements.

The most common type of relationship is that of *parent and child*, by which the head of the hierarchy is the parent of all elements within it, and each child element may be the parent of its offspring.

Each element in the hierarchy is connected by either a yellow or orange dotted line to—save for a few exceptions—its parent element. The difference between yellow and orange lines shall be explained later on.

## Hierarchies

There are three main hierarchies:

| Definitions |
| :---------: |
| ![definition](https://user-images.githubusercontent.com/13994516/70050815-236dca00-15d0-11ea-9c8d-304edd640c8d.png) | 

A *definition* is the head of the hierarchical structure that contains every single element describing a trading system and it's strategies. |

| Network |
| :---------: |
| ![network](https://user-images.githubusercontent.com/13994516/66855353-59ed7800-ef83-11e9-8de9-db40971faa7b.png) |

The *network* represents the relationship of certain elements with the physical location in which each of them lives or functions. For instance, a certain process my run in your machine, or some other *node* in the network.

| Teams |
| :---------: |
| ![team](https://user-images.githubusercontent.com/13994516/70050816-24066080-15d0-11ea-83c4-f16b71007ecb.png) |

Datasets and algorithms available through the platform are developed and maintained by *teams* of developers and/or analysts. Teams' hierarchies hold the elements that make up these algorithms.

The head of each of these hierarchies is represented by the corresponding icons surrounded by a white ring so that they are easier to locate within the workspace.

[![Hierarchies](https://user-images.githubusercontent.com/13994516/70344641-70fd6780-185a-11ea-99bc-d62af0385756.gif)](https://user-images.githubusercontent.com/13994516/70344641-70fd6780-185a-11ea-99bc-d62af0385756.gif)

## Workspace

| Workspace |
| :---: |
| ![workspace](https://user-images.githubusercontent.com/13994516/70050818-24066080-15d0-11ea-8da2-28a8424c9609.png) |

The workspace is a concept that refers to the visual environment that contains:

* The above three hierarchies with all of their elements.

* Elements that may be floating around, disconnected from the hierarchies.

* The information regarding the physical position and status of all elements within the Designer, even those disconnected from the hierarchies.

You may think of the workspace as your desktop. It is not part of any of the hierarchies; instead, it contains them.

> **NOTE:** Backing up your workspace is the best way to store all the information within the Designer, ready to be deployed. Your workspace is saved at the browser level every time you make a change, but still, you should back up your workspace once in a while so that you can go back to past versions or recover from the occasional browser crash.