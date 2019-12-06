> In addition to the explanations available here, [a comprehensive video tutorial for building strategies](https://youtu.be/ZlkGkxSMsio) is available on our YouTube channel. The video is slightly outdated in the following aspects:
> * it doesn't take transaction fees into account when running simulations;
> * the Superalgos Desktop App (the client version of the Platform) does not feature a menu on top;
> * simulations are no longer run clicking a button on the horizontal bar.
>
> Otherwise, the logic for building strategies as described in the video is still valid.

Strategies within a specific trading system respond to the parameters set for the corresponding trading system. This means they all have the same base asset, and they all share the _initialBalance_ (see [Trading System](https://github.com/Superalgos/DesktopApp/wiki/Trading-System-Overview) for further references).

To start a brand new strategy, go to the Trading System element and click _Add Strategy_ on the menu. Several icons will pop up on the screen. As you work on each stage (```Trigger > Open > Manage > Close```), you may need to add the missing items corresponding to certain elements.

[![Designer-New-Strategy](https://user-images.githubusercontent.com/13994516/63052412-8df2e100-bedf-11e9-9ee9-9f4f4f61eeb3.gif)](https://user-images.githubusercontent.com/13994516/63052412-8df2e100-bedf-11e9-9ee9-9f4f4f61eeb3.gif)

**Let's review the minimum requirements for having a working strategy:**

### Trigger Stage

| Strategy | Trigger Stage |
| :---: | :---: |
 ![strategy](https://user-images.githubusercontent.com/13994516/70053683-3be0e300-15d6-11ea-8ac9-6dba0ee0dfbb.png) | ![stage-trigger](https://user-images.githubusercontent.com/13994516/70066942-ce40b100-15ed-11ea-9d3f-38cf4bee14ea.png) |

| Icon | Element | Description |
| :---: | :---: | :--- |
| ![stage-trigger-trigger-on](https://user-images.githubusercontent.com/13994516/63513053-8639ca80-c4e5-11e9-8ff9-4a5dae43d7ef.png) | Trigger-On Event | Determines under which situations/conditions the strategy is triggered on (at least one situation with one condition). |
| ![stage-trigger-trigger-off](https://user-images.githubusercontent.com/13994516/63513054-8639ca80-c4e5-11e9-8bd2-07548f02086d.png) | Trigger-Off Event | Determines under which situations/conditions the strategy is triggered off (at least one situation with one condition). |
| ![stage-trigger-take-position](https://user-images.githubusercontent.com/13994516/63513057-86d26100-c4e5-11e9-84ff-edf1b9b49d4e.png) | Take Position Event | Determines under which situations/conditions the position is taken (at least one situation with one condition). |

### Open Stage

| Strategy | Open Stage |
| :---: | :---: |
 ![strategy](https://user-images.githubusercontent.com/13994516/70053683-3be0e300-15d6-11ea-8ac9-6dba0ee0dfbb.png) | ![stage-open](https://user-images.githubusercontent.com/13994516/70066944-ced94780-15ed-11ea-9dd5-7e6ea8feedc6.png) |

| Icon | Element | Description |
| :---: | :---: | :--- |
| ![stage-open-position-size](https://user-images.githubusercontent.com/13994516/63513822-7e7b2580-c4e7-11e9-98d5-624bb5c3c2ab.png) | Position Size | A formula, determines how much capital is put in each trade. The formula may be a constant (a fixed numerical value) or may relate to relevant [available variables](https://github.com/Superalgos/DesktopApp/wiki/Available-Variables). The resulting value should not be higher than your available balance (*balanceAssetA* if you stand on BTC and *balanceAssetB* if you stand on USDT). *e.g.: ```assetBalanceB``` puts all your available balance in each trade, in case your _base asset_ is USDT.* |
| ![stage-open-postion-rate](https://user-images.githubusercontent.com/13994516/63513820-7e7b2580-c4e7-11e9-94e5-237cd751d273.png) | Position Rate | A formula, at this point, not taken into account during live trading. We recommend you use ```candle.close``` in your formula until the *Execution Engine* allows users more control over execution (learn more about current [Execution Limitations](https://github.com/Superalgos/DesktopApp/wiki/Execution-Limitations)). |

In addition to *Position Rate* and *Position Size*, you also need to define the initial values for your *Stop* and *Take Profit*. The initial value is set as a formula on Phase 0 (refer to the Superalgos Trading Protocol articles for an explanation on managing Stop and Take Profit in phases).

| Icon | Element | Description |
| :---: | :---: | :--- |
| ![stage-open-stop](https://user-images.githubusercontent.com/13994516/63513824-7f13bc00-c4e7-11e9-8410-d40504334c72.png)<br/>![phase](https://user-images.githubusercontent.com/13994516/63513823-7f13bc00-c4e7-11e9-9d54-bef993401eb0.png) | Stop, Phase 0 | A formula, determines your initial *Stop* value. A likely scenario is relating your initial stop to the *positionRate* (the price at which the position was taken). *e.g.: ```positionRate - positionRate * 0.02``` sets your initial stop at 2% below the price at which you take the position.* |
| ![stage-open-take-profit](https://user-images.githubusercontent.com/13994516/63513819-7e7b2580-c4e7-11e9-87c7-b604ef0df363.png)<br/>![phase](https://user-images.githubusercontent.com/13994516/63513823-7f13bc00-c4e7-11e9-9d54-bef993401eb0.png) | Take Profit, Phase 0 | A formula, determines your initial *Take Profit* value. Again, you may choose to relate your initial take profit to the *positionRate* or any other available variable. |