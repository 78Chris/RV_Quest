const fs = require('fs');
const path = require('path');

// Let's create an interactive calibration HTML page
// It displays each token with sliders or adjustable x, y, scale values so we can see the exact portrait framing.
// Better yet, let's test a baseline framing:
// In 100x100 circle (cx=50, cy=50, r=43):
// If width = 100, x = 0, y = 0
// preserveAspectRatio="xMidYMin slice" means:
// The image will fill width=100, its height will scale proportionally (e.g. 100 * 1232 / 928 = 132.7)
// And xMidYMin means it starts at top y=0 and is centered horizontally!
// Let's test what that looks like!
