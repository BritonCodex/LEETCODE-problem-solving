# LeetCode Problem Solving

A collection of my **LeetCode problem-solving solutions**, implemented primarily in **TypeScript**. This repository documents my progress in algorithms, data structures, and problem-solving.

## Problems Solved

### 1. Two Sum

**Difficulty:** Easy
**Language:** TypeScript

Given an array of integers `nums` and an integer `target`, find two different elements whose values add up to the target and return their indices.

**Example:**

```text
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
```

**Approach:**
Use a `Map` to store each number and its index. For every number, calculate the value needed to reach the target. If that value already exists in the map, return the two indices.

**Complexity:**

* Time: `O(n)`
* Space: `O(n)`

---

### 2. Reverse Degree of a String

**Difficulty:** Easy
**Language:** TypeScript

Calculate the reverse degree of a string by assigning letters their reverse alphabet values:

```text
a = 26
b = 25
c = 24
...
z = 1
```

For each character, multiply its reverse degree by its **1-based index** in the string, then add all the results together.

**Example:**

```text
Input: "abc"

a → 1 × 26 = 26
b → 2 × 25 = 50
c → 3 × 24 = 72

Output: 148
```

**Approach:**
Use the character's ASCII/Unicode value to determine its alphabet position, calculate its reverse degree, multiply it by its index, and accumulate the result.

**Complexity:**

* Time: `O(n)`
* Space: `O(1)`

---

## Progress

Continuously practicing algorithms and data structures with the goal of improving problem-solving and TypeScript skills.
