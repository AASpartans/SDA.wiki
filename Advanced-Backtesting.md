The app allows for having multiple testing sessions. You may add and work with multiple sessions by backing up the existing session at the level of the process. Then drop the backup on the workspace, attach it to the trading engine and give the new session a new name.

[![Network-05-Multiple-Backtests](https://user-images.githubusercontent.com/13994516/67272829-90644f00-f4bd-11e9-9559-3f01233ecee8.gif)](https://user-images.githubusercontent.com/13994516/67272829-90644f00-f4bd-11e9-9559-3f01233ecee8.gif)

The number of backtesting sessions you may run simultaneously is capped by your machine's capacity. Current tests indicate that a dual-core processor at 2.4GHz may process up to 5 sessions at the same time without compromising the machine's performance.

Running more sessions than the optimal number your machine may process efficiently may result in the sessions taking more time to process than if they were run in a sequence.

## Topics

* [Testing logic variations](#testing-logic-variations)
* [Testing on non-linear date ranges](#testing-on-non-linear-date-ranges)

## Testing Logic Variations

Being able to run multiple backtesting sessions allows you to speed up the strategy tuning stage.

For instance, you may want to check how different variations of a condition in the *take position event* affect the results. To tests all variations at the same time, you would:

**1.** Replicate a backtesting session backing up the corresponding *process* element (along with its children) and dropping the backup on your workspace, as many times as you require, [attaching it](https://github.com/Superalgos/DesktopApp/wiki/Interface#detachment-and-attachment-of-elements) to an available trading engine.

**2.** Rename each backtesting session with a significant name that is related to the different variations of the condition you wish to test.

**3.** Set up the first variation of the condition and run the corresponding backtesting session. Replace the first variation with the second one, and launch the second backtesting session. Repeat as many times as desired.

## Testing on Non-Linear Date Ranges

It is a known fact that testing and optimizing a strategy over a complete data set may lead to data-mining or [overfitting](https://en.wikipedia.org/wiki/Overfitting).

Being able to set up multiple backtesting operations allows you to segment your data set as you may consider appropriate, for instance, creating sessions to test only on odd months, every three or six months, or in a more random-like arrangement. 

The system provides enough flexibility to accommodate different backtesting criteria and styles. It is up to you how to set it up.