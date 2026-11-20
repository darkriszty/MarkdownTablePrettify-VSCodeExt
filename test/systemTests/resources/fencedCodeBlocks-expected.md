Formatted table:

| a | b  |
|---|----|
| 1 | 22 |

Backtick fence:

```
| not | table |
|---|---|
| 1 | 2 |
```

Tilde fence with info string:

~~~md
|x|y|
|-|-|
~~~

A shorter fence does not close a longer one:

````
```
|x|y|
|-|-|
```
|z|w|
|-|-|
````

Inline code is not a fence: ```|a|```

| c   | d |
|-----|---|
| 333 | 4 |
