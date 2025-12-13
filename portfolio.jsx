import React, { useState, useEffect, useRef } from 'react';
import { User, Code, Briefcase, FolderGit2, Mail, ChevronDown, Github, Linkedin, Terminal, Database, Brain, Cpu, FileText, Menu, X } from 'lucide-react';

/* Custom Hook for the Neural Network Canvas Background */
const useNeuralBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    
    // Configuration
    // Reduce particle count on mobile for performance
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 30 : 60;
    const connectionDistance = 150;
    const mouseDistance = 200;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.size = Math.random() * 2 + 1;
      }

      update(mouse) {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse interaction (repel)
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouseDistance) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const force = (mouseDistance - distance) / mouseDistance;
          const directionX = forceDirectionX * force * this.size;
          const directionY = forceDirectionY * force * this.size;

          this.x -= directionX;
          this.y -= directionY;
        }
      }

      draw() {
        ctx.fillStyle = 'rgba(6, 182, 212, 0.5)'; // Cyan-500
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    let mouse = { x: null, y: null };
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach((particle, index) => {
        particle.update(mouse);
        particle.draw();

        // Connect particles
        for (let j = index; j < particles.length; j++) {
          const dx = particles[index].x - particles[j].x;
          const dy = particles[index].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(6, 182, 212, ${1 - distance / connectionDistance})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[index].x, particles[index].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(animate);
    };

    resize();
    init();
    animate();
    window.addEventListener('resize', () => {
      resize();
      init();
    });

    return () => window.removeEventListener('resize', resize);
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none bg-slate-950" />;
};

/* Hologram Hero Component (Three.js Powered) */
const HologramHero = () => {
  const [isActive, setIsActive] = useState(false);
  const mountRef = useRef(null);
  const [isThreeLoaded, setIsThreeLoaded] = useState(false);

  // Auto-cycle effect
  useEffect(() => {
    const initialTimer = setTimeout(() => setIsActive(true), 500);
    return () => clearTimeout(initialTimer);
  }, []);

  useEffect(() => {
    let revertTimer;
    if (isActive) {
      revertTimer = setTimeout(() => setIsActive(false), 5000);
    }
    return () => clearTimeout(revertTimer);
  }, [isActive]);

  // Load Three.js safely
  useEffect(() => {
    if (window.THREE) {
      setIsThreeLoaded(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => setIsThreeLoaded(true);
    document.body.appendChild(script);
  }, []);

  // Initialize Scene when Active
  useEffect(() => {
    if (!isActive || !isThreeLoaded || !mountRef.current) return;

    const THREE = window.THREE;
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;
    
    // Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 25;
    camera.position.y = 0; 

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Create Dynamic Text Texture
    const createTextTexture = (text, subtext) => {
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.shadowColor = '#06b6d4';
      ctx.shadowBlur = 25;
      ctx.font = 'bold 120px "Courier New", monospace';
      ctx.fillStyle = '#ccfbf1';
      ctx.textAlign = 'center';
      ctx.fillText(text, canvas.width / 2, canvas.height / 2 - 20);
      ctx.font = '60px "Courier New", monospace';
      ctx.fillStyle = '#22d3ee';
      ctx.shadowBlur = 15;
      ctx.fillText(subtext, canvas.width / 2, canvas.height / 2 + 80);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      for(let i = 0; i < canvas.height; i+=4) {
        ctx.fillRect(0, i, canvas.width, 2);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const geometry = new THREE.PlaneGeometry(16, 8);
    const texture = createTextTexture("PARAMVEER", "SINGH");
    const material = new THREE.MeshBasicMaterial({ 
      map: texture, 
      transparent: true, 
      opacity: 0, 
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const hologram = new THREE.Mesh(geometry, material);
    hologram.position.y = -2;
    scene.add(hologram);

    const baseGeo = new THREE.ConeGeometry(1, 2, 8, 1, false);
    const baseMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true, transparent: true, opacity: 0.8 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = 9; 
    base.rotation.x = Math.PI; 
    scene.add(base);

    const beamGeo = new THREE.CylinderGeometry(0.1, 7, 14, 32, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.1, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.y = 2; 
    scene.add(beam);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (event) => {
        if (!mountRef.current) return;
        const rect = mountRef.current.getBoundingClientRect();
        mouseX = (event.clientX - rect.left) / width - 0.5;
        mouseY = (event.clientY - rect.top) / height - 0.5;
    };
    mountRef.current.addEventListener('mousemove', onMouseMove);

    // Responsive Resize Logic
    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let time = 0;
    let animationFrameId;
    let revealProgress = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      time += 0.05;

      if (revealProgress < 1) {
        revealProgress += 0.02;
        const ease = 1 - (1 - revealProgress) * (1 - revealProgress);
        hologram.scale.y = 0.01 + (0.99 * ease);
        hologram.material.opacity = ease * 0.9;
      }

      hologram.position.y = -2 + Math.sin(time * 0.5) * 0.3;
      hologram.rotation.y = mouseX * 0.3;
      hologram.rotation.x = mouseY * 0.1;
      
      beam.rotation.y += 0.002;
      base.rotation.y -= 0.01;

      if (Math.random() > 0.96) {
        hologram.material.opacity = (0.7 + Math.random() * 0.3) * revealProgress;
        beam.material.opacity = 0.15;
      } else {
        hologram.material.opacity = 0.9 * revealProgress;
        beam.material.opacity = 0.08;
      }

      renderer.render(scene, camera);
    };
    animate();

    const mountNode = mountRef.current;

    return () => {
       cancelAnimationFrame(animationFrameId);
       window.removeEventListener('resize', handleResize);
       if (mountNode) {
         mountNode.removeEventListener('mousemove', onMouseMove);
         if (mountNode.contains(renderer.domElement)) {
            mountNode.removeChild(renderer.domElement);
         }
       }
       geometry.dispose();
       material.dispose();
       texture.dispose();
       baseGeo.dispose();
       baseMat.dispose();
       beamGeo.dispose();
       beamMat.dispose();
       renderer.dispose();
    };
  }, [isActive, isThreeLoaded]);

  return (
    <div className="relative w-full md:w-[400px] h-[300px] flex items-center justify-center perspective-1000">
      {!isActive ? (
        <div className="z-10 animate-in fade-in zoom-in duration-500">
          <button
            onClick={() => setIsActive(true)}
            className="group relative px-8 py-4 bg-slate-900/80 backdrop-blur-md border border-cyan-500/50 rounded-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]"
          >
             <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-50 pointer-events-none"></div>
             <div className="relative z-10 flex flex-col items-center gap-1">
                <span className="font-mono text-cyan-300 text-xs tracking-[0.2em] group-hover:text-white transition-colors">INITIALIZE_ID</span>
                <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 filter drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">
                  WHO I AM
                </span>
             </div>
             <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-500"></div>
             <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-500"></div>
             <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-500"></div>
             <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-500"></div>
          </button>
        </div>
      ) : (
        <div 
          ref={mountRef} 
          className="w-full h-full relative animate-in fade-in duration-1000 cursor-move"
        >
           {!isThreeLoaded && (
              <div className="absolute inset-0 flex items-center justify-center text-cyan-500 font-mono animate-pulse">
                 Loading Matrix...
              </div>
           )}
           <button 
             onClick={() => setIsActive(false)}
             className="absolute bottom-4 left-1/2 -translate-x-1/2 text-cyan-500/30 hover:text-cyan-400 text-[10px] font-mono tracking-[0.3em] transition-colors z-20 cursor-pointer"
           >
              CLOSE_PROJECTION
           </button>
        </div>
      )}
    </div>
  );
};

/* Retro Academic Panel Component */
const AcademicPanel = () => {
  const [activeTab, setActiveTab] = useState('btech');
  const [isExpanded, setIsExpanded] = useState({ sem1: false, sem2: false });

  const toggleSem = (sem) => {
    setIsExpanded(prev => ({ ...prev, [sem]: !prev[sem] }));
  };

  return (
    <div className="h-full min-h-[400px] w-full bg-slate-950 rounded-xl border border-slate-800/60 overflow-hidden flex flex-col md:flex-row shadow-2xl backdrop-blur-sm relative group font-mono">
      {/* "Screen" Glow Effect */}
      <div className="absolute inset-0 pointer-events-none bg-cyan-500/5 mix-blend-overlay opacity-50 group-hover:opacity-100 transition-opacity"></div>
      
      {/* Sidebar - Mobile Stacked */}
      <div className="w-full md:w-1/3 border-b md:border-b-0 md:border-r border-slate-800 bg-slate-900/50 flex flex-col">
          {/* Window Header (In Sidebar for mobile layout simplicity) */}
           <div className="px-4 py-3 flex items-center gap-2 border-b border-slate-800 bg-slate-900/80">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
              </div>
              <div className="text-[10px] text-slate-500 font-mono ml-2 truncate">user@portfolio:~/academic</div>
           </div>

           <div className="p-4 flex flex-col gap-2 overflow-x-auto">
             <div className="text-xs text-slate-500 mb-2 uppercase tracking-wider hidden md:block">Directory</div>
             <div className="flex md:flex-col gap-2">
                {[
                  { id: 'class10', label: 'class_10.log', icon: FileText },
                  { id: 'class12', label: 'class_12.log', icon: FileText },
                  { id: 'btech', label: 'btech_repo', icon: FolderGit2 } 
                ].map(item => (
                  <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center gap-2 w-full text-left px-3 py-2 rounded transition-all text-xs md:text-sm whitespace-nowrap ${activeTab === item.id ? 'bg-cyan-900/30 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:bg-slate-800'}`}
                  >
                      <item.icon size={14} />
                      <span className="md:truncate">{item.label}</span>
                  </button>
                ))}
             </div>
           </div>
      </div>

      {/* Display Screen */}
      <div className="flex-1 p-6 relative overflow-y-auto min-h-[300px]">
           {/* Scanline overlay */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 pointer-events-none bg-[length:100%_4px,3px_100%] opacity-20"></div>
           
           <div className="relative z-20">
              {activeTab === 'class10' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="text-cyan-400 mb-2 border-b border-cyan-500/30 pb-2 inline-block">
                    $ cat class_10.log
                  </div>
                  <div className="grid gap-3 text-slate-300">
                    <div className="flex justify-between">
                      <span>Board:</span> <span className="text-white">CBSE</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Year:</span> <span className="text-white">2021</span>
                    </div>
                     <div className="flex justify-between items-center bg-slate-800/50 p-2 rounded border-l-2 border-green-500">
                      <span>CGPA:</span> <span className="text-green-400 font-bold">10.0</span>
                    </div>
                    <p className="text-slate-500 italic mt-2 text-xs">// Outstanding performance in Mathematics and Science.</p>
                  </div>
                </div>
              )}
              
              {activeTab === 'class12' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                   <div className="text-cyan-400 mb-2 border-b border-cyan-500/30 pb-2 inline-block">
                    $ cat class_12.log
                  </div>
                   <div className="grid gap-3 text-slate-300">
                    <div className="flex justify-between">
                      <span>Stream:</span> <span className="text-white">Non-Medical (PCM)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Year:</span> <span className="text-white">2023</span>
                    </div>
                     <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                      <div className="flex justify-between mb-1 text-xs">
                          <span>Physics</span> <span className="text-yellow-400">95%</span>
                      </div>
                      <div className="flex justify-between mb-1 text-xs">
                          <span>Maths</span> <span className="text-yellow-400">98%</span>
                      </div>
                       <div className="h-1 w-full bg-slate-700 rounded-full mt-2 overflow-hidden">
                          <div className="h-full bg-cyan-500 w-[96%]"></div>
                       </div>
                       <div className="text-right text-xs text-cyan-400 mt-1">Total: 96.2%</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'btech' && (
                 <div className="space-y-4 animate-in fade-in duration-300">
                   <div className="text-cyan-400 mb-2 border-b border-cyan-500/30 pb-2 inline-block">
                    $ ./view_grades.sh
                  </div>
                  
                  {/* Semester 1 */}
                  <div className="border border-slate-700 rounded bg-slate-900/30 overflow-hidden mb-3">
                    <button 
                        onClick={() => toggleSem('sem1')}
                        className="w-full flex items-center justify-between p-3 hover:bg-slate-800 transition-colors"
                    >
                        <span className="flex items-center gap-2 text-xs"><FolderGit2 size={14} className="text-blue-400"/> Semester_01</span>
                        <ChevronDown size={14} className={`transform transition-transform text-slate-500 ${isExpanded.sem1 ? 'rotate-180' : ''}`} />
                    </button>
                    {isExpanded.sem1 && (
                        <div className="p-3 border-t border-slate-800 bg-slate-950/50 text-xs space-y-2">
                            <div className="flex justify-between text-slate-400"><span>Data Structures</span><span className="text-green-400">A+</span></div>
                            <div className="flex justify-between text-slate-400"><span>Calculus</span><span className="text-green-400">O</span></div>
                            <div className="mt-2 pt-2 border-t border-slate-800 flex justify-between font-bold text-cyan-400">
                                <span>SGPA:</span> <span>8.8</span>
                            </div>
                        </div>
                    )}
                  </div>

                   {/* Semester 2 */}
                   <div className="border border-slate-700 rounded bg-slate-900/30 overflow-hidden">
                    <button 
                        onClick={() => toggleSem('sem2')}
                        className="w-full flex items-center justify-between p-3 hover:bg-slate-800 transition-colors"
                    >
                        <span className="flex items-center gap-2 text-xs"><FolderGit2 size={14} className="text-blue-400"/> Semester_02</span>
                        <ChevronDown size={14} className={`transform transition-transform text-slate-500 ${isExpanded.sem2 ? 'rotate-180' : ''}`} />
                    </button>
                    {isExpanded.sem2 && (
                        <div className="p-3 border-t border-slate-800 bg-slate-950/50 text-xs space-y-2">
                             <div className="flex justify-between text-slate-400"><span>OOP (C++)</span><span className="text-green-400">O</span></div>
                            <div className="flex justify-between text-slate-400"><span>Digital Logic</span><span className="text-green-400">A+</span></div>
                            <div className="mt-2 pt-2 border-t border-slate-800 flex justify-between font-bold text-cyan-400">
                                <span>SGPA:</span> <span>9.1</span>
                            </div>
                        </div>
                    )}
                  </div>
                  <div className="text-xs text-yellow-500 mt-2 animate-pulse">_ Awaiting Semester 3 results...</div>
                 </div>
              )}
           </div>
      </div>
    </div>
  );
};

/* Cursor Follower Component */
const CursorFollower = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    let mouseX = -100, mouseY = -100;
    let posX = -100, posY = -100;

    const updateMouse = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const updateFollower = () => {
      posX += (mouseX - posX) / 8;
      posY += (mouseY - posY) / 8;
      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${posX}px, ${posY}px, 0)`; 
      }
      requestAnimationFrame(updateFollower);
    };

    window.addEventListener('mousemove', updateMouse);
    const frameId = requestAnimationFrame(updateFollower);

    return () => {
      window.removeEventListener('mousemove', updateMouse);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="fixed top-0 left-0 w-3 h-3 bg-cyan-400 rounded-full pointer-events-none z-[9999] -ml-1.5 -mt-1.5 hidden md:block mix-blend-screen shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
      <div ref={followerRef} className="fixed top-0 left-0 w-10 h-10 border border-cyan-500/40 rounded-full pointer-events-none z-[9998] -ml-5 -mt-5 hidden md:block backdrop-blur-[1px] shadow-[0_0_15px_rgba(6,182,212,0.15)]" />
      <style>{`@media (min-width: 768px) { body, a, button { cursor: none; } }`}</style>
    </>
  );
};

/* 3D Tilt Card Component */
const TiltCard = ({ children, className }) => {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const card = ref.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10; 
    const rotateY = ((x - centerX) / centerX) * 10;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }
  };

  return (
    <div 
      ref={ref} 
      className={`transition-transform duration-200 ease-out transform-style-3d ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};

/* Reveal on Scroll Component */
const RevealOnScroll = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
      {children}
    </div>
  );
};

/* Typewriter Effect Component */
const Typewriter = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  
  const phrases = ["Future Data Scientist", "Data Storyteller", "Tech Innovator", "Problem Solver"];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % phrases.length;
      const fullText = phrases[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000); 
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
      {text}
      <span className="text-slate-200 animate-pulse ml-1">|</span>
    </span>
  );
};

/* Main App Component */
export default function App() {
  const CanvasBackground = useNeuralBackground();
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMobileMenuOpen(false); // Close menu on click
    }
  };

  return (
    <div className="min-h-screen text-slate-200 font-sans selection:bg-cyan-500 selection:text-white overflow-x-hidden">
      <CursorFollower />
      {CanvasBackground}
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-slate-950/50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 cursor-pointer" onClick={() => scrollTo('home')}>
            PORTFOLIO<span className="text-cyan-400">.</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            {['About', 'Skills', 'Academic', 'Experience', 'Projects', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`hover:text-cyan-400 transition-colors ${activeSection === item.toLowerCase() ? 'text-cyan-400' : 'text-slate-400'}`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-300 hover:text-cyan-400">
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-950 border-b border-slate-800 p-4 flex flex-col gap-4 animate-in slide-in-from-top-2 duration-200 shadow-2xl">
            {['About', 'Skills', 'Academic', 'Experience', 'Projects', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`text-left py-2 px-4 rounded-lg ${activeSection === item.toLowerCase() ? 'bg-cyan-900/30 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:bg-slate-900'}`}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative px-4 md:px-6 pt-20 md:pt-0">
        <div className="text-center z-10 max-w-7xl w-full flex flex-col items-center">
          
          {/* 1. System Online Badge */}
           <div className="mb-8 md:mb-12 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-slate-900/50 backdrop-blur-md text-cyan-400 text-sm font-mono shadow-[0_0_15px_rgba(6,182,212,0.2)] animate-pulse">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
            System Online
          </div>

          {/* 2. Split Layout */}
          <div className="w-full flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
              
              {/* Left Side: Interactive Hologram Button */}
              <div className="flex-1 flex justify-center md:justify-end order-2 md:order-1 w-full">
                 <HologramHero />
              </div>

              {/* Right Side: Typewriter & Intro */}
              <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left order-1 md:order-2 w-full">
                 <span className="block text-cyan-200/60 text-base md:text-xl font-mono mb-4 md:mb-8 tracking-widest uppercase">
                  &lt; Hello, I am /&gt;
                </span>
                
                <div className="text-3xl md:text-6xl font-bold h-16 md:h-24 mb-6 md:mb-10 w-full">
                  <Typewriter />
                </div>
                
                <p className="text-lg md:text-xl text-slate-400 max-w-lg leading-relaxed px-4 md:px-0">
                  Turning raw data into meaningful insights. Pursuing B.Tech CSE in Data Science.
                </p>
              </div>

          </div>

          {/* 3. Actions */}
          <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-6 mt-12 md:mt-16 w-full px-8 md:px-0">
            <button 
              onClick={() => scrollTo('about')}
              className="group relative px-8 py-3 bg-cyan-600 overflow-hidden rounded-full font-semibold text-white shadow-lg shadow-cyan-500/30 transition-all hover:scale-105 hover:shadow-cyan-400/50 w-full md:w-auto"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Explore My World 
                <ChevronDown className="w-4 h-4 -rotate-90 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button 
              onClick={() => scrollTo('contact')}
              className="px-8 py-3 border border-slate-600 hover:border-cyan-400 hover:text-cyan-400 rounded-full font-semibold transition-all backdrop-blur-sm bg-slate-900/30 w-full md:w-auto"
            >
              Contact Me
            </button>
          </div>
        </div>
        
        {/* Scroll Indicator (Hidden on small mobile screens to save space) */}
        <div className="hidden md:block absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer opacity-50 hover:opacity-100 transition-opacity" onClick={() => scrollTo('about')}>
          <ChevronDown className="w-8 h-8 text-slate-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-5xl font-bold mb-12 md:mb-16 text-center">
              <span className="border-b-4 border-cyan-500 pb-2">About Me</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <TiltCard className="bg-slate-900/50 p-6 md:p-8 rounded-2xl border border-slate-700 backdrop-blur-sm shadow-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <User className="w-8 h-8 text-cyan-400" />
                  <h3 className="text-xl md:text-2xl font-semibold">Who Am I?</h3>
                </div>
                <p className="text-slate-300 leading-relaxed mb-6 text-sm md:text-base">
                  I am a passionate technology enthusiast currently pursuing my 
                  <span className="text-cyan-400 font-bold"> B.Tech in Computer Science Engineering (Data Science)</span>. 
                  My journey is defined by a curiosity to understand how data shapes our world and a drive to build 
                  intelligent systems that solve real-world problems.
                </p>
                <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                  I thrive in environments that challenge my analytical skills and creativity. 
                  When I'm not coding, I'm exploring the latest trends in AI and Machine Learning.
                </p>
              </TiltCard>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Brain, label: "Problem Solver", desc: "Analytical thinking" },
                  { icon: Code, label: "Developer", desc: "Clean & Efficient" },
                  { icon: Database, label: "Data Analyst", desc: "Insight driven" },
                  { icon: Cpu, label: "Tech Enthusiast", desc: "Always learning" }
                ].map((item, idx) => (
                  <div key={idx} className="bg-slate-800/30 p-4 md:p-6 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-colors">
                    <item.icon className="w-6 h-6 md:w-8 md:h-8 text-cyan-400 mb-3" />
                    <h4 className="font-bold text-base md:text-lg text-slate-200">{item.label}</h4>
                    <p className="text-xs md:text-sm text-slate-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 md:py-24 px-6 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-5xl font-bold mb-12 md:mb-16 text-center">
              <span className="border-b-4 border-cyan-500 pb-2">Technical Arsenal</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
                { title: "Languages", skills: ["Python", "C++", "JavaScript", "SQL", "Java"] },
                { title: "Data Science", skills: ["Pandas", "NumPy", "Matplotlib", "Scikit-Learn", "TensorFlow Basics"] },
                { title: "Tools & Web", skills: ["Git/GitHub", "VS Code", "HTML5/CSS3", "React Basics", "Jupyter Notebooks"] }
              ].map((category, idx) => (
                <TiltCard key={idx} className="bg-slate-950 p-6 md:p-8 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all group">
                  <h3 className="text-xl md:text-2xl font-bold mb-6 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="px-3 py-1 bg-slate-800 rounded-full text-xs md:text-sm text-slate-300 border border-slate-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Academic Progress Section */}
      <section id="academic" className="py-16 md:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-5xl font-bold mb-12 md:mb-16 text-center">
              <span className="border-b-4 border-cyan-500 pb-2">Academic Timeline</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-start">
                {/* Left Column: Timeline */}
                <div className="space-y-12">
                  {[
                    { year: "Current", title: "B.Tech CSE (Data Science)", desc: "Specializing in Data Structures, Algorithms, and Machine Learning concepts.", status: "In Progress" },
                    { year: "2023", title: "Higher Secondary", desc: "Completed with focus on Physics, Chemistry, and Mathematics.", status: "Completed" },
                    { year: "2021", title: "Secondary School", desc: "Foundation in Computer Applications and Sciences.", status: "Completed" }
                  ].map((item, idx) => (
                    <div key={idx} className="relative pl-10 border-l-2 border-slate-800">
                      <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full ${item.status === 'In Progress' ? 'bg-cyan-500 animate-pulse' : 'bg-slate-600'}`}></div>
                      <div className="mb-2 flex items-center gap-3">
                        <span className="text-cyan-400 font-mono text-xs md:text-sm border border-cyan-900 bg-cyan-900/20 px-2 py-0.5 rounded">
                          {item.year}
                        </span>
                        <span className={`text-[10px] md:text-xs px-2 py-0.5 rounded-full ${item.status === 'In Progress' ? 'bg-green-900 text-green-300' : 'bg-slate-800 text-slate-400'}`}>
                          {item.status}
                        </span>
                      </div>
                      <h3 className="text-lg md:text-xl font-bold text-slate-200">{item.title}</h3>
                      <p className="text-sm md:text-base text-slate-400 mt-2">{item.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Right Column: Retro Terminal Panel */}
                <div className="mt-8 md:mt-0 w-full">
                    <AcademicPanel />
                </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Experience & Projects (Locked State) */}
      <section id="experience" className="py-16 md:py-24 px-6 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <RevealOnScroll>
            <div className="grid md:grid-cols-2 gap-12">
              {/* Experience Column */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <Briefcase className="w-8 h-8 text-cyan-400" />
                  <h2 className="text-2xl md:text-3xl font-bold">Experience</h2>
                </div>
                <TiltCard className="relative group overflow-hidden rounded-2xl bg-slate-950 border border-slate-800 aspect-video flex flex-col items-center justify-center p-8 text-center shadow-2xl">
                  <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 border border-cyan-500/30">
                      <Terminal className="w-8 h-8 text-cyan-400 animate-pulse" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Loading Career...</h3>
                    <p className="text-slate-400 text-sm md:text-base">Professional milestones coming soon.</p>
                  </div>
                  <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-cyan-500 to-purple-600 blur-2xl transform scale-150"></div>
                </TiltCard>
              </div>

              {/* Projects Column */}
              <div id="projects">
                <div className="flex items-center gap-3 mb-8">
                  <FolderGit2 className="w-8 h-8 text-cyan-400" />
                  <h2 className="text-2xl md:text-3xl font-bold">Projects</h2>
                </div>
                <TiltCard className="relative group overflow-hidden rounded-2xl bg-slate-950 border border-slate-800 aspect-video flex flex-col items-center justify-center p-8 text-center shadow-2xl">
                   <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 border border-cyan-500/30">
                      <Code className="w-8 h-8 text-cyan-400 animate-pulse" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Compiling...</h3>
                    <p className="text-slate-400 text-sm md:text-base">Innovative projects are in the pipeline.</p>
                  </div>
                  <div className="absolute inset-0 opacity-20 bg-gradient-to-bl from-blue-500 to-pink-600 blur-2xl transform scale-150"></div>
                </TiltCard>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 px-6 pb-32">
        <div className="max-w-4xl mx-auto text-center">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              <span className="border-b-4 border-cyan-500 pb-2">Get In Touch</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-400 mb-12">
              Interested in collaboration or just want to say hi? My inbox is always open.
            </p>

            <TiltCard className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 md:p-10 rounded-3xl border border-slate-800 inline-block shadow-2xl w-full md:w-auto">
              <div className="flex flex-col md:flex-row gap-4 md:gap-8 justify-center items-center">
                <a href="mailto:paramveersingpanesar28@gmail.com" className="flex items-center gap-3 px-6 py-4 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all border border-slate-700 hover:border-cyan-500 group w-full md:w-auto justify-center">
                  <Mail className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">Email Me</span>
                </a>
                <a href="https://www.linkedin.com/in/paramveer-singh-169b1034b" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-4 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all border border-slate-700 hover:border-cyan-500 group w-full md:w-auto justify-center">
                  <Linkedin className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">LinkedIn</span>
                </a>
                <a href="https://github.com/gitcoderuser1230" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-4 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all border border-slate-700 hover:border-cyan-500 group w-full md:w-auto justify-center">
                  <Github className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">GitHub</span>
                </a>
              </div>
            </TiltCard>
          </RevealOnScroll>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-600 border-t border-slate-900 bg-slate-950 relative z-10 text-sm md:text-base">
        <p>&copy; {new Date().getFullYear()} Future Data Scientist. Built with React & Neural Networks.</p>
      </footer>

      {/* Global CSS for Animations */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #0f172a;
        }
        ::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #06b6d4;
        }
      `}</style>
    </div>
  );
}