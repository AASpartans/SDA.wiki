The Designer features a visual interface in which all *elements* (pieces of information encompasing strategies, processes, source code and other concepts) are represented by icons.

Icons are organized in hierarchical structures representing the relationship among elements.

The most common type of relationship is that of *parent and child*, by which the head of the hierachy is the parent of all elements within it, and each child element may be the parent of its own offspring.

Each element in the hierachy is connected by a yellow dotted line to—save for a few exeptions—its parent element.

## Hierachies

There are three main hierarchies:

| Definitions |  |
| :---: | :--- |
| ![definition](https://user-images.githubusercontent.com/13994516/63503991-deb29d00-c4d0-11e9-8c03-bf2e618f9ef6.png) | A *definition* is the head of the hierarchical structure that contains every single element describing a trading system and it's strategies. It may also contain *personal data*, including API Keys. |

| Network | |
| :---: | :--- |
| ![network](https://user-images.githubusercontent.com/13994516/68894195-16735e80-0727-11ea-943f-d2f9644e81f5.png) | The *network* represents the relationship of certain elements with the physical location in which each of them lives or functions. For instance, a certain process my run in your machine, or in some other *node* in the network.|

| Teams | |
| :---: | :--- |
| ![team](https://user-images.githubusercontent.com/13994516/68894194-16735e80-0727-11ea-9205-dbd879c75cd9.png) | Data sets and algorithms available through the app are developed and maintained by *teams* of developers and/or analysts. Teams hierarchies hold the elements that constitute these algorithms |

The head of each of these hierachies is represented by the above icons surrounded with a white ring, so that they are easier to locate within the workspace.

## Workspace

![workspace](https://user-images.githubusercontent.com/13994516/63503989-de1a0680-c4d0-11e9-8c1a-36eb526fd7de.png)

The workspace is a concept that refers to the visual environment that contains:

* The above three hierachies with all of their elements.

* Elements that may be floating around, disconnected from the hierachies.

* The information regarding the physical position and status of all elements within the Designer, even those disconnected from the hierarchies.

You may think of the workspace as your desktop. It is not part of any of the hierachies; instead, it contains them.

> **NOTE:** Backing up your workspace is the best way to store all the information within the Designer, ready to be deployed. Your workspace is saved at the browser level every time you make a change, but still, you should back up your workspace once in a while so that you can go back to past versions or recover from the occasional browser crash.