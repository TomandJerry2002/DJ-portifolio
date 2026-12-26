// Generated from "Benji Beats.dc.html": the markup. Every value comes from renderVals() in App.jsx.
import React from 'react';
import './pseudo.css';

export default function View(v) {
  return (
    <>
    <div ref={v.rootRef} onClick={v.onRootClick} style={{"fontFamily": "var(--f-body)", "background": "var(--ink)", "color": "var(--paper)", "position": "relative", "overflowX": "clip"}}>
      <a className="dc1" href="#main" data-skip="" style={{"position": "fixed", "left": "12px", "top": "-60px", "zIndex": "110", "padding": "12px 16px", "background": "#E1301C", "color": "#0A0A0A", "fontFamily": "var(--f-mono)", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "transition": "top .2s"}}>
        {"Skip to content"}
      </a>
      <div data-bb="progress" aria-hidden="true" style={{"position": "fixed", "top": "0", "left": "0", "right": "0", "height": "2px", "zIndex": "92", "background": "var(--signal)", "boxShadow": "0 0 10px var(--signal-hot)", "transformOrigin": "0 50%", "transform": "scaleX(0)", "pointerEvents": "none"}} />
      <div data-bb="thread" aria-hidden="true" style={{"position": "fixed", "left": "clamp(8px,1.3vw,20px)", "top": "0", "bottom": "0", "width": "1px", "zIndex": "80", "pointerEvents": "none", "opacity": "0"}}>
        <span style={{"position": "absolute", "inset": "0", "background": "rgba(242,242,242,.07)"}} />
        <span data-bb="threadFill" style={{"position": "absolute", "left": "0", "top": "0", "width": "1px", "height": "100%", "background": "linear-gradient(180deg,rgba(225,48,28,.15),#E1301C 40%,#FF4128)", "transformOrigin": "50% 0", "transform": "scaleY(0)"}} />
        <span data-bb="threadHead" style={{"position": "absolute", "left": "-3px", "top": "0", "width": "7px", "height": "7px", "marginTop": "-3px", "borderRadius": "50%", "background": "#FF4128", "boxShadow": "0 0 12px rgba(255,65,40,.9)"}} />
        <span data-bb="threadLabel" style={{"position": "absolute", "left": "10px", "top": "0", "whiteSpace": "nowrap", "writingMode": "vertical-rl", "transform": "rotate(180deg)", "fontFamily": "var(--f-mono)", "fontSize": "10px", "letterSpacing": ".22em", "textTransform": "uppercase", "color": "#8C8C8C"}} />
      </div>
      <nav data-bb="nav" style={{"position": "fixed", "top": "0", "left": "0", "right": "0", "zIndex": "90", "opacity": "0", "background": "linear-gradient(180deg,rgba(10,10,10,.85),rgba(10,10,10,0))"}}>
        <div style={{"maxWidth": "var(--max)", "margin": "0 auto", "padding": "clamp(14px,2.4vh,24px) var(--gutter)", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "24px"}}>
          <a data-bb="logo" href="#top" aria-label="Back to top" style={{"fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(14px,1.3vw,17px)", "letterSpacing": "-.02em", "textShadow": "var(--rgb)"}}>
            {v.stageName}
          </a>
          <span aria-hidden="true" style={{"width": "clamp(48px,7vh,64px)"}} />
        </div>
      </nav>
      {(v.menuOpen) ? (
        <>
          <div data-bb="menu" role="dialog" aria-modal="true" aria-label="Menu" style={{"position": "fixed", "inset": "0", "zIndex": "89", "background": "var(--ink)", "display": "grid", "gridTemplateRows": "1fr auto", "padding": "96px var(--gutter) 36px"}}>
            <div style={{"display": "grid", "alignContent": "center", "gap": "6px"}}>
              {(v.navLinks || []).map((n, $index) => (
                <React.Fragment key={$index}>
                  <a data-bb="mlink" href={n?.href} style={{"display": "flex", "alignItems": "baseline", "gap": "16px", "padding": "8px 0", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(34px,11vw,64px)", "lineHeight": "1", "letterSpacing": "-.04em", "textTransform": "uppercase", "color": n?.color, "textShadow": "var(--rgb)"}}>
                    {" "}{n?.label}{" "}
                  </a>
                </React.Fragment>
              ))}
            </div>
            <div data-bb="mlink" style={{"display": "flex", "flexWrap": "wrap", "gap": "8px 20px", "fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase", "borderTop": "1px solid var(--line)", "paddingTop": "20px"}}>
              {(v.socials || []).map((s, $index) => (
                <React.Fragment key={$index}>
                  <a href={s?.url} target="_blank" rel="noopener" style={{"display": "flex", "alignItems": "center", "minHeight": "44px"}}>
                    {s?.label}{" \u2197"}
                  </a>
                </React.Fragment>
              ))}
            </div>
          </div>
        </>
      ) : null}
      <div data-bb="siteBg" aria-hidden="true" style={{"position": "fixed", "inset": "0", "zIndex": "0", "pointerEvents": "none", "overflow": "hidden", "background": "#0A0A0A"}}>
        <img src={v.siteBg?.image} alt="" decoding="async" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": v.siteBg?.pos, "filter": "grayscale(1) contrast(1.1) brightness(.8)"}} />
        <span style={{"position": "absolute", "inset": "0", "background": "radial-gradient(ellipse 80% 70% at 55% 40%,rgba(10,10,10,0) 0%,rgba(10,10,10,.55) 100%)"}} />
      </div>
      <main id="main" tabIndex="-1" style={{"outline": "none", "position": "relative", "zIndex": "1"}}>
        <section id="top" data-bb="hero" data-screen-label="01 Hero" style={{"position": "relative", "height": v.heroH, "background": "var(--ink)"}}>
          <div style={{"position": "sticky", "top": "0", "height": "100svh", "overflow": "hidden"}}>
            <div data-bb="screen" style={{"position": "absolute", "inset": "0", "overflow": "hidden", "background": "var(--ink)", "clipPath": "inset(50% 50% 50% 50%)", "willChange": "clip-path"}}>
              <div data-bb="photo" style={{"position": "absolute", "inset": "0", "opacity": "0", "transformOrigin": "47% 26%", "willChange": "transform,opacity"}}>
                {(v.heroGL) ? (
                  <>
                    <canvas data-bb="herogl" role="img" aria-label={v.heroAlt} style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "display": "block"}} />
                  </>
                ) : null}
                {(v.heroDom) ? (
                  <>
                    {(v.strips || []).map((s, $index) => (
                      <React.Fragment key={$index}>
                        <div data-bb="strip" style={{"position": "absolute", "inset": "-2% -6%", "clipPath": s?.clip, "willChange": "transform"}}>
                          <img src={v.heroImage} alt="" style={{"width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "45% 32%", "filter": "grayscale(1) contrast(1.3) brightness(.82)", "display": "block"}} />
                        </div>
                      </React.Fragment>
                    ))}
                    <div data-bb="ghost" style={{"position": "absolute", "inset": "-2% -6%", "background": "var(--signal)", "mixBlendMode": "screen", "opacity": "0", "willChange": "transform,opacity"}}>
                      <img src={v.heroImage} alt="" style={{"width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "45% 32%", "filter": "grayscale(1) contrast(1.6)", "mixBlendMode": "multiply", "display": "block"}} />
                    </div>
                  </>
                ) : null}
                {(v.hasVideo) ? (
                  <>
                    <video src={v.heroVideo} autoPlay={true} muted={true} loop={true} playsInline={true} style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "filter": "grayscale(1) contrast(1.3) brightness(.82)"}} />
                  </>
                ) : null}
                <div style={{"position": "absolute", "inset": "0", "background": "linear-gradient(180deg,rgba(10,10,10,.35) 0%,rgba(10,10,10,0) 30%,rgba(10,10,10,.25) 55%,rgba(10,10,10,.92) 100%)"}} />
              </div>
              <div data-bb="static" style={{"position": "absolute", "inset": "-50%", "opacity": "0", "mixBlendMode": "screen", "backgroundImage": "url(&quot", "data": "image/svg+xml", "utf8,<svg xmlns='http": "//www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>&quot;)"}} />
              <canvas data-bb="wave" aria-hidden="true" style={{"display": "none", "position": "absolute", "left": "0", "right": "0", "top": "34%", "width": "100%", "height": "32%", "opacity": "0", "mixBlendMode": "screen", "pointerEvents": "none"}} />
              <div data-bb="portal" aria-hidden="true" style={{"position": "absolute", "inset": "0", "overflow": "hidden", "opacity": "0", "background": "#FFFFFF", "WebkitMaskRepeat": "no-repeat", "maskRepeat": "no-repeat", "WebkitMaskSize": "0 0", "maskSize": "0 0", "pointerEvents": "none"}}>
                <div data-bb="portalEye" style={{"position": "absolute", "inset": "0"}}>
                  <img data-bb="portalImg" src={v.portalImage} alt="" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": v.portalFit, "objectPosition": v.portalPos}} />
                </div>
                <div data-bb="portalWords" style={{"position": "absolute", "inset": "0", "display": "grid", "alignContent": "center", "justifyItems": "center", "opacity": "0", "overflow": "hidden", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(26px,6.4vw,170px)", "lineHeight": ".9"}}>
                  <span data-bb="portalRow" style={{"position": "absolute", "inset": "0", "display": "block", "willChange": "transform"}}>
                    <svg viewBox="0 0 1000 230" preserveAspectRatio="none" aria-hidden="true" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "display": "block", "overflow": "visible"}}>
                      <text data-bb="pBen" x="5" y="112" textLength="990" lengthAdjust="spacingAndGlyphs" style={{"fontFamily": "'Unbounded',sans-serif", "fontWeight": "900", "fontSize": "150px", "fill": "#E1301C"}}>
                        {"BENJAMIN"}
                      </text>
                      <text data-bb="pSol" x="5" y="226" textLength="990" lengthAdjust="spacingAndGlyphs" style={{"fontFamily": "'Unbounded',sans-serif", "fontWeight": "900", "fontSize": "150px", "fill": "#E1301C"}}>
                        {"SOLOMON"}
                      </text>
                    </svg>
                  </span>
                  <span hidden={true} style={{"letterSpacing": "-.045em", "textTransform": "uppercase", "color": "#FFFFFF", "mixBlendMode": "difference"}}>
                  </span>
                </div>
                <div data-bb="portalInk" style={{"position": "absolute", "inset": "0", "background": "#0A0A0A", "opacity": "0"}} />
              </div>
              <div data-bb="titleWrap" style={{"position": "absolute", "inset": "0", "display": "grid", "alignContent": "end", "justifyItems": "center", "padding": "0 clamp(12px,3vw,48px) clamp(104px,17vh,180px)"}}>
                <h1 data-bb="title" aria-label={v.stageName} style={{"margin": "0", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(30px,min(10.6vw,22vh),200px)", "lineHeight": ".84", "letterSpacing": "-.045em", "textAlign": "center", "color": "var(--paper)"}}>
                  {(v.titleLines || []).map((line, $index) => (
                    <React.Fragment key={$index}>
                      <span data-bb="line" aria-hidden="true" style={{"display": "block", "whiteSpace": "nowrap", "willChange": "transform"}}>
                        {(line?.chars || []).map((c, $index) => (
                          <React.Fragment key={$index}>
                            <span data-bb="char" style={{"display": "inline-block", "opacity": "0", "willChange": "transform,opacity"}}>
                              {c}
                            </span>
                          </React.Fragment>
                        ))}
                      </span>
                    </React.Fragment>
                  ))}
                </h1>
              </div>
              <div data-bb="track" style={{"position": "absolute", "left": "0", "right": "0", "top": "-20%", "height": "14%", "opacity": "0", "pointerEvents": "none", "background": "linear-gradient(180deg,transparent,rgba(242,242,242,.14) 40%,rgba(225,48,28,.18) 60%,transparent)", "mixBlendMode": "screen"}} />
              <div data-bb="flash" style={{"position": "absolute", "inset": "0", "background": "var(--paper)", "opacity": "0", "pointerEvents": "none"}} />
            </div>
          </div>
        </section>
        <section id="about" data-sec="" data-screen-label="02 About" style={{"position": "relative", "zIndex": "2", "marginTop": v.aboutPull, "background": "rgba(10,10,10,.68)", "padding": "var(--section-y) var(--gutter)"}}>
          <span aria-hidden="true" style={{"position": "absolute", "left": "0", "right": "0", "bottom": "100%", "height": "min(45vh,420px)", "background": "linear-gradient(180deg,rgba(10,10,10,0) 0%,rgba(10,10,10,.4) 45%,rgba(10,10,10,.68) 100%)", "pointerEvents": "none"}} />
          <div style={{"maxWidth": "var(--max)", "margin": "0 auto", "display": "grid", "gap": "clamp(48px,7vw,104px)"}}>
            <header style={{"display": "grid", "gap": "18px"}}>
              <h2 data-split="" data-drift="" aria-label={v.H?.about?.text} style={{"margin": "0", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(40px,7.5vw,120px)", "lineHeight": ".88", "letterSpacing": "-.045em", "textTransform": "uppercase", "textShadow": "var(--rgb)"}}>
                {(v.H?.about?.words || []).map((w, $index) => (
                  <React.Fragment key={$index}>
                    <span aria-hidden="true" style={{"display": "inline-block", "overflow": "hidden", "verticalAlign": "top", "padding": ".08em .05em .12em", "margin": "-.08em -.05em -.12em"}}>
                      <span data-hw="" style={{"display": "inline-block", "whiteSpace": "pre"}}>
                        {w}
                      </span>
                    </span>
                  </React.Fragment>
                ))}
              </h2>
            </header>
            <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(100%,400px),1fr))", "gap": "clamp(36px,6vw,96px)", "alignItems": "start"}}>
              <blockquote style={{"margin": "0", "fontFamily": "var(--f-display)", "fontWeight": "700", "fontSize": "clamp(28px,3.6vw,56px)", "lineHeight": "1.04", "letterSpacing": "-.03em", "textShadow": "var(--rgb)"}}>
                {"\u201c"}{v.about?.quote?.before}{" "}
                <span style={{"color": "var(--signal)"}}>
                  {v.about?.quote?.highlight}
                </span>
                {v.about?.quote?.after}{"\u201d"}
              </blockquote>
              <div style={{"display": "grid", "gap": "18px", "maxWidth": "600px", "textAlign": "center", "justifySelf": "center"}}>
                {(v.about?.bio || []).map((bp, $index) => (
                  <React.Fragment key={$index}>
                    <p style={{"margin": "0", "fontSize": "clamp(16px,1.25vw,19px)", "lineHeight": "1.6", "color": "var(--paper-dim)", "textWrap": "pretty"}}>
                      {bp}
                    </p>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div hidden={true} style={{"display": "none"}}>
              <div style={{"display": "grid", "gap": "18px", "maxWidth": "600px"}}>
                <span style={{"fontFamily": "var(--f-mono)", "fontSize": "12px", "letterSpacing": ".18em", "textTransform": "uppercase", "color": "var(--signal)"}}>
                  {"Background"}
                </span>
                <p style={{"margin": "0", "fontSize": "clamp(16px,1.25vw,19px)", "lineHeight": "1.6", "color": "var(--paper-dim)", "textWrap": "pretty"}}>
                  {"Benjamin has been an active pillar in the thriving Indian beatbox community for years."}
                </p>
                <p style={{"margin": "0", "fontSize": "clamp(16px,1.25vw,19px)", "lineHeight": "1.6", "color": "var(--paper-dim)", "textWrap": "pretty"}}>
                  {"He competed as a solo artist in major national showcases, including the Indian Beatbox Championship Solo Eliminations organized by Beatbox India."}
                </p>
                <p style={{"margin": "0", "fontSize": "clamp(16px,1.25vw,19px)", "lineHeight": "1.6", "color": "var(--paper-dim)", "textWrap": "pretty"}}>
                  {"Because of his tenure and expertise, he frequently transitions from competitor to authority figure. He serves as an official judge for prominent street-culture and college beatbox battles, such as evaluating high-level talent at the 256 Hertz beatboxer battles."}
                </p>
              </div>
              <ol style={{"margin": "0", "padding": "0", "listStyle": "none", "borderTop": "1px solid var(--line)"}}>
                <li style={{"display": "grid", "gridTemplateColumns": "minmax(0,1fr) auto", "alignItems": "baseline", "gap": "16px", "padding": "20px 0", "borderBottom": "1px solid var(--line)"}}>
                  <span style={{"fontFamily": "var(--f-display)", "fontWeight": "700", "fontSize": "clamp(15px,1.4vw,19px)", "lineHeight": "1.2"}}>
                    {"Indian Beatbox Championship \u2014 Solo Eliminations, Beatbox India"}
                  </span>
                  <span style={{"fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--signal)"}}>
                    {"Competitor"}
                  </span>
                </li>
                <li style={{"display": "grid", "gridTemplateColumns": "minmax(0,1fr) auto", "alignItems": "baseline", "gap": "16px", "padding": "20px 0", "borderBottom": "1px solid var(--line)"}}>
                  <span style={{"fontFamily": "var(--f-display)", "fontWeight": "700", "fontSize": "clamp(15px,1.4vw,19px)", "lineHeight": "1.2"}}>
                    {"256 Hertz Beatboxer Battles"}
                  </span>
                  <span style={{"fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--signal)"}}>
                    {"Judge"}
                  </span>
                </li>
                <li style={{"display": "grid", "gridTemplateColumns": "minmax(0,1fr) auto", "alignItems": "baseline", "gap": "16px", "padding": "20px 0", "borderBottom": "1px solid var(--line)"}}>
                  <span style={{"fontFamily": "var(--f-display)", "fontWeight": "700", "fontSize": "clamp(15px,1.4vw,19px)", "lineHeight": "1.2"}}>
                    {"Street-culture & college beatbox battles"}
                  </span>
                  <span style={{"fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--signal)"}}>
                    {"Official judge"}
                  </span>
                </li>
                <li style={{"display": "grid", "gridTemplateColumns": "minmax(0,1fr) auto", "alignItems": "baseline", "gap": "16px", "padding": "20px 0", "borderBottom": "1px solid var(--line)"}}>
                  <span style={{"fontFamily": "var(--f-display)", "fontWeight": "700", "fontSize": "clamp(15px,1.4vw,19px)", "lineHeight": "1.2"}}>
                    {"Indian beatbox community"}
                  </span>
                  <span style={{"fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--signal)"}}>
                    {"Mentor"}
                  </span>
                </li>
              </ol>
            </div>
            <div className="bb-deckrow" hidden={true} style={{"display": "none"}}>
              <figure data-bb="portrait" style={{"margin": "0", "position": "relative", "touchAction": "manipulation", "width": "min(1100px,calc((100svh - 32px) * .8),calc(100vw - 2 * var(--gutter)))", "minWidth": "min(340px,calc(100vw - 2 * var(--gutter)))", "aspectRatio": "4/5", "background": "radial-gradient(circle,rgba(242,242,242,.06) 0 .8px,transparent 1.1px) 0 0/7px 7px,#050505", "border": "1px solid rgba(242,242,242,.2)", "borderRadius": "6px", "overflow": "hidden"}}>
                <canvas data-bb="portraitCanvas" role="img" aria-label={v.portraitAlt} style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "display": "block"}} />
                <div data-bb="deckLayer" style={{"position": "absolute", "inset": "0", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center", "gap": "7%", "pointerEvents": "none", "zIndex": "2"}}>
                  <div data-bb="portraitWait" aria-hidden="true" style={{"width": "100%", "display": "grid", "placeItems": "center", "containerType": "inline-size", "pointerEvents": "none"}}>
                    <span style={{"textAlign": "center", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "16cqw", "lineHeight": ".88", "letterSpacing": "-.02em", "textTransform": "uppercase", "color": "#6E6E6E", "transform": "rotate(-4deg)"}}>
                      {(v.about?.deck?.wait || []).map((l, $index) => (
                        <React.Fragment key={$index}>
                          <span style={{"display": "block"}}>
                            {l}
                          </span>
                        </React.Fragment>
                      ))}
                    </span>
                  </div>
                  <div data-bb="deck" style={{"display": "grid", "gap": "14px", "width": "64%", "minWidth": "0", "pointerEvents": "auto"}}>
                    <div data-bb="deckStage" style={{"position": "relative", "width": "100%", "aspectRatio": "2/1", "userSelect": "none", "WebkitUserSelect": "none"}}>
                      <div aria-hidden="true" style={{"position": "absolute", "left": "0", "top": "0", "width": "56%", "height": "100%", "borderRadius": "10px", "background": "radial-gradient(circle,rgba(242,242,242,.07) 0 .8px,transparent 1.1px) 0 0/7px 7px,#060606", "border": "1px solid rgba(242,242,242,.2)", "boxShadow": "0 24px 60px rgba(0,0,0,.6)"}}>
                        <div style={{"position": "absolute", "left": "5.4%", "top": "6%", "width": "78.6%", "height": "88%", "borderRadius": "50%", "background": "repeating-conic-gradient(from 0deg,#3c3c3c 0 2.5deg,#1c1c1c 2.5deg 5deg)", "boxShadow": "0 0 0 1px #000,inset 0 0 0 1px rgba(255,255,255,.07),0 10px 28px rgba(0,0,0,.65)"}}>
                          <span style={{"position": "absolute", "inset": "3.5%", "borderRadius": "50%", "background": "radial-gradient(circle at 42% 38%,#1d1d1d 0,#121212 70%,#0c0c0c 100%)", "boxShadow": "inset 0 2px 10px rgba(0,0,0,.85)"}} />
                          <span data-bb="dropZone" style={{"position": "absolute", "inset": "4%", "transform": "rotate(-4deg)", "display": "grid", "placeItems": "center", "containerType": "inline-size"}}>
                            <svg viewBox="0 0 100 100" aria-hidden="true" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "overflow": "visible"}}>
                              <defs>
                                <pattern id="bbDropDots" width="3.2" height="3.2" patternUnits="userSpaceOnUse">
                                  <circle cx="1.6" cy="1.6" r=".42" fill="rgba(242,242,242,.09)" />
                                </pattern>
                              </defs>
                              <path d="M31.25,5 H68.75 V12.5 H80 V20 H87.5 V27.5 H91.25 V35 H95 V65 H91.25 V72.5 H87.5 V80 H80 V87.5 H68.75 V95 H31.25 V87.5 H20 V80 H12.5 V72.5 H8.75 V65 H5 V35 H8.75 V27.5 H12.5 V20 H20 V12.5 H31.25 Z" fill="#050505" />
                              <path d="M31.25,5 H68.75 V12.5 H80 V20 H87.5 V27.5 H91.25 V35 H95 V65 H91.25 V72.5 H87.5 V80 H80 V87.5 H68.75 V95 H31.25 V87.5 H20 V80 H12.5 V72.5 H8.75 V65 H5 V35 H8.75 V27.5 H12.5 V20 H20 V12.5 H31.25 Z" fill="url(#bbDropDots)" />
                              <path data-bb="dropEdge" d="M31.25,5 H68.75 V12.5 H80 V20 H87.5 V27.5 H91.25 V35 H95 V65 H91.25 V72.5 H87.5 V80 H80 V87.5 H68.75 V95 H31.25 V87.5 H20 V80 H12.5 V72.5 H8.75 V65 H5 V35 H8.75 V27.5 H12.5 V20 H20 V12.5 H31.25 Z" fill="none" stroke="rgba(242,242,242,.24)" strokeWidth="1" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                            </svg>
                            <span data-bb="dropText" aria-hidden="true" style={{"position": "relative", "textAlign": "center", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "15cqw", "lineHeight": ".88", "letterSpacing": "-.02em", "textTransform": "uppercase", "color": "#6E6E6E"}}>
                              {(v.about?.deck?.zone || []).map((l, $index) => (
                                <React.Fragment key={$index}>
                                  <span style={{"display": "block"}}>
                                    {l}
                                  </span>
                                </React.Fragment>
                              ))}
                            </span>
                          </span>
                          <span data-bb="platterGlow" style={{"position": "absolute", "inset": "-2.5%", "borderRadius": "50%", "boxShadow": "0 0 0 2px rgba(225,48,28,.95),0 0 34px rgba(255,65,40,.55)", "opacity": "0"}} />
                          <span style={{"position": "absolute", "left": "50%", "top": "50%", "width": "3.2%", "height": "3.2%", "margin": "-1.6% 0 0 -1.6%", "borderRadius": "50%", "background": "radial-gradient(circle at 35% 35%,#f2f2f2,#8c8c8c)"}} />
                        </div>
                        <span data-bb="deckLed" style={{"display": "none", "position": "absolute", "left": "88%", "bottom": "9%", "width": "3.2%", "aspectRatio": "1", "borderRadius": "50%", "background": "#3a1410", "boxShadow": "inset 0 0 0 1px rgba(0,0,0,.6)"}} />
                        <span style={{"position": "absolute", "left": "86%", "top": "74%", "width": "4.5%", "height": "7%", "borderRadius": "2px", "background": "linear-gradient(180deg,#2e2e2e,#161616)", "boxShadow": "inset 0 1px 0 rgba(255,255,255,.08)"}} />
                      </div>
                      <div aria-hidden="true" style={{"position": "absolute", "left": "61%", "top": "3%", "width": "38%", "height": "76%", "transform": "rotate(5deg)", "background": "linear-gradient(150deg,#1c1c1c,#0d0d0d)", "border": "1px solid var(--line)", "boxShadow": "0 18px 40px rgba(0,0,0,.55)", "overflow": "hidden", "containerType": "inline-size"}}>
                        <span style={{"position": "absolute", "left": "0", "top": "0", "bottom": "0", "width": "13%", "background": "var(--signal)"}} />
                        <span style={{"position": "absolute", "right": "8%", "top": "8%", "fontFamily": "var(--f-mono)", "fontSize": "5cqw", "letterSpacing": ".18em", "color": "#8C8C8C"}}>
                          {v.about?.deck?.side}
                        </span>
                        <span style={{"position": "absolute", "right": "8%", "bottom": "8%", "textAlign": "right", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "10cqw", "lineHeight": ".92", "letterSpacing": "-.03em", "textTransform": "uppercase", "color": "var(--paper)"}}>
                          {(v.about?.deck?.sleeve || []).map((l, $index) => (
                            <React.Fragment key={$index}>
                              <span style={{"display": "block"}}>
                                {l}
                              </span>
                            </React.Fragment>
                          ))}
                        </span>
                      </div>
                      <button type="button" data-bb="vinyl" aria-label={v.about?.deck?.place} aria-pressed="false" style={{"position": "absolute", "left": "56%", "top": "16%", "width": "42%", "height": "84%", "padding": "0", "margin": "0", "border": "0", "borderRadius": "50%", "background": "none", "cursor": "grab", "touchAction": "none", "zIndex": "3", "containerType": "inline-size", "filter": "drop-shadow(0 14px 22px rgba(0,0,0,.65))"}}>
                        <span aria-hidden="true" style={{"position": "absolute", "inset": "-4.5%", "borderRadius": "50%", "background": "linear-gradient(140deg,#ffffff 0%,#ececec 45%,#d6d6d6 70%,#f6f6f6 100%)", "boxShadow": "0 1px 0 rgba(255,255,255,.8) inset,0 0 0 1px rgba(0,0,0,.25)"}} />
                        <span aria-hidden="true" style={{"position": "absolute", "inset": "-4.5%", "borderRadius": "50%", "background": "conic-gradient(from 200deg,transparent 0deg,rgba(0,0,0,.08) 30deg,transparent 60deg,transparent 160deg,rgba(0,0,0,.06) 190deg,transparent 220deg)"}} />
                        <span data-bb="vinylSpin" aria-hidden="true" style={{"position": "absolute", "inset": "0", "borderRadius": "50%", "background": "radial-gradient(circle,transparent 0 35.6%,rgba(255,255,255,.07) 36%,transparent 37.4%),radial-gradient(circle,transparent 0 62%,rgba(255,255,255,.035) 62.4%,transparent 63.6%),radial-gradient(circle,transparent 0 93.5%,#2c2c2c 95%,#0b0b0b 97.5%,#1c1c1c 100%),repeating-radial-gradient(circle,#0a0a0a 0 1.1px,#171717 1.1px 2.2px)", "backgroundColor": "#0c0c0c"}}>
                          <svg viewBox="0 0 100 100" aria-hidden="true" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "overflow": "visible"}}>
                            <defs>
                              <path id="bbGrooveA" d="M50,50 m-41.5,0 a41.5,41.5 0 1,1 83,0 a41.5,41.5 0 1,1 -83,0" />
                              <path id="bbGrooveB" d="M50,50 m-27,0 a27,27 0 1,1 54,0 a27,27 0 1,1 -54,0" />
                            </defs>
                            <g style={{"fontFamily": "var(--f-mono)", "fontWeight": "500", "textTransform": "uppercase"}}>
                              <text data-groove="0" fontSize="4.6" fill="rgba(0,0,0,.9)" transform="translate(.28,.32)">
                                <textPath href="#bbGrooveA" textLength="258" lengthAdjust="spacing">
                                  {"The journey is live, loud, and limitless \u2726 The journey is live, loud, and limitless \u2726"}
                                </textPath>
                              </text>
                              <text data-groove="0" fontSize="4.6" fill="rgba(242,242,242,.78)">
                                <textPath href="#bbGrooveA" textLength="258" lengthAdjust="spacing">
                                  {"The journey is live, loud, and limitless \u2726 The journey is live, loud, and limitless \u2726"}
                                </textPath>
                              </text>
                              <text data-groove="1" fontSize="3.9" fill="rgba(0,0,0,.9)" transform="translate(.24,.28)">
                                <textPath href="#bbGrooveB" textLength="167" lengthAdjust="spacing">
                                  {"Live \u00b7 loud \u00b7 limitless \u00b7 Live \u00b7 loud \u00b7 limitless \u00b7"}
                                </textPath>
                              </text>
                              <text data-groove="1" fontSize="3.9" fill="rgba(225,48,28,.95)">
                                <textPath href="#bbGrooveB" textLength="167" lengthAdjust="spacing">
                                  {"Live \u00b7 loud \u00b7 limitless \u00b7 Live \u00b7 loud \u00b7 limitless \u00b7"}
                                </textPath>
                              </text>
                            </g>
                          </svg>
                          <span style={{"position": "absolute", "inset": "32%", "borderRadius": "50%", "background": "radial-gradient(circle at 38% 32%,#ff5a40 0,#E1301C 45%,#8f1a0c 100%)", "boxShadow": "inset 0 0 0 1px rgba(0,0,0,.35)", "display": "grid", "placeContent": "center", "justifyItems": "center", "gap": "1.2cqw", "color": "#0A0A0A"}}>
                            <span style={{"fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "4.4cqw", "lineHeight": "1", "letterSpacing": "-.02em", "textTransform": "uppercase"}}>
                              {v.about?.deck?.label}
                            </span>
                            <span style={{"width": "3.4cqw", "height": "3.4cqw", "borderRadius": "50%", "background": "#0A0A0A", "boxShadow": "inset 0 0 0 .5cqw #5a5a5a"}} />
                            <span style={{"fontFamily": "var(--f-mono)", "fontSize": "2.4cqw", "lineHeight": "1", "letterSpacing": ".16em", "textTransform": "uppercase"}}>
                              {v.about?.deck?.side}{" \u00b7 33\u2153"}
                            </span>
                          </span>
                          <span style={{"position": "absolute", "left": "50%", "top": "2.6%", "width": ".8%", "height": "4%", "marginLeft": "-.4%", "background": "rgba(242,242,242,.18)"}} />
                        </span>
                        <span aria-hidden="true" style={{"position": "absolute", "inset": "0", "borderRadius": "50%", "pointerEvents": "none", "background": "conic-gradient(from 18deg,transparent 0deg,rgba(255,255,255,.14) 22deg,transparent 52deg,transparent 180deg,rgba(255,255,255,.1) 202deg,transparent 234deg)", "mixBlendMode": "screen"}} />
                      </button>
                      <div data-bb="tonearm" aria-hidden="true" style={{"position": "absolute", "left": "49.5%", "top": "10%", "width": "3%", "height": "66.5%", "transformOrigin": "50% 0", "zIndex": "4", "pointerEvents": "none"}}>
                        <span style={{"position": "absolute", "left": "-30%", "top": "-13%", "width": "160%", "height": "10%", "borderRadius": "3px", "background": "linear-gradient(90deg,#222,#5a5a5a 50%,#222)"}} />
                        <span style={{"position": "absolute", "left": "41%", "top": "0", "width": "18%", "bottom": "8%", "borderRadius": "2px", "background": "linear-gradient(90deg,#6d6d6d,#e6e6e6 50%,#6d6d6d)"}} />
                        <span style={{"position": "absolute", "left": "-10%", "bottom": "0", "width": "120%", "height": "11%", "borderRadius": "2px", "background": "linear-gradient(90deg,#9a9a9a,#e9e9e9)", "transform": "rotate(-16deg)", "transformOrigin": "50% 0"}}>
                          <span style={{"position": "absolute", "left": "20%", "right": "20%", "bottom": "-18%", "height": "30%", "background": "var(--signal)"}} />
                        </span>
                        <span style={{"position": "absolute", "left": "50%", "top": "0", "width": "260%", "aspectRatio": "1", "transform": "translate(-50%,-50%)", "borderRadius": "50%", "background": "radial-gradient(circle at 38% 34%,#4a4a4a,#151515 70%)", "border": "1px solid #2A2A2A", "boxShadow": "0 4px 10px rgba(0,0,0,.6)"}} />
                      </div>
                    </div>
                    <div style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "gap": "12px", "fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase", "color": "#A3A3A3"}}>
                      <span aria-hidden="true" style={{"width": "28px", "height": "1px", "background": "var(--signal)"}} />
                      <span data-bb="deckHint" aria-live="polite">
                        {v.about?.deck?.idle}
                      </span>
                    </div>
                  </div>
                </div>
                <div data-bb="ptBar" style={{"position": "absolute", "left": "12px", "right": "12px", "bottom": "12px", "display": "flex", "justifyContent": "space-between", "gap": "8px", "zIndex": "3", "opacity": "0", "visibility": "hidden"}}>
                  <button className="bb-ptbtn" type="button" data-bb="ptZoom" aria-pressed="false">
                    {v.about?.deck?.zoomIn}
                  </button>
                  <button className="bb-ptbtn" type="button" data-bb="ptAgain">
                    {v.about?.deck?.again}
                  </button>
                </div>
              </figure>
            </div>
            <div aria-hidden="true" style={{"width": "100vw", "marginLeft": "calc(50% - 50vw)", "overflow": "hidden", "display": "grid", "gap": "clamp(4px,1vw,12px)"}}>
              <div data-band-row="" style={{"display": "flex", "gap": ".4em", "whiteSpace": "nowrap", "width": "max-content", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(56px,11vw,190px)", "lineHeight": ".92", "letterSpacing": "-.045em", "textTransform": "uppercase", "textShadow": "var(--rgb)"}}>
                {(v.band || []).map((b, $index) => (
                  <React.Fragment key={$index}>
                    <span style={{"display": "flex", "alignItems": "center", "gap": ".4em"}}>
                      {b}
                    </span>
                  </React.Fragment>
                ))}
              </div>
              <div data-band-row="" style={{"display": "flex", "gap": ".4em", "whiteSpace": "nowrap", "width": "max-content", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(56px,11vw,190px)", "lineHeight": ".92", "letterSpacing": "-.045em", "textTransform": "uppercase", "color": "transparent", "WebkitTextStroke": "1.5px var(--paper)"}}>
                {(v.band || []).map((b, $index) => (
                  <React.Fragment key={$index}>
                    <span style={{"display": "flex", "alignItems": "center", "gap": ".4em"}}>
                      {b}
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div hidden={true} style={{"display": "none"}}>
              <div data-bb="statement" style={{"display": "grid", "gap": "clamp(20px,2.4vw,32px)", "minWidth": "0", "maxWidth": "720px"}}>
                {(v.statementParas || []).map((p, $index) => (
                  <React.Fragment key={$index}>
                    <p data-stmt="" style={{"margin": "0", "fontWeight": "500", "fontSize": "clamp(19px,1.9vw,28px)", "lineHeight": "1.5", "letterSpacing": "-.01em", "textWrap": "pretty"}}>
                      {(p?.words || []).map((w, $index) => (
                        <React.Fragment key={$index}>
                          {(w?.plain) ? (
                            <>
                              <span data-lw="" style={{"display": "inline-block", "whiteSpace": "pre"}}>
                                {w?.w}
                              </span>
                            </>
                          ) : null}
                          {(w?.marker) ? (
                            <>
                              <span data-lw="" data-acc="marker" style={{"display": "inline-block", "whiteSpace": "pre", "fontFamily": "'Permanent Marker',cursive", "fontWeight": "400", "fontSize": "1.3em", "lineHeight": "1", "letterSpacing": "0", "color": "var(--signal)", "transform": "rotate(-3deg)"}}>
                                {w?.w}
                              </span>
                            </>
                          ) : null}
                          {(w?.serif) ? (
                            <>
                              <span data-lw="" data-acc="serif" style={{"display": "inline-block", "whiteSpace": "pre", "fontFamily": "'Instrument Serif',serif", "fontStyle": "italic", "fontWeight": "400", "fontSize": "1.32em", "lineHeight": "1", "letterSpacing": "0"}}>
                                {w?.w}
                              </span>
                            </>
                          ) : null}
                          {(w?.neon) ? (
                            <>
                              <span data-lw="" data-acc="neon" style={{"display": "inline-block", "whiteSpace": "pre", "fontFamily": "'Monoton',cursive", "fontWeight": "400", "fontSize": "1.12em", "lineHeight": "1", "letterSpacing": ".02em", "textShadow": "0 0 14px rgba(242,242,242,.35)"}}>
                                {w?.w}
                              </span>
                            </>
                          ) : null}
                          {(w?.glitch) ? (
                            <>
                              <span data-lw="" data-acc="glitch" style={{"display": "inline-block", "whiteSpace": "pre", "fontFamily": "'Rubik Glitch',sans-serif", "fontWeight": "400", "fontSize": "1.25em", "lineHeight": "1", "letterSpacing": "0", "color": "var(--signal)"}}>
                                {w?.w}
                              </span>
                            </>
                          ) : null}
                        </React.Fragment>
                      ))}
                    </p>
                  </React.Fragment>
                ))}
                <span data-stmt-sig="" style={{"fontFamily": "var(--f-mono)", "fontSize": "12px", "letterSpacing": ".18em", "textTransform": "uppercase", "color": "var(--signal)"}}>
                  {v.about?.signature}
                </span>
              </div>
              <figure data-mask="" data-glitch="" style={{"margin": "0", "position": "relative", "aspectRatio": "4/5", "overflow": "hidden", "background": "var(--ink-2)"}}>
                <img data-par="" src={v.about?.statementImage} alt={v.about?.statementImageAlt} loading="lazy" decoding="async" style={{"position": "absolute", "left": "0", "top": "-7%", "width": "100%", "height": "114%", "objectFit": "cover", "filter": "grayscale(1) brightness(1.15) contrast(1.1)", "display": "block"}} />
              </figure>
            </div>
          </div>
        </section>
        <section id="dj" data-sec="" data-screen-label="03 The DJ" style={{"position": "relative", "overflow": "hidden", "background": "transparent"}}>
          <span data-bb="djRing" aria-hidden="true" style={{"position": "absolute", "left": "50%", "top": "50%", "width": "0", "height": "0", "borderRadius": "50%", "border": "2px solid var(--signal)", "boxShadow": "0 0 24px rgba(255,65,40,.55),inset 0 0 24px rgba(255,65,40,.35)", "transform": "translate(-50%,-50%)", "pointerEvents": "none", "zIndex": "1", "opacity": "0"}} />
          <div data-bb="djBg" style={{"position": "absolute", "inset": "0", "overflow": "hidden", "willChange": "clip-path"}}>
            <img data-bb="djImg" src={v.dj?.image} alt={v.dj?.imageAlt} loading="lazy" decoding="async" style={{"position": "absolute", "left": "0", "top": "-10%", "width": "100%", "height": "120%", "objectFit": "cover", "objectPosition": "50% 40%", "filter": "grayscale(1) contrast(1.15) brightness(.6)", "willChange": "transform"}} />
            <div style={{"position": "absolute", "inset": "0", "background": "radial-gradient(ellipse 70% 60% at 50% 52%,rgba(10,10,10,.62) 0%,rgba(10,10,10,.3) 70%,rgba(10,10,10,.15) 100%)"}} />
            <div style={{"position": "absolute", "inset": "0", "background": "linear-gradient(180deg,#0A0A0A 0%,rgba(10,10,10,0) 24%,rgba(10,10,10,0) 68%,#0A0A0A 100%)"}} />
            <div style={{"position": "absolute", "inset": "0", "background": "var(--signal)", "mixBlendMode": "multiply", "opacity": ".14"}} />
          </div>
          <div style={{"position": "relative", "minHeight": "100svh", "display": "grid", "placeItems": "center", "padding": "var(--section-y) var(--gutter)"}}>
            <div data-bb="djFg" style={{"width": "100%", "maxWidth": "1040px", "display": "grid", "justifyItems": "center", "gap": "clamp(28px,4vw,48px)", "textAlign": "center"}}>
              <h2 data-split="" aria-label={v.H?.dj?.text} style={{"margin": "0", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(40px,7.5vw,120px)", "lineHeight": ".88", "letterSpacing": "-.045em", "textTransform": "uppercase", "textShadow": "var(--rgb)"}}>
                {(v.H?.dj?.words || []).map((w, $index) => (
                  <React.Fragment key={$index}>
                    <span aria-hidden="true" style={{"display": "inline-block", "overflow": "hidden", "verticalAlign": "top", "padding": ".08em .05em .12em", "margin": "-.08em -.05em -.12em"}}>
                      <span data-hw="" style={{"display": "inline-block", "whiteSpace": "pre"}}>
                        {w}
                      </span>
                    </span>
                  </React.Fragment>
                ))}
              </h2>
              <div data-reveal="" style={{"width": "100%", "minWidth": "0", "containerType": "inline-size"}}>
                <p data-bb="shout" aria-live="off" style={{"margin": "0 auto", "minHeight": "1.9em", "maxWidth": "100%", "overflowWrap": "anywhere", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(26px,7cqi,84px)", "lineHeight": ".92", "letterSpacing": "-.04em", "textTransform": "uppercase", "textWrap": "balance", "textShadow": "var(--rgb)", "color": "var(--signal)", "transformOrigin": "50% 50%", "willChange": "transform"}}>
                  {v.shoutFirst}
                </p>
              </div>
              <div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "center", "gap": "10px"}}>
                {(v.dj?.genres || []).map((gn, $index) => (
                  <React.Fragment key={$index}>
                    <span className="dc2" data-tag="" data-glitch="" style={{"padding": "10px 16px", "border": "1px solid rgba(242,242,242,.28)", "background": "rgba(10,10,10,.4)", "fontFamily": "var(--f-mono)", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "transition": "border-color .2s,color .2s"}}>
                      {gn}
                    </span>
                  </React.Fragment>
                ))}
              </div>
              <div data-bb="mix" style={{"position": "relative", "width": "min(100%,640px)", "textAlign": "left", "display": "grid", "gap": "18px", "padding": "clamp(18px,2vw,26px)", "background": "rgba(20,20,20,.72)", "WebkitBackdropFilter": "blur(12px)", "backdropFilter": "blur(12px)", "border": "1px solid var(--line)", "boxShadow": "inset 0 0 60px rgba(225,48,28,.09),0 0 40px rgba(225,48,28,.04)", "overflow": "hidden"}}>
                <div style={{"display": "flex", "alignItems": "center", "gap": "16px", "minWidth": "0"}}>
                  <button className="dc3" data-bb="mixPlay" data-magnetic="" data-glitch="" data-cursor={v.playCursor} onClick={v.togglePlay} aria-label={v.playAria} aria-pressed={v.playing} style={{"flex": "none", "width": "56px", "height": "56px", "padding": "0", "border": "0", "borderRadius": "50%", "background": "var(--signal)", "display": "grid", "placeItems": "center", "cursor": "pointer", "transition": "box-shadow .25s", "boxShadow": "0 0 14px rgba(255,65,40,.4)"}}>
                    <span data-mag-inner="" style={{"display": "grid", "placeItems": "center"}}>
                      {(v.notPlaying) ? (
                        <>
                          <span style={{"display": "block", "width": "0", "height": "0", "borderLeft": "15px solid var(--ink)", "borderTop": "9px solid transparent", "borderBottom": "9px solid transparent", "marginLeft": "4px"}} />
                        </>
                      ) : null}
                      {(v.playing) ? (
                        <>
                          <span style={{"display": "flex", "gap": "5px"}}>
                            <span style={{"width": "5px", "height": "18px", "background": "var(--ink)"}} />
                            <span style={{"width": "5px", "height": "18px", "background": "var(--ink)"}} />
                          </span>
                        </>
                      ) : null}
                    </span>
                  </button>
                  <div style={{"display": "grid", "gap": "4px", "minWidth": "0"}}>
                    <span style={{"fontFamily": "var(--f-display)", "fontWeight": "700", "fontSize": "clamp(14px,1.3vw,17px)", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}>
                      {v.dj?.mix?.title}
                    </span>
                    <span style={{"fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--mute)"}}>
                      {v.dj?.mix?.artists}{" \u00b7 "}{v.dj?.mix?.year}
                    </span>
                  </div>
                </div>
                <div aria-hidden="true" style={{"display": "flex", "alignItems": "center", "gap": "2px", "height": "56px"}}>
                  {(v.mixBars || []).map((b, $index) => (
                    <React.Fragment key={$index}>
                      <span data-bar="" style={{"flex": "1", "height": b?.h, "background": b?.c, "boxShadow": b?.glow}} />
                    </React.Fragment>
                  ))}
                </div>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--mute)"}}>
                  <span data-bb="mixTime" style={{"fontVariantNumeric": "tabular-nums"}}>
                    {v.mixTimeLabel}
                  </span>
                  <a data-scramble="" href={v.dj?.mix?.url} target="_blank" rel="noopener" style={{"display": "flex", "alignItems": "center", "minHeight": "44px", "color": "var(--paper)"}}>
                    {v.dj?.mix?.cta}{" \u2197"}
                  </a>
                </div>
                <span aria-hidden="true" style={{"position": "absolute", "inset": "0", "pointerEvents": "none", "background": "repeating-linear-gradient(to bottom,transparent 0 2px,rgba(0,0,0,.35) 2px 3px)"}} />
              </div>
            </div>
          </div>
          <div style={{"position": "relative", "maxWidth": "var(--max)", "margin": "0 auto", "padding": "0 var(--gutter)"}}>
            {(v.hasStats) ? (
              <>
                <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(100%,220px),1fr))", "borderTop": "1px solid var(--line)"}}>
                  {(v.stats || []).map((st, $index) => (
                    <React.Fragment key={$index}>
                      <div data-reveal="" style={{"display": "grid", "gap": "10px", "padding": "clamp(28px,3.5vw,44px) 0", "borderBottom": "1px solid var(--line)"}}>
                        <span data-count="" data-num={st?.num} data-pre={st?.pre} data-suf={st?.suf} style={{"fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(48px,6.5vw,96px)", "lineHeight": ".9", "letterSpacing": "-.04em", "textShadow": "var(--rgb)", "fontVariantNumeric": "tabular-nums"}}>
                          {st?.value}
                        </span>
                        <span data-scramble="" style={{"fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase", "color": "var(--mute)"}}>
                          {st?.label}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </section>
        <section id="beatbox" hidden={true} data-screen-label="04 The Beatboxer" style={{"display": "none", "padding": "var(--section-y) 0 calc(var(--section-y) * .55)"}}>
          <div style={{"maxWidth": "var(--max)", "margin": "0 auto", "padding": "0 var(--gutter)"}}>
          </div>
          <div data-bb="bbStage" style={{"position": "relative", "height": v.bbStageH}}>
            <div style={{"position": v.bbSticky, "top": "0", "height": v.bbInnerH, "overflow": "hidden", "display": "grid", "placeItems": "center", "gap": v.bbGap, "padding": v.bbPad}}>
              <h2 data-bb="bbHead" data-split="" aria-label={v.H?.beatbox?.text} style={{"position": v.bbHeadPos, "left": "0", "right": "0", "top": v.bbHeadTop, "transform": v.bbHeadTf, "margin": "0", "padding": "0 var(--gutter)", "textAlign": "center", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(40px,10.5vw,200px)", "lineHeight": ".86", "letterSpacing": "-.045em", "textTransform": "uppercase", "textShadow": "var(--rgb)"}}>
                {(v.H?.beatbox?.words || []).map((w, $index) => (
                  <React.Fragment key={$index}>
                    <span aria-hidden="true" style={{"display": "inline-block", "overflow": "hidden", "verticalAlign": "top", "padding": ".08em .05em .12em", "margin": "-.08em -.05em -.12em"}}>
                      <span data-hw="" style={{"display": "inline-block", "whiteSpace": "pre"}}>
                        {w}
                      </span>
                    </span>
                  </React.Fragment>
                ))}
              </h2>
            </div>
          </div>
          <div style={{"maxWidth": "var(--max)", "margin": "clamp(56px,8vw,120px) auto 0", "padding": "0 var(--gutter)", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(100%,420px),1fr))", "gap": "clamp(40px,7vw,112px)", "alignItems": "start"}}>
          </div>
          <div style={{"maxWidth": "var(--max)", "margin": "clamp(56px,7vw,104px) auto 0", "padding": "0 var(--gutter)", "display": "grid", "gap": "24px"}}>
          </div>
          <div data-bb="reel" data-reveal="" onPointerEnter={v.reelHold} onPointerLeave={v.reelGo} onFocus={v.reelHold} onBlur={v.reelGo} style={{"position": "relative", "marginTop": "24px", "overflow": "hidden", "borderTop": "1px solid var(--line)", "borderBottom": "1px solid var(--line)", "padding": "14px 0"}}>
            <div data-bb="reelTrack" style={{"display": "flex", "gap": "clamp(10px,1.4vw,18px)", "width": "max-content", "willChange": "transform"}}>
              {(v.reelClips || []).map((cl, $index) => (
                <React.Fragment key={$index}>
                  <button data-glitch="" data-cursor="Play" onClick={cl?.open} aria-label={cl?.aria} aria-hidden={cl?.dupe} tabIndex={cl?.tab} style={{"position": "relative", "flex": "none", "display": "block", "width": "clamp(140px,15vw,210px)", "aspectRatio": "9/16", "padding": "0", "border": "0", "background": "var(--ink-2)", "overflow": "hidden", "cursor": "pointer"}}>
                    <img src={cl?.thumb} alt="" loading="lazy" decoding="async" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "filter": "grayscale(1) contrast(1.25) brightness(.7)"}} />
                    <span className="dc4" style={{"position": "absolute", "inset": "0", "background": "var(--signal)", "mixBlendMode": "multiply", "opacity": "0", "transition": "opacity .2s ease"}} data-hov="" />
                    <span style={{"position": "absolute", "left": "50%", "top": "50%", "transform": "translate(-50%,-50%)", "width": "52px", "height": "52px", "borderRadius": "50%", "border": "1px solid var(--paper)", "display": "grid", "placeItems": "center", "pointerEvents": "none"}}>
                      <span style={{"width": "0", "height": "0", "borderLeft": "12px solid var(--paper)", "borderTop": "7px solid transparent", "borderBottom": "7px solid transparent", "marginLeft": "4px"}} />
                    </span>
                    <span style={{"position": "absolute", "left": "10px", "bottom": "10px", "fontFamily": "var(--f-mono)", "fontSize": "10px", "letterSpacing": ".16em", "textTransform": "uppercase", "pointerEvents": "none"}}>
                      {cl?.title}
                    </span>
                  </button>
                </React.Fragment>
              ))}
            </div>
            <span aria-hidden="true" style={{"position": "absolute", "inset": "0", "pointerEvents": "none", "background": "linear-gradient(90deg,#0A0A0A 0%,rgba(10,10,10,0) 8%,rgba(10,10,10,0) 92%,#0A0A0A 100%)"}} />
          </div>
        </section>
        <section id="gallery" data-sec="" data-screen-label="05 Gallery" style={{"padding": "calc(var(--section-y) * .55) var(--gutter) var(--section-y)"}}>
          <div style={{"maxWidth": "var(--max)", "margin": "0 auto", "display": "grid", "gap": "clamp(48px,6vw,88px)"}}>
            <header style={{"display": "grid", "gap": "18px"}}>
              <h2 data-split="" data-drift="" aria-label={v.H?.gallery?.text} style={{"margin": "0", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(40px,7.5vw,120px)", "lineHeight": ".88", "letterSpacing": "-.045em", "textTransform": "uppercase", "textShadow": "var(--rgb)"}}>
                {(v.H?.gallery?.words || []).map((w, $index) => (
                  <React.Fragment key={$index}>
                    <span aria-hidden="true" style={{"display": "inline-block", "overflow": "hidden", "verticalAlign": "top", "padding": ".08em .05em .12em", "margin": "-.08em -.05em -.12em"}}>
                      <span data-hw="" style={{"display": "inline-block", "whiteSpace": "pre"}}>
                        {w}
                      </span>
                    </span>
                  </React.Fragment>
                ))}
              </h2>
            </header>
            <div data-bb="gal" style={{"display": "grid", "justifyItems": "center"}}>
              <button data-gitem="" data-bb="folder" data-cursor="Open" onClick={v.openFolder} onPointerEnter={v.folderFan} onPointerLeave={v.folderUnfan} onFocus={v.folderFan} onBlur={v.folderUnfan} aria-label={v.folderAria} style={{"position": "relative", "display": "grid", "justifyItems": "center", "gap": "clamp(20px,3vw,32px)", "width": "min(100%,520px)", "margin": "0", "padding": "0", "border": "0", "background": "none", "color": "var(--paper)", "cursor": "pointer"}}>
                <span style={{"position": "relative", "display": "block", "width": "100%", "aspectRatio": "4/3"}}>
                  {(v.folderStack || []).map((ph, $index) => (
                    <React.Fragment key={$index}>
                      <span data-fcard="" style={{"position": "absolute", "inset": "0", "display": "block", "overflow": "hidden", "background": "var(--ink-2)", "border": "1px solid var(--line)", "boxShadow": "0 24px 60px rgba(0,0,0,.55)", "transform": `rotate(${ph?.rot ?? ""}) translate(${ph?.dx ?? ""},${ph?.dy ?? ""})`, "transformOrigin": "50% 100%", "zIndex": ph?.z}}>
                        <img src={ph?.src} alt="" loading="lazy" decoding="async" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "50% 30%", "filter": "grayscale(1) brightness(1.15) contrast(1.05)"}} />
                      </span>
                    </React.Fragment>
                  ))}
                </span>
                <span style={{"display": "flex", "alignItems": "center", "gap": "14px", "fontFamily": "var(--f-mono)", "fontSize": "12px", "letterSpacing": ".18em", "textTransform": "uppercase"}}>
                  <span style={{"color": "var(--signal)"}}>
                    {"Open folder"}
                  </span>
                  <span style={{"width": "28px", "height": "1px", "background": "var(--line)"}} />
                  <span style={{"color": "var(--paper-dim)", "fontVariantNumeric": "tabular-nums"}}>
                    {v.galCount}{" photos"}
                  </span>
                </span>
              </button>
            </div>
          </div>
        </section>
        <div data-bb="bridgeFlash" aria-hidden="true" style={{"position": "fixed", "inset": "0", "zIndex": "86", "pointerEvents": "none", "opacity": "0", "background": "radial-gradient(circle at 50% 50%,#FFFFFF 0%,#FFF4EE 45%,#FFD9CF 100%)"}} />
        <section id="finale" data-sec="" data-bb="finale" data-screen-label="06 Finale" style={{"position": "relative", "height": v.finaleH, "background": "var(--ink)"}}>
          <div style={{"position": "sticky", "top": "0", "height": "100svh", "overflow": "hidden"}}>
            <div data-bb="finScreen" style={{"position": "absolute", "inset": "0", "overflow": "hidden", "willChange": "clip-path"}}>
              <img data-bb="finImg" src={v.finale?.image} alt={v.finale?.imageAlt} loading="lazy" decoding="async" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "62% 38%", "filter": "grayscale(1) contrast(1.25) brightness(.9)", "willChange": "transform"}} />
              <div data-bb="finTint" style={{"position": "absolute", "inset": "0", "background": "var(--signal)", "mixBlendMode": "multiply", "opacity": "0"}} />
              <div style={{"position": "absolute", "inset": "0", "background": "linear-gradient(90deg,rgba(10,10,10,.7) 0%,rgba(10,10,10,.08) 55%,rgba(10,10,10,0)),linear-gradient(0deg,rgba(10,10,10,.85) 0%,rgba(10,10,10,0) 50%)"}} />
            </div>
            <div style={{"position": "absolute", "left": "0", "right": "0", "bottom": "clamp(64px,12vh,140px)", "padding": "0 var(--gutter)", "display": "grid", "gap": "16px"}}>
              <h2 data-bb="finText" aria-label={v.finale?.text} style={{"margin": "0", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(44px,8.6vw,164px)", "lineHeight": ".88", "letterSpacing": "-.045em", "textTransform": "uppercase", "maxWidth": "11ch", "textShadow": "var(--rgb)"}}>
                {(v.finaleWords || []).map((w, $index) => (
                  <React.Fragment key={$index}>
                    <span data-fw="" aria-hidden="true" style={{"display": "inline-block", "whiteSpace": "pre"}}>
                      {w}
                    </span>
                  </React.Fragment>
                ))}
              </h2>
            </div>
            <div data-bb="finFlash" aria-hidden="true" style={{"position": "absolute", "inset": "0", "background": "var(--paper)", "opacity": "0", "pointerEvents": "none"}} />
            <div data-bb="bridge" aria-hidden="true" style={{"position": "absolute", "inset": "0", "zIndex": "5", "background": "var(--ink)", "display": v.bridgeDisp}}>
              <canvas data-bb="bridgeCanvas" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "display": "block"}} />
            </div>
          </div>
        </section>
      </main>
      <footer data-bb="foot" data-sec="" data-screen-label="06 Footer" style={{"position": "relative", "zIndex": "2", "marginTop": v.footPull, "background": "rgba(10,10,10,.78)", "padding": "clamp(72px,10vw,140px) var(--gutter) 96px", "overflow": "hidden", "boxShadow": "0 -40px 80px rgba(10,10,10,.6)"}}>
        <div style={{"maxWidth": "var(--max)", "margin": "0 auto", "display": "grid", "gap": "clamp(56px,8vw,120px)"}}>
          <div style={{"display": "flex", "flexWrap": "wrap", "gap": "clamp(24px,4vw,64px)"}}>
            <span data-reveal="" style={{"flex": "1 1 200px", "fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase", "color": "var(--signal)"}}>
              {v.footer?.noteLabel}
            </span>
            <div style={{"flex": "2.2 1 min(100%,480px)", "display": "grid", "gap": "18px", "minWidth": "0"}}>
              <p data-lines="" style={{"margin": "0", "fontFamily": "var(--f-display)", "fontWeight": "400", "fontSize": "clamp(20px,2.2vw,32px)", "lineHeight": "1.3", "letterSpacing": "-.02em", "textWrap": "pretty"}}>
                {(v.P?.note?.words || []).map((w, $index) => (
                  <React.Fragment key={$index}>
                    <span data-lw="" style={{"display": "inline-block", "whiteSpace": "pre"}}>
                      {w}
                    </span>
                  </React.Fragment>
                ))}
              </p>
            </div>
          </div>
          <ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(100%,240px),1fr))", "borderTop": "1px solid var(--line)"}}>
            {(v.socials || []).map((s, $index) => (
              <React.Fragment key={$index}>
                <li data-reveal="" style={{"borderBottom": "1px solid var(--line)"}}>
                  <a data-glitch="" href={s?.url} target="_blank" rel="noopener" style={{"display": "grid", "gridTemplateColumns": "minmax(0,1fr) auto", "alignItems": "center", "gap": "16px", "padding": "clamp(18px,2.2vw,28px) 4px"}}>
                    <span style={{"display": "grid", "gap": "6px", "minWidth": "0"}}>
                      <span style={{"fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(20px,2.2vw,30px)", "lineHeight": "1", "letterSpacing": "-.03em", "textTransform": "uppercase"}}>
                        {s?.label}
                      </span>
                      <span data-scramble="" style={{"fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".12em", "color": "var(--mute)", "overflow": "hidden", "textOverflow": "ellipsis", "whiteSpace": "nowrap"}}>
                        {s?.handle}
                      </span>
                    </span>
                    <span style={{"fontFamily": "var(--f-mono)", "fontSize": "18px"}}>
                      {"\u2197"}
                    </span>
                  </a>
                </li>
              </React.Fragment>
            ))}
          </ul>
          <div aria-label={v.stageName} role="img" style={{"overflow": "hidden", "textAlign": "center", "whiteSpace": "nowrap", "fontFamily": "var(--f-display)", "fontWeight": "900", "fontSize": "clamp(22px,6.4vw,110px)", "lineHeight": ".86", "letterSpacing": "-.05em", "textShadow": "var(--rgb)", "padding": ".04em 0 .08em"}}>
            {(v.footerChars || []).map((c, $index) => (
              <React.Fragment key={$index}>
                <span data-fchar="" aria-hidden="true" style={{"display": "inline-block"}}>
                  {c}
                </span>
              </React.Fragment>
            ))}
          </div>
          <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px 32px", "flexWrap": "wrap", "paddingTop": "24px", "borderTop": "1px solid var(--line)", "fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".16em", "textTransform": "uppercase", "color": "var(--mute)"}}>
            <span>
              {v.footer?.copyright}
            </span>
            <span style={{"display": "flex", "alignItems": "center", "gap": "6px"}}>
              {v.footer?.credit?.label}{" "}
              <a data-glitch="" href={v.footer?.credit?.url} target="_blank" rel="noopener noreferrer" style={{"display": "inline-flex", "alignItems": "center", "minHeight": "44px", "color": "var(--paper)", "textDecoration": "none"}}>
                {v.footer?.credit?.handle}
              </a>
            </span>
            <a data-magnetic="" href="#top" style={{"display": "flex", "alignItems": "center", "minHeight": "44px", "padding": "0 4px", "color": "var(--paper-dim)"}}>
              <span data-mag-inner="" data-scramble="" style={{"display": "inline-block"}}>
                {"Back to top \u2191"}
              </span>
            </a>
          </div>
        </div>
      </footer>
      {(v.ringOpen) ? (
        <>
          <div data-bb="ringWrap" aria-hidden="true" onClick={v.closeRingClick} style={{"position": "fixed", "inset": "0", "zIndex": "104", "background": "rgba(10,10,10,.94)", "display": "grid", "placeItems": "center", "perspective": "1100px", "overflow": "hidden", "opacity": "0"}}>
            <div data-bb="ring" style={{"position": "relative", "width": v.ringCardW, "aspectRatio": "9/16", "transformStyle": "preserve-3d", "willChange": "transform"}}>
              {(v.ringClips || []).map((rc, $index) => (
                <React.Fragment key={$index}>
                  <div style={{"position": "absolute", "inset": "0", "transform": rc?.tf, "backfaceVisibility": "hidden", "background": "var(--ink-2)", "overflow": "hidden", "outline": `1px solid ${rc?.edge ?? ""}`, "boxShadow": rc?.glow}}>
                    <img src={rc?.thumb} alt="" style={{"width": "100%", "height": "100%", "objectFit": "cover", "filter": "grayscale(1) contrast(1.25) brightness(.75)", "display": "block"}} />
                    <span style={{"position": "absolute", "left": "8px", "bottom": "8px", "fontFamily": "var(--f-mono)", "fontSize": "10px", "letterSpacing": ".16em", "textTransform": "uppercase", "color": "var(--paper)"}}>
                      {rc?.title}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </>
      ) : null}
      {(v.lbOpen) ? (
        <>
          <div data-bb="lb" role="dialog" aria-modal="true" aria-label={v.lb?.title} onClick={v.closeLb} style={{"position": "fixed", "inset": "0", "zIndex": "105", "background": "rgba(10,10,10,.97)", "display": "grid", "gridTemplateRows": "auto minmax(0,1fr) auto", "padding": "clamp(14px,2.5vw,32px)"}}>
            <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase"}}>
              <span style={{"color": "var(--signal)"}}>
                {v.lb?.counter}
              </span>
              <button className="dc5" data-glitch="" onClick={v.closeLb} style={{"minHeight": "48px", "padding": "0 4px", "background": "none", "border": "0", "cursor": "pointer", "fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase"}}>
                {"Close \u2715"}
              </button>
            </div>
            <div data-bb="lbbody" style={{"display": "grid", "placeItems": "center", "minHeight": "0", "overflow": "hidden", "padding": "12px 0"}}>
              {(v.lb?.isImage) ? (
                <>
                  <img onClick={v.stop} src={v.lb?.imgSrc} alt={v.lb?.alt} style={{"width": "auto", "height": "auto", "maxWidth": "min(100%,calc(100vw - 2 * clamp(14px,2.5vw,32px)))", "maxHeight": "calc(100svh - 2 * clamp(14px,2.5vw,32px) - 150px)", "objectFit": "contain", "filter": "grayscale(1) brightness(1.2) contrast(1.05)", "display": "block"}} />
                </>
              ) : null}
              {(v.lb?.isEmbed) ? (
                <>
                  <iframe onClick={v.stop} loading="lazy" src={v.lb?.embed} title={v.lb?.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen={true} style={{"width": v.lb?.frameW, "aspectRatio": v.lb?.ratio, "border": "0", "background": "#000", "filter": "grayscale(1) contrast(1.15)"}} />
                </>
              ) : null}
              {(v.lb?.isPlaceholder) ? (
                <>
                  <div onClick={v.stop} style={{"position": "relative", "width": "min(100%,calc((100vh - 200px)*16/9))", "aspectRatio": "16/9", "overflow": "hidden", "background": "var(--ink-2)", "display": "grid", "placeItems": "center"}}>
                    <img src={v.lb?.src} alt="" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "filter": "grayscale(1) contrast(1.2) brightness(.35)"}} />
                    <div style={{"position": "relative", "display": "grid", "gap": "16px", "justifyItems": "center", "textAlign": "center", "padding": "24px"}}>
                      <span style={{"fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase", "color": "var(--signal)"}}>
                        {"No signal \u00b7 placeholder"}
                      </span>
                      <span style={{"fontFamily": "var(--f-display)", "fontWeight": "700", "fontSize": "clamp(18px,2.4vw,32px)", "lineHeight": "1.15", "maxWidth": "640px"}}>
                        {v.lb?.title}
                      </span>
                      <a className="dc6" href={v.lb?.link} target="_blank" rel="noopener" style={{"padding": "14px 22px", "border": "1px solid var(--paper)", "fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase"}}>
                        {"Watch on "}{v.lb?.platform}{" \u2197"}
                      </a>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
            <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "minHeight": "48px", "paddingTop": "8px", "borderTop": "1px solid var(--line)"}}>
              <span style={{"flex": "1", "minWidth": "0", "fontSize": "clamp(14px,1.2vw,16px)", "lineHeight": "1.4", "color": "var(--paper)", "textWrap": "pretty"}}>
                {v.lb?.caption}
              </span>
              {(v.lb?.isImage) ? (
                <>
                  <div style={{"display": "flex", "gap": "8px"}}>
                    <button className="dc7" data-glitch="" onClick={v.prevLb} aria-label="Previous photo" style={{"width": "48px", "height": "48px", "background": "none", "border": "1px solid var(--line)", "cursor": "pointer", "fontFamily": "var(--f-mono)", "fontSize": "16px"}}>
                      {"\u2190"}
                    </button>
                    <button className="dc8" data-glitch="" onClick={v.nextLb} aria-label="Next photo" style={{"width": "48px", "height": "48px", "background": "none", "border": "1px solid var(--line)", "cursor": "pointer", "fontFamily": "var(--f-mono)", "fontSize": "16px"}}>
                      {"\u2192"}
                    </button>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
      <div data-bb="cursor" aria-hidden="true" style={{"position": "fixed", "left": "0", "top": "0", "zIndex": "99", "width": "12px", "height": "12px", "margin": "-6px 0 0 -6px", "borderRadius": "50%", "background": "#F2F2F2", "pointerEvents": "none", "opacity": "0", "willChange": "transform"}} />
      <div data-bb="cursorLabel" aria-hidden="true" style={{"position": "fixed", "left": "0", "top": "0", "zIndex": "99", "pointerEvents": "none", "opacity": "0", "fontFamily": "var(--f-mono)", "fontSize": "10px", "fontWeight": "500", "letterSpacing": ".16em", "textTransform": "uppercase", "color": "#0A0A0A", "whiteSpace": "nowrap"}} />
      <div data-bb="mascot" style={{"position": "fixed", "top": "clamp(6px,1.4vh,14px)", "right": "var(--gutter)", "zIndex": "95", "opacity": "0", "pointerEvents": "none", "willChange": "transform"}}>
        <div data-bb="bubble" role="status" aria-live="polite" style={{"position": "absolute", "top": "calc(100% + 10px)", "right": "0", "opacity": "0", "whiteSpace": "nowrap", "fontFamily": "var(--f-mono)", "fontSize": "11px", "fontWeight": "500", "letterSpacing": ".12em", "textTransform": "uppercase", "background": "var(--paper)", "color": "var(--ink)", "padding": "7px 10px", "boxShadow": "3px 3px 0 var(--signal)"}} />
        <div data-bb="mascotBody" style={{"willChange": "transform"}}>
          <button data-bb="mascotBtn" data-cursor={v.mascotCursor} onClick={v.toggleMenu} onPointerDown={v.mascotDown} onPointerUp={v.mascotUp} onPointerLeave={v.mascotUp} onPointerCancel={v.mascotUp} onContextMenu={v.noCtx} aria-label={v.menuAria} aria-expanded={v.menuOpen} aria-haspopup="dialog" style={{"pointerEvents": "auto", "display": "block", "minWidth": "44px", "minHeight": "44px", "padding": "0", "border": "0", "background": "none", "cursor": "pointer"}}>
            <span data-bb="mascotImg" style={{"position": "relative", "display": "block", "height": "clamp(52px,7.5vh,76px)", "aspectRatio": "230/365", "filter": "drop-shadow(0 0 8px rgba(225,48,28,.25))"}}>
              {(v.mascot?.frameList || []).map((fr, $index) => (
                <React.Fragment key={$index}>
                  <img data-frame={fr?.key} src={fr?.src} alt="" draggable={false} style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "imageRendering": "pixelated", "visibility": fr?.vis}} />
                </React.Fragment>
              ))}
            </span>
          </button>
        </div>
        <span data-bb="mascotShadow" aria-hidden="true" style={{"position": "absolute", "left": "12%", "right": "12%", "bottom": "-4px", "height": "6px", "borderRadius": "50%", "background": "rgba(0,0,0,.6)", "filter": "blur(3px)"}} />
      </div>
      {(v.miniOn) ? (
        <>
          <div data-bb="mini" style={{"position": "fixed", "right": "max(clamp(20px,2.6vw,36px),env(safe-area-inset-right))", "bottom": "max(clamp(20px,3.2vh,36px),env(safe-area-inset-bottom))", "zIndex": "101", "width": "44px", "height": "44px", "pointerEvents": "none"}}>
            <div data-bb="fab" style={{"position": "absolute", "inset": "0", "willChange": "transform"}}>
              <button className="dc9" data-glitch="" onClick={v.togglePlay} aria-label={v.playAria} aria-pressed={v.playing} style={{"position": "absolute", "inset": "0", "width": "44px", "height": "44px", "borderRadius": "50%", "border": "0", "padding": "0", "background": "var(--signal)", "display": "grid", "placeItems": "center", "cursor": "pointer", "pointerEvents": "auto", "boxShadow": "0 0 10px rgba(255,65,40,.35)", "transition": "box-shadow .25s"}}>
                {(v.notPlaying) ? (
                  <>
                    <span style={{"display": "block", "width": "0", "height": "0", "borderLeft": "11px solid var(--ink)", "borderTop": "7px solid transparent", "borderBottom": "7px solid transparent", "marginLeft": "3px"}} />
                  </>
                ) : null}
                {(v.playing) ? (
                  <>
                    <span style={{"display": "flex", "gap": "4px"}}>
                      <span style={{"width": "4px", "height": "13px", "background": "var(--ink)"}} />
                      <span style={{"width": "4px", "height": "13px", "background": "var(--ink)"}} />
                    </span>
                  </>
                ) : null}
              </button>
              <svg aria-hidden="true" viewBox="0 0 64 64" style={{"position": "absolute", "left": "-4px", "top": "-4px", "width": "52px", "height": "52px", "transform": "rotate(-90deg)", "pointerEvents": "none", "overflow": "visible"}}>
                <circle cx="32" cy="32" r="30" fill="none" stroke="rgba(242,242,242,.14)" strokeWidth="2" />
                <circle data-bb="fabRing" cx="32" cy="32" r="30" fill="none" stroke="#14A3A8" strokeWidth="2" strokeDasharray="188.5" strokeDashoffset="188.5" style={{"filter": "drop-shadow(0 0 4px rgba(20,163,168,.8))"}} />
              </svg>
            </div>
          </div>
        </>
      ) : null}
      {(v.bkOpen) ? (
        <>
          <div data-bb="bk" role="dialog" aria-modal="true" aria-label="Beat back with Lil Benji" style={{"position": "fixed", "inset": "0", "zIndex": "97", "display": "grid", "gridTemplateRows": "auto minmax(0,1fr) auto", "gap": "clamp(12px,2vh,24px)", "padding": "clamp(16px,3vh,36px) var(--gutter)", "background": "rgba(10,10,10,.97)", "color": "var(--paper)", "touchAction": "manipulation", "userSelect": "none", "WebkitUserSelect": "none"}}>
            <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase"}}>
              <span style={{"color": "var(--signal)"}}>
                {v.bk?.title}
              </span>
              <span style={{"display": "flex", "gap": "clamp(12px,2.4vw,28px)", "color": "var(--mute)", "fontVariantNumeric": "tabular-nums"}}>
                <span>
                  {"Round "}
                  <span style={{"color": "var(--paper)"}}>
                    {v.bk?.round}
                  </span>
                </span>
                <span>
                  {"Best "}
                  <span style={{"color": "var(--paper)"}}>
                    {v.bk?.best}
                  </span>
                </span>
              </span>
              <button className="dc10" data-glitch="" onClick={v.closeBk} style={{"minHeight": "44px", "padding": "0 4px", "background": "none", "border": "0", "cursor": "pointer", "fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase", "color": "var(--paper)"}}>
                {"Exit \u2715"}
              </button>
            </div>
            <div style={{"display": "grid", "placeItems": "center", "minHeight": "0"}}>
              <div style={{"position": "relative", "height": "min(100%,560px)", "maxHeight": "calc(100vw * 365 / 230 * .7)", "aspectRatio": "230/365"}}>
                <div data-bb="bkBody" style={{"position": "absolute", "inset": "0", "transformOrigin": "50% 100%"}}>
                  <img src={v.mascot?.frames?.smile} alt="" draggable={false} style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "imageRendering": "pixelated", "filter": "drop-shadow(0 0 28px rgba(225,48,28,.28))"}} />
                </div>
                <span data-bb="bkWave" aria-hidden="true" style={{"position": "absolute", "left": "46%", "top": "32%", "width": "24%", "aspectRatio": "1", "translate": "-50% -50%", "border": "3px solid var(--signal)", "borderRadius": "50%", "opacity": "0", "pointerEvents": "none"}} />
                <span data-bb="bkWave2" aria-hidden="true" style={{"position": "absolute", "left": "46%", "top": "32%", "width": "24%", "aspectRatio": "1", "translate": "-50% -50%", "border": "2px solid var(--paper)", "borderRadius": "50%", "opacity": "0", "pointerEvents": "none"}} />
                <span data-bb="bkWord" aria-hidden="true" style={{"position": "absolute", "left": "46%", "top": "24%", "opacity": "0", "pointerEvents": "none", "whiteSpace": "nowrap", "fontFamily": "var(--f-display)", "fontWeight": "800", "fontSize": "clamp(22px,4vh,40px)", "letterSpacing": "-.01em", "textTransform": "uppercase", "color": "var(--signal)", "textShadow": "-2px 0 rgba(242,242,242,.35)"}} />
                {(v.bkZones || []).map((z, $index) => (
                  <React.Fragment key={$index}>
                    <button data-bkzone={z?.i} onPointerDown={z?.hit} tabIndex="-1" aria-hidden="true" style={{"position": "absolute", "left": "-10%", "right": "-10%", "top": z?.top, "height": z?.h, "padding": "0", "border": "0", "background": "rgba(225,48,28,0)", "cursor": "pointer"}} />
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div style={{"display": "grid", "justifyItems": "center", "gap": "14px"}}>
              <p data-bb="bkMsg" role="status" aria-live="polite" style={{"margin": "0", "minHeight": "1.4em", "textAlign": "center", "fontFamily": "var(--f-mono)", "fontSize": "12px", "letterSpacing": ".16em", "textTransform": "uppercase", "color": "var(--paper-dim)", "textWrap": "pretty"}}>
                {v.bk?.msg}
              </p>
              <div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "center", "gap": "8px"}}>
                {(v.bkZones || []).map((z, $index) => (
                  <React.Fragment key={$index}>
                    <button data-bkkey={z?.i} onClick={z?.click} aria-label={z?.aria} style={{"display": "flex", "alignItems": "center", "gap": "10px", "minHeight": "44px", "padding": "0 14px", "background": "#141414", "border": "1px solid var(--line)", "cursor": "pointer", "fontFamily": "var(--f-mono)", "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--paper)"}}>
                      <span style={{"color": "var(--mute)"}}>
                        {z?.key}
                      </span>
                      <span>
                        {z?.label}
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
              {(v.bkOver) ? (
                <>
                  <button data-glitch="" onClick={v.againBk} style={{"minHeight": "44px", "padding": "0 22px", "background": "var(--signal)", "border": "0", "cursor": "pointer", "fontFamily": "var(--f-mono)", "fontSize": "11px", "fontWeight": "500", "letterSpacing": ".18em", "textTransform": "uppercase", "color": "var(--ink)"}}>
                    {"Go again"}
                  </button>
                </>
              ) : null}
            </div>
            <span aria-hidden="true" style={{"position": "absolute", "inset": "0", "pointerEvents": "none", "background": "repeating-linear-gradient(to bottom,transparent 0 2px,rgba(0,0,0,.35) 2px 3px)"}} />
          </div>
        </>
      ) : null}
      <div data-bb="hitFlash" aria-hidden="true" style={{"position": "fixed", "inset": "0", "zIndex": "99", "pointerEvents": "none", "opacity": "0", "background": "linear-gradient(90deg,rgba(225,48,28,.55),rgba(242,242,242,.18) 50%,rgba(225,48,28,.55))", "mixBlendMode": "screen"}} />
      <div aria-hidden="true" style={{"pointerEvents": "none", "position": "fixed", "inset": "0", "zIndex": "210"}}>
        <div data-bb="scan" style={{"position": "absolute", "inset": "0", "background": "repeating-linear-gradient(to bottom,rgba(0,0,0,0) 0 2px,rgba(0,0,0,.95) 2px 3px)", "opacity": v.scanOpacity}} />
        <div style={{"position": "absolute", "inset": "0", "background": "repeating-linear-gradient(to right,rgba(225,48,28,.05) 0 1px,rgba(242,242,242,.03) 1px 2px,transparent 2px 3px)", "opacity": v.grille}} />
        {(v.glOn) ? (
          <>
            <canvas data-bb="crtgl" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "display": "block"}} />
          </>
        ) : null}
        {(v.cssFallback) ? (
          <>
            <div data-bb="grain" style={{"position": "absolute", "inset": "-100%", "opacity": v.grainOpacity, "mixBlendMode": "overlay", "backgroundImage": "url(&quot", "data": "image/svg+xml", "utf8,<svg xmlns='http": "//www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>&quot;)"}} />
            <div style={{"position": "absolute", "inset": "0", "background": "radial-gradient(130% 100% at 50% 50%,transparent 50%,rgba(0,0,0,.55) 85%,rgba(0,0,0,.9) 100%)", "opacity": v.vignetteOpacity}} />
            <div style={{"position": "absolute", "inset": "0", "borderRadius": "clamp(14px,2.2vw,30px)", "boxShadow": "0 0 0 80px #000,inset 0 0 24px rgba(0,0,0,.8)", "opacity": v.crt}} />
          </>
        ) : null}
      </div>
    </div>
    </>
  );
}
