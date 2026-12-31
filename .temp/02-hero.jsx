<section ws:style={css`background-color: #FBFAF8; background-image: linear-gradient(#E9E7E1 1px, transparent 1px), linear-gradient(90deg, #E9E7E1 1px, transparent 1px); background-size: 56px 56px; background-position: center top; border-bottom: 1px solid #E3E1DC;`}>
  <div ws:style={css`max-width: 1180px; margin: 0 auto; padding: 18px 28px; border-bottom: 1px solid #E3E1DC; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap;`}>
    <p ws:style={css`font-family: 'IBMPlexMono', monospace; font-size: 10px; font-weight: 500; letter-spacing: 0.16em; color: #6B7280; margin: 0; text-transform: uppercase;`}>GeomSim · MeshSim · SimModeler</p>
    <p ws:style={css`font-family: 'IBMPlexMono', monospace; font-size: 10px; font-weight: 500; letter-spacing: 0.16em; color: #6B7280; margin: 0; text-transform: uppercase;`}>EST. 1997 · 33 SBIR / STTR AWARDS · ORNL NEUTRONICS 2025</p>
  </div>
  <div ws:style={css`max-width: 1180px; margin: 0 auto; padding: 48px 28px 64px; display: grid; grid-template-columns: 7fr 5fr; gap: 40px; align-items: end; @media (max-width: 991px) { grid-template-columns: 1fr; gap: 28px; }`}>
    <div ws:style={css`display: flex; flex-direction: column; align-items: flex-start;`}>
      <p ws:style={css`font-family: 'IBMPlexMono', monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: #C2410C; margin: 0 0 22px 0; padding-bottom: 14px; border-bottom: 2px solid #C2410C;`}>Mesh generation for CAE</p>
      <h1 ws:style={css`font-family: 'IBMPlexSans', sans-serif; font-weight: 700; font-size: clamp(44px, 6vw, 72px); line-height: 0.98; letter-spacing: -0.03em; color: #14171A; margin: 0 0 26px 0;`}>Mesh the CAD your customer sends you. <span ws:style={css`font-family: 'IBMPlexSerif', Georgia, serif; font-style: italic; font-weight: 400; letter-spacing: -0.01em;`}>Not a cleaned-up copy of it.</span></h1>
      <div ws:style={css`display: flex; align-items: center; gap: 22px; flex-wrap: wrap; margin-bottom: 0;`}>
        <a href="#evaluate" ws:style={css`font-family: 'IBMPlexSans', sans-serif; font-size: 15px; font-weight: 600; color: #FBFAF8; background-color: #14171A; padding: 15px 28px; border-radius: 4px; text-decoration: none;`}>Request an Evaluation</a>
        <a href="#what" ws:style={css`font-family: 'IBMPlexMono', monospace; font-size: 13px; font-weight: 500; color: #14171A; text-decoration: none; border-bottom: 2px solid #C2410C; padding-bottom: 3px;`}>see how it works ↓</a>
      </div>
    </div>
    <div ws:style={css`border: 1px solid #E3E1DC; background-color: rgba(255,255,255,0.7); backdrop-filter: blur(2px); padding: 20px 22px; display: flex; flex-direction: column; gap: 14px;`}>
      <p ws:style={css`font-family: 'IBMPlexMono', monospace; font-size: 10px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: #6B7280; margin: 0; border-bottom: 1px solid #E3E1DC; padding-bottom: 12px;`}>Title block</p>
      <div ws:style={css`display: grid; grid-template-columns: 1fr 1fr; gap: 10px 18px; font-family: 'IBMPlexMono', monospace; font-size: 11.5px; line-height: 1.5; color: #33393F;`}>
        <span ws:style={css`color: #6B7280;`}>KERNEL</span><span>ACIS · Parasolid · Granite · NX · Pro/TOOLKIT · OpenCASCADE</span>
        <span ws:style={css`color: #6B7280;`}>MESH</span><span>hex-dominant · cut cells · prism layers to 106:1</span>
        <span ws:style={css`color: #6B7280;`}>PARALLEL</span><span>MPI + threads · multi-billion-node clusters</span>
        <span ws:style={css`color: #6B7280;`}>OUTPUT</span><span>run-ready decks for your solver, incl. OpenFOAM</span>
      </div>
      <p ws:style={css`font-family: 'IBMPlexSans', sans-serif; font-size: 13px; line-height: 1.55; color: #4A5560; margin: 0; border-top: 1px solid #E3E1DC; padding-top: 12px;`}>Simmetrix builds the meshing libraries and preprocessors that read your CAD directly — no translation step, no repair queue, no translation errors. Same libraries power your OEM product, or sit on the desktop inside SimModeler.</p>
    </div>
  </div>
  <div ws:style={css`border-top: 1px solid #E3E1DC; background-color: #11181F;`}>
    <div ws:style={css`max-width: 1180px; margin: 0 auto; padding: 24px 28px;`}>
      <HtmlEmbed code="<pre id='simcon-out' aria-label='Replayed mesh log: 9,357 parts read, two meshes of 4.86 and 3.92 million elements generated in 10 to 15 minutes' style='margin:0;font-family:IBMPlexMono,Menlo,monospace;font-size:12.5px;line-height:1.85;color:#D7DEE8;white-space:pre-wrap;overflow-x:auto;width:100%;min-height:300px'></pre><script>(function(){var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;var lines=['$ geomsim --in bracket_assy.step --cad acis','  9,357 parts read · bodies 3 · faces 41 · 0 repair actions','$ meshsim --blas 5 --yplus 1 --min-angle 18','  surface 214,502 tris · volume 4,862,114 cells · max aspect 106:1','  0 invalid cells · skewness max 0.94 · 14m 32s','$ export --to openfoam .','  polyMesh written · 4,862,114 cells · run-ready'];var out=document.getElementById('simcon-out');if(!out){return}var i=0,j=0,buf='';function tick(){if(i>=lines.length){setTimeout(function(){i=0;j=0;buf='';out.textContent='';tick()},2600);return}var s=lines[i];if(j<=s.length){out.textContent=buf+s.slice(0,j)+'▌';j+=1;setTimeout(tick,8+Math.random()*11)}else{buf+=s+'\n';out.textContent=buf;i++;j=0;setTimeout(tick,i===1?260:120)}}tick();})();</script>" clientOnly={true} />
    </div>
  </div>
</section>
