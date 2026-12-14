# Page Replacement and Disk Scheduling Simulator

An interactive Operating Systems learning tool built with React and Vite. It demonstrates three page replacement algorithms and three disk scheduling algorithms.

## Features

### Page Replacement
- FIFO (First In First Out)
- LRU (Least Recently Used)
- Optimal Page Replacement
- Configurable page reference string and frame count
- Frame-by-frame hit/fault visualization and hit-rate summary

### Disk Scheduling
- FCFS (First Come First Serve)
- SSTF (Shortest Seek Time First)
- SCAN (Elevator Algorithm)
- Configurable request queue, initial head position, and SCAN direction
- Service sequence and total head movement

## Run locally

1. Install [Node.js](https://nodejs.org/).
2. Download or clone this repository.
3. Open a terminal in the project folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build

```bash
npm run build
```

The production-ready files are generated in the `dist` folder.

## Tech stack
- React
- Vite
- JavaScript
- CSS
- Lucide React icons

## Note
This is an educational simulator. SCAN assumes a disk cylinder range of 0–199.
