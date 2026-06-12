import React, { useEffect, useRef } from 'react';
import p5 from 'p5';

const WaveSketch = () => {
  const sketchRef = useRef();

  useEffect(() => {
    const sketch = (p) => {
      let waveText1 = [
        "Imagine you are sitting in a biology class, topic is symbiosis. Look around you, can you see it? My teacher once told me that human society is a host organism to parasitic lifeforms, but we are too unique a species to know.",
        "She said everything that makes us human is parasitic. Now I will begin to list them: One, Thoughts. Two, Language. Three, Culture. Four, politics. Five, I think borders. Six, I can’t remember.",
        "Seven,My teacher said by listening to me, I have transmitted some parasites to you. Eight, Please be cautious, and maybe visit a doctor.",
        "Imagine you are sitting in a biology class, topic is symbiosis. Look around you, can you see it? My teacher once told me that human society is a host organism to parasitic lifeforms, but we are too unique a species to know.",
      ];

      let waveText2 = [
        "We all are coming full circle; the child birthed moments ago, old man buried centuries ago, and the life that has not breathed.The circle is indeed a weird shape. A spiral is far better, for time itself,an eloped circle.",
        "Triangles are special, even more tetrahedra. Often used to scale preferences, the pyramid without strong objection highlights how often we know little of what we know. In building a pyramid for our desires, knowledge,",
        "we erect it on a box foundation, like dogmas and memes that have become strong, sharp bones across the throats of our species. ",
        "The night is fast rolling into day, and I have given all in counting, all I stuffed into my jar has failed.  Counting was enough success; not reaching an end with the counting is a blessing.",
      ];

      p.setup = () => {
        p.createCanvas(1200, 600);
        p.textFont('Courier New', 17);
        p.textAlign(p.CENTER, p.CENTER);
      };

      p.draw = () => {
        p.background(255);

        let startX = 20;
        let endX = p.width - 20;
        let centerY = p.height / 2;
        let amplitude = 40;
        let frequency = 0.02;
        let time = p.frameCount * 0.05;
        let lineSpacing = 30;

        // Draw 4 red waves (waveText1)
        for (let line = 0; line < 4; line++) {
          p.fill(50, 0, 60, 100 + line * 50);
          for (let x = startX; x < endX; x += 5) {
            let yOffset = (line - 1.5) * lineSpacing;
            let y = centerY + yOffset + amplitude * p.sin(x * frequency + time + line * 0.5);
            let charIndex = p.floor(p.map(x, startX, endX, 0, waveText1[line].length)) % waveText1[line].length;
            p.text(waveText1[line].charAt(charIndex), x, y);
          }
        }

        // Draw 4 blue waves (waveText2)
        for (let line = 0; line < 4; line++) {
          p.fill(0, 70, 15, 100 + line * 30);
          for (let x = startX; x < endX; x += 5) {
            let yOffset = (line - 1.5) * lineSpacing;
            let y = centerY + yOffset + amplitude * p.sin(x * frequency + time + p.PI + line * 0.5);
            let charIndex = p.floor(p.map(x, startX, endX, 0, waveText2[line].length)) % waveText2[line].length;
            p.text(waveText2[line].charAt(charIndex), x, y);
          }
        }
      };

      p.keyPressed = () => {
        if (p.key === 'f' || p.key === 'F') {
          toggleFullScreen();
        }
        return false; // Prevent default browser behavior
      };

      const toggleFullScreen = () => {
        let elem = document.documentElement;

        if (!document.fullscreenElement) {
          if (elem.requestFullscreen) {
            elem.requestFullscreen();
          } else if (elem.webkitRequestFullscreen) { // Safari
            elem.webkitRequestFullscreen();
          } else if (elem.msRequestFullscreen) { // IE/Edge
            elem.msRequestFullscreen();
          }
        } else {
          if (document.exitFullscreen) {
            document.exitFullscreen();
          } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
          } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
          }
        }
      };

      p.windowResized = () => {
        if (document.fullscreenElement) {
          p.resizeCanvas(p.windowWidth, p.windowHeight);
        } else {
          p.resizeCanvas(1200, 600);
        }
      };
    };

    // Instantiate the p5 sketch, attach it to the div
    const myP5 = new p5(sketch, sketchRef.current);

    // Cleanup function: removes the sketch when navigating away to another page
    return () => {
      myP5.remove();
    };
  }, []); // Empty dependency array ensures this only runs once on mount

  return (
    <div 
      ref={sketchRef} 
      className="p5-canvas-container"
      style={{ display: 'flex', justifyContent: 'center', width: '100%', overflow: 'hidden' }}
    ></div>
  );
};

export default WaveSketch;