


try {


void function () {
  if (typeof GSPet === "undefined" || !GSPet || !GSPet.help || typeof GSPet.help.content !== "function") return
  GSPet.help.content({ v: 1, checked: "2026-11-29",
  topics: {
    "ch:sec-0": { t: "Overview", sign: "bang",
      explain: "GyroSplat stores one 5D snapshot of plasma turbulence as a sum of small soft blobs called splats. The potential and the heat flux follow from exact formulas of the stored parameters, so we can fit them directly. With a file 302× smaller than the raw snapshot, GyroSplat gives the best potential of all codes compared and a flux error below 10⁻⁶.",
      show: [{ to: "ovw-more", label: "Open the fold The method in four steps" }], deeper: ["paper", "code"], outside: ["hf-3dgs"] },
    "ch:sec-1": { t: "5D data too large to keep", sign: "q",
      explain: "A tokamak holds a plasma at about 150 million degrees, and turbulence carries heat out of it. Codes such as GKW simulate this turbulence, and each computed state is a 5D snapshot, 89 MB for this small run. A run computes hundreds of them, too many to keep, so they are deleted and only a few diagnostics remain. We want files small enough to keep that still give the potential and the heat flux right.",
      show: [{ to: "sz-fold", label: "Open the fold Snapshot sizes" }], deeper: ["gkw-2009", "gyroswin-paper"], outside: ["iter-fusion"] },
    "ch:sec-2": { t: "5D splats for gyrokinetics", sign: "q",
      explain: "Gaussian splatting builds a 3D scene from many soft blobs. We use the same idea on the 5D grid of a snapshot, but we add the splats with signed amplitudes instead of blending them, so δf is linear in the amplitudes. At 302× a snapshot holds 6,936 splats, 73,732 parameters in place of 22.3 million values.",
      show: [{ to: "figS1", label: "Show the figure One splat in velocity and in position" }, { to: "figS2-fold", label: "Open the fold Line fit" }, { to: "figSum-fold", label: "Open the fold Decoding" }],
      deeper: ["kerbl-2023", "code"], outside: ["inria-3dgs", "westover-1990"] },
    "ch:sec-3": { t: "Gabor splats and exact physics", sign: "q",
      explain: "Smooth splats miss the fine waves at high modes, and these waves carry part of the heat flux. A Gabor splat multiplies a splat by a wave along y, so it sits at one place and around one mode. Because the file is linear in the amplitudes, the potential and the heat flux follow from matrices, exactly and with their gradients.",
      show: [{ to: "figG5", label: "Show the figure The Gabor splat of GyroSplat" }, { to: "fig5-more", label: "Open the fold Gabor from Gaussians" }, { to: "fig7-fold", label: "Open the fold Splat pairs" }, { to: "fig6-fold", label: "Open the fold Gaussian–Gabor comparison" }],
      deeper: ["watanabe-2025", "paper"], outside: ["wurster-2024"] },
    "ch:sec-4": { t: "Comparison", sign: "bang",
      explain: "Every code gets about the same number of bytes, and we compare four quantities as medians over 39 held-out snapshots. Classical compressors, autoencoders and neural fields take part, and we refine several of them with the same physics objective. GyroSplat has the lowest flux error among the codes swept over all sizes and the best potential from 600× to 100×.",
      show: [{ to: "fig9-fold", label: "Open the fold One snapshot" }, { to: "fig10-fold", label: "Open the fold Transport" }, { to: "fig12-fold", label: "Open the fold Spectral bias" }],
      deeper: ["pinc-paper", "paper"], outside: ["neural-compression-2023"] },
    "ch:sec-5": { t: "The heat flux, splat by splat", sign: "bang",
      explain: "Because the code is linear, any subset of splats can be decoded on its own. With all splats on, 53 % of the heat flux comes from pairs of base Gaussians and 46 % from pairs of a base and a Gabor splat. The Gabor splats alone carry almost no heat flux, yet removing them removes half of it.",
      show: [{ to: "fig13-fold", label: "Open the fold Group by group" }, { to: "fig14", label: "Show the figure GyroSplat Playground" }], deeper: ["code"] },
    "ch:sec-6": { t: "Summary and limitations", sign: "dots",
      explain: "At 302× the 266 saturated snapshots of one run fit in 78 MB, less than one raw snapshot. The potential PSNR is 27.7 dB, the flux error 5.2×10⁻⁷ and κ/κtruth 0.98. The limits are one view of the flux, an encoding of 169 s per snapshot, twice as long as the neural field with physics, and one family of electrostatic data.",
      show: [{ to: "fig11", label: "Show the figure Quality by file size, 1000× to 100×" }], deeper: ["paper"], outside: ["dimits-2000"] },
    "ch:related": { t: "Related projects", sign: "dots",
      explain: "GyroSplat is part of neural-gyrokinetics, our collection of machine-learning work on gyrokinetic turbulence. GyroSwin is a 5D neural surrogate, PINC compresses plasma data with physics-informed networks, GyroFlow samples statistically steady turbulence and gyaradax is a differentiable solver. The neural field with physics of PINC is one of our baselines.",
      deeper: ["neugk", "gyroswin-paper", "pinc-paper"] },
    "ch:bibtex": { t: "Citation", sign: "dots",
      explain: "The entry cites the workshop paper of GyroSplat at the RPS workshop of NeurIPS 2026. The button Copy BibTeX puts it on the clipboard.",
      show: [{ to: "cite", label: "Show the BibTeX entry" }], deeper: ["paper", "code"] },
    "ch:sec-9": { t: "References", sign: "dots",
      explain: "The list holds the works the blog post cites, from the 1946 paper on Gabor functions to the code GKW that made the data. All results are medians over 39 held-out snapshots, and a quantity can differ a little between figures that use different runs. The flux error of GyroSplat at 302× ranges from 5.1 to 7.6×10⁻⁷.",
      deeper: ["gkw-2009", "brizard-hahm-2007", "chen-2016", "kerbl-2023"], outside: ["gabor-1946", "rahaman-2019", "tancik-2020"] },

    "fig:figM": { t: "A plasma snapshot and its stored file", sign: "q",
      explain: "Left of the divider is the simulation, right of it the slice decoded from our 295 KB file, 302 times smaller than the 89 MB snapshot. The buttons switch the map between δf, the potential and the heat flux, and the button in its corner plays ten saved snapshots in a loop. Beside it, Compare sets five codes of the same size next to the ground truth, by the heat flux of the small eddies or by the field in a rectangle.",
      show: [{ to: "fig1", label: "Show the figure From a simulated tokamak to one snapshot" }, { to: "ovw-more", label: "Open the fold The method in four steps" }], deeper: ["paper"] },
    "fig:fig1": { t: "From a simulated tokamak to one snapshot", sign: "q",
      explain: "The simulation covers a thin tube that follows one magnetic field line around the tokamak. Straightened, the tube is a stack of 16 slices, and each slice holds a map of δf for each of the 32 × 8 velocities. That makes 22.3 million values, 89 MB for one snapshot.",
      show: [{ to: "f1-pos", label: "Open the fold The three position dimensions" }, { to: "f1-more", label: "Open the fold The two velocity dimensions" }], deeper: ["gkw-2009"], outside: ["iter-tokamak", "beer-1995"] },
    "fig:fig2": { t: "From δf to potential and heat flux", sign: "q",
      explain: "The field solve turns δf into the potential φ, which makes the plasma drift. The radial part of this drift, outward or inward, times the energy of the ions gives the heat flux at each point, and summed per mode it gives the flux spectrum. Every mode carries heat outward and inward at once, here 83.6 out and 25.0 in for a net of 58.7 at t = 181.2.",
      show: [{ to: "f2-form", label: "Open the fold Gyrokinetic equations" }, { to: "kx-fold", label: "Open the fold An example for κ" }], deeper: ["neugk"], outside: ["gong-2022"] },
    "fig:figS2": { t: "A line of δf fitted with splats", sign: "q",
      explain: "One line of real δf, 64 points along y, is fitted in your browser. Each new splat goes where the error is largest, then 150 steps of the Adam optimizer adjust every centre, width and amplitude. The power per mode in panel c shows that the splats follow the data at low modes and stay below it at high modes.",
      show: [{ to: "fig3", label: "Show the figure The flux spectrum of plain Gaussian splats" }, { to: "figS2-fold", label: "Open the fold Line fit" }] },
    "fig:figS1": { t: "One splat in velocity and in position", sign: "q",
      explain: "A splat is a velocity blob times a position blob. The velocity blob needs 5 parameters, a centre and a shape over v∥ and μ, and the position blob 9, a centre and a shape over s, x and y. With a complex amplitude of 2 parameters, one splat stores 16. In panel d the play button adds up 174 Gaussian splats to a real slice of δf.",
      show: [{ to: "figSum-fold", label: "Open the fold Decoding" }, { to: "figS1-fold", label: "Open the fold Base splat" }], deeper: ["kerbl-2023"], outside: ["hf-3dgs"] },
    "fig:figSum": { t: "Decoding the splats into δf", sign: "q",
      explain: "To decode, every splat is drawn on the grid, scaled by its amplitude, and all are added. Orange layers add and teal layers subtract. A few splats give the broad shape and the low modes, and the fine waves at high modes come last.",
      show: [{ to: "figS2-fold", label: "Open the fold Line fit" }, { to: "figSum-fold", label: "Open the fold Decoding" }], outside: ["westover-1990", "gaussianimage-2024"] },
    "fig:fig3": { t: "Flux spectrum of plain Gaussian splats", sign: "q",
      explain: "Each button adds a term to what plain Gaussian splats are fitted to. With δf alone the potential and the flux are poor, and adding the potential fixes the potential but not the high modes. Forcing the flux with Gauss–Newton gets the spectrum but loses the potential. Smooth splats learn the low modes first, the spectral bias.",
      show: [{ to: "figG1", label: "Show the figure The Gabor function" }, { to: "fig12-fold", label: "Open the fold Spectral bias" }], deeper: ["paper"], outside: ["tancik-2020", "rahaman-2019"] },
    "fig:figG1": { t: "The Gabor function", sign: "q",
      explain: "A Gabor function is a Gaussian times a wave. The Gaussian sets where it sits and the wave sets its frequency, so it is local in space and in frequency. A narrower envelope spreads over more modes, and the wave only shifts this band. Try the two sliders.",
      show: [{ to: "figG5", label: "Show the figure The Gabor splat of GyroSplat" }, { to: "fig5-more", label: "Open the fold Gabor from Gaussians" }], outside: ["gabor-1946"] },
    "fig:figG5": { t: "The Gabor splat of GyroSplat", sign: "q",
      explain: "Folded, the figure shows only its formula, a velocity blob times a position blob times a wave along y. Expand opens the panels, where each part can be moved and shaped. The wave adds one parameter, its mode ky, so a Gabor splat stores 17 parameters. Panels e and f show, with the field solve of GKW, how the wave moves the potential from mode 0 into modes that carry heat flux.",
      show: [{ to: "fig5-more", label: "Open the fold Gabor from Gaussians" }, { to: "fig7-fold", label: "Open the fold Splat pairs" }], deeper: ["watanabe-2025"], outside: ["wurster-2024"] },
    "fig:fig5": { t: "A Gabor splat built from Gaussians", sign: "q",
      explain: "This 1D schematic tests how well plain Gaussians imitate one Gabor splat. It fits one Gabor splat on a line of 64 cells with N Gaussians by least squares. With 3 Gaussians, 48 parameters, the spectrum still has an error of 19.0 %, while the Gabor splat needs 17 parameters.",
      show: [{ to: "figG1", label: "Show the figure The Gabor function" }, { to: "fig5-more", label: "Open the fold Gabor from Gaussians" }] },
    "fig:fig4": { t: "The wave and the modes of the potential", sign: "q",
      explain: "A splat without a wave puts nearly all of its potential into mode 0, which carries no heat flux. A wave along y moves the potential into the modes that can carry it. The field solve of GKW runs in your browser, checked against the solver to 10⁻⁶.",
      show: [{ to: "figG5", label: "Show the figure The Gabor splat of GyroSplat" }], outside: ["diamond-2005"] },
    "fig:fig7": { t: "Heat flux from pairs of splats", sign: "q",
      explain: "One splat alone carries no heat flux. Two splats with different velocity profiles do, outward or inward depending on how their waves line up, which the phase slider changes. The flux matrix holds one complex number per pair. The flux of all splats is aᴴAa, the sum of the entries weighted by the amplitudes.",
      show: [{ to: "f14-hc", label: "Open the fold Cold and hot splats" }, { to: "fig7-fold", label: "Open the fold Splat pairs" }], deeper: ["paper"] },
    "fig:fig6": { t: "Gaussian and Gabor splats on a slice", sign: "q",
      explain: "The same real slice is refitted with Gaussian splats only and with Gabor splats only, at the same count. The table below gives the 5D results at the matching file size. Plain Gaussian splats reach a field PSNR of 39.3 dB but a potential PSNR of only 7.4 dB, while GyroSplat gives 37.6 dB and 27.7 dB.",
      show: [{ to: "figG5", label: "Show the figure The Gabor splat of GyroSplat" }, { to: "fig6-fold", label: "Open the fold Gaussian–Gabor comparison" }] },
    "fig:figSt": { t: "The three fitting stages", sign: "q",
      explain: "Stage 1 fits base Gaussian splats to δf and then adds the potential to the loss. Stage 2 adds Gabor splats and fits both groups with the heat flux in the loss. Stage 3 moves only the Gabor amplitudes with Gauss–Newton steps, which brings the flux error from 1.4×10⁻⁴ to 5.1×10⁻⁷.",
      show: [{ to: "st-more", label: "Open the fold The three stages" }], deeper: ["paper", "code"], outside: ["nocedal-2006"] },
    "fig:fig11": { t: "Quality by file size, 1000× to 100×", sign: "q",
      explain: "Every code of the sweep is measured at eight file sizes, from 1000× to 100× smaller than the raw snapshot, and the buttons switch between the four quantities. GyroSplat has the best potential PSNR from 600× to 100×, and the neural field with physics leads at 1000× and 800×. For κ the chart shows how far κ/κtruth lies from 1 on a log scale, so lower is better there.",
      show: [{ to: "f11-data", label: "Open the fold Table" }, { to: "fig9-fold", label: "Open the fold One snapshot" }], deeper: ["paper"] },
    "fig:fig9": { t: "Every code on one snapshot", sign: "q",
      explain: "Every code stores the same snapshot in about the same number of bytes, 294,928 for GyroSplat at 302×. The table gives the four quantities as medians over 39 test snapshots, with ± for the spread between snapshots. Below it you can open the decoded snapshot of each code next to the ground truth.",
      show: [{ to: "f9-imgs", label: "Open the fold Decoded snapshots" }, { to: "fig9-fold", label: "Open the fold One snapshot" }], deeper: ["pinc-paper"], outside: ["vqvae-2017"] },
    "fig:fig10": { t: "Same net heat flux, different transport", sign: "q",
      explain: "At 142× refined Haar wavelets match the net heat flux of this snapshot to four digits. Yet together they move about four times as much heat outward and inward as the ground truth, which the flux error alone cannot show but κ can. Over 39 snapshots at 302× their median κ/κtruth is 15.8, while GyroSplat keeps the balance.",
      show: [{ to: "kx-fold", label: "Open the fold An example for κ" }, { to: "fig10-fold", label: "Open the fold Transport" }] },
    "fig:fig12": { t: "Spectral bias in the other codes", sign: "q",
      explain: "Each curve divides the flux a code keeps in one mode by the true flux, summed over 39 snapshots at 302×, so 1 keeps the mode and 0 loses it. Half of the flux is lost from about mode 7 for plain splats, 10 for the neural field and 19 for Fourier with our refinement. GyroSplat keeps the flux in every mode.",
      show: [{ to: "fig3", label: "Show the figure The flux spectrum of plain Gaussian splats" }, { to: "fig12-fold", label: "Open the fold Spectral bias" }], outside: ["rahaman-2019"] },
    "fig:fig13": { t: "The 302× fit, group by group", sign: "q",
      explain: "This is our archived 302× code of the example snapshot of the paper, 6,936 splats, decoded on a CPU. The chips switch the base Gaussians and the Gabor splats of each of the seven wave modes on and off. For every combination the metrics and the flux spectrum are exact, as we checked against direct decoding.",
      show: [{ to: "fig14", label: "Show the figure GyroSplat Playground" }, { to: "fig13-fold", label: "Open the fold Group by group" }], deeper: ["code"] },
    "fig:fig14": { t: "GyroSplat Playground", sign: "bang",
      explain: "Place up to six splats and see the potential and the heat flux they make, computed with the field solve and flux integrand of GKW in your browser. Try one splat, then two with the same velocity profile, then a cold and a hot one. Two splats with the same profile carry no heat flux, whatever their shapes.",
      show: [{ to: "f14-hc", label: "Open the fold Cold and hot splats" }, { to: "fig14-fold", label: "Open the fold Playground" }], deeper: ["code"] },

    "fold:ovw-more": { t: "The method in four steps", sign: "bang",
      explain: "We write δf as a sum of splats, each a velocity blob times a position blob. We fit base splats, then Gabor splats with the flux in the loss, then refine the flux. The file keeps only the geometry θ and the amplitudes a of the splats, and δf, the potential and the flux spectrum follow from formulas in them.",
      show: [{ to: "figSt", label: "Show the figure The three fitting stages" }], deeper: ["paper", "code"] },
    "fold:f1-pos": { t: "The three position dimensions", sign: "q",
      explain: "The simulation covers a thin tube that follows one magnetic field line around the tokamak. Its three position dimensions are s along the field line (16 slices), x across the magnetic surfaces and y within them. Panels a and b go from the tokamak to the tube and to one snapshot on its slices.",
      show: [{ to: "f1-more", label: "Open the fold The two velocity dimensions" }], deeper: ["gkw-2009"] },
    "fold:figS1-fold": { t: "Base splat", sign: "q",
      explain: "One 5D splat is a velocity blob over v∥ and μ with 5 parameters times a position blob over s, x and y with 9 parameters. A complex amplitude of 2 parameters scales it, 16 parameters in all. Panels a to c are schematic, and every blob can be dragged. In panel d the play button adds up 174 Gaussian splats to a real slice of δf.",
      show: [{ to: "figGS-fold", label: "Open the fold Gaussian splat" }, { to: "figS2-fold", label: "Open the fold Line fit" }], deeper: ["paper"] },
    "fold:fig14-fold": { t: "Playground", sign: "bang",
      explain: "Here you place up to six splats, each a velocity blob times a position blob times a wave along y. Your browser computes their potential, their flux spectrum and the heat flux of every pair with the field solve and flux integrand of GKW. The buttons on top load examples, such as two splats with the same velocity or a cold and a hot one in phase. Two splats with the same velocity profile carry no heat flux together.",
      show: [{ to: "fig7-fold", label: "Open the fold Splat pairs" }, { to: "f14-hc", label: "Open the fold Cold and hot splats" }], deeper: ["code"] },
    "fold:figGS-fold": { t: "Gaussian splat", sign: "q",
      explain: "A Gaussian splat is a smooth bump with three parameters in 1D, a centre, a width and an amplitude that can be negative. In panel b three of them add up, and the switch shows the splats or only their sum. Drag the dot on a splat to move it, press Train to fit all three to the target, and Reset to start again. In 2D, panel c, a splat is a hill with six parameters.",
      show: [{ to: "figS1-fold", label: "Open the fold Base splat" }, { to: "figS2-fold", label: "Open the fold Line fit" }], deeper: ["kerbl-2023"], outside: ["hf-3dgs"] },
    "fold:f1-more": { t: "The two velocity dimensions", sign: "q",
      explain: "An ion runs along the field line and circles around it. v∥ is its velocity along the line and μ the size of its ring. Small rings belong to slow, cold ions and large rings to fast, hot ones. At every point of the map the snapshot stores a table of 32 × 8 values, one for each velocity along the line and ring size.",
      show: [{ to: "f2-vel", label: "Open the fold Cold and hot ions" }], deeper: ["chen-2016"] },
    "fold:f2-form": { t: "Gyrokinetic equations", sign: "q",
      explain: "The gyrokinetic equation, a reduced form of the Vlasov–Maxwell system, moves δf forward in time. From one snapshot we compute two things. The potential is a sum over velocity and one division per mode, so it is linear in δf. The heat flux multiplies an energy-weighted sum of δf with the drift from φ, so δf enters twice and twice the δf gives four times the flux.",
      show: [{ to: "fig2", label: "Show the figure From δf to the potential and the heat flux" }], deeper: ["gyroswin-blog", "gkw-2009", "brizard-hahm-2007"], outside: ["frieman-chen-1982", "krommes-2012"] },
    "fold:f2-vel": { t: "Cold and hot ions", sign: "q",
      explain: "Both quantities sum δf over velocity, with different weights. For the potential every ion counts once, so slow ions on small rings, where δf is largest, matter most. The heat flux weights each ion by its energy, so fast ions on large rings count many times more, and 93 % of the net heat flux comes from μ between 0.9 and 2.1.",
      show: [{ to: "f14-hc", label: "Open the fold Cold and hot splats" }], deeper: ["brizard-hahm-2007", "chen-2016"] },
    "fold:sz-fold": { t: "Snapshot sizes", sign: "q",
      explain: "One snapshot of this small grid is 89 MB, 22.3 million values, and GKW wrote 63 GB for the whole run, which took 100 CPU core-hours. Runs for a reactor add magnetic fluctuations, more particle species and finer grids, and each of these makes the data larger. The chart compares the sizes on a log scale.",
      show: [{ to: "figM", label: "Show the figure A plasma snapshot and its stored file" }], deeper: ["pinc-paper"] },
    "fold:kx-fold": { t: "An example for κ", sign: "q",
      explain: "Four rows of one snapshot at 142× show the heat going out, coming back and the net. PCA gets the net wrong, 17.3 where the ground truth has 39.6. Refined Haar wavelets get the net right but move about four times as much heat both ways, so κ is 7.37 instead of 1.86. GyroSplat matches the net and both parts.",
      show: [{ to: "fig10", label: "Show the figure Same net heat flux, different transport" }], deeper: ["paper"] },
    "fold:f7-more": { t: "The flux matrix", sign: "q",
      explain: "The flux matrix has one entry for each pair of splats, here for up to 16 splats with cold, warm and hot profiles and wave modes 2 to 8. Its diagonal is zero, since one splat alone carries no heat flux. The flux of all splats is the sum of the pair terms, checked here against the solver.",
      show: [{ to: "fig13", label: "Show the figure The 302× fit, group by group" }], deeper: ["code"] },
    "fold:f11-snap": { t: "Decoded snapshots of every code", sign: "bang",
      explain: "This opens the decoded snapshots of every code at 302× or 142×. They sit in the fold One snapshot, below the table of all codes at one file size.",
      show: [{ to: "f9-imgs", label: "Open the fold Decoded snapshots" }] },
    "fold:f9-imgs": { t: "Decoded snapshots", sign: "bang",
      explain: "Each tile is the example snapshot decoded from one code, next to the ground truth. You can show δf, the potential, where heat flows, or the flux spectrum, at 302× or 142×. A small error in δf can still come with a wrong potential or a wrong flux.",
      show: [{ to: "f9-notes", label: "Open the fold Notes" }, { to: "f9-tbl", label: "Show the table of all codes at one file size" }] },
    "fold:f9-notes": { t: "Notes on the tiles and the table", sign: "q",
      explain: "The tiles decode the example snapshot of the paper, while the table gives medians over all 39 test snapshots, so a tile and its row can differ a little. At 302× and 142× we use the runs of the main table of the paper, and other sizes come from its size sweep. Autoencoders exist at 302× only.",
      show: [{ to: "f9-tbl", label: "Show the table of all codes at one file size" }], deeper: ["paper"] },
    "fold:f14-ed": { t: "Sliders for one splat", sign: "q",
      explain: "The sliders set the selected splat, its cold or hot velocity profile, its wave mode from none to 8, its amplitude, phase, rotation, width and position. Turning the phase slides its wave along y and can flip the sign of the heat flux of a pair.",
      show: [{ to: "fig7", label: "Show the figure Heat flux from pairs of splats" }] },
    "fold:f14-hc": { t: "Cold and hot splats", sign: "q",
      explain: "A cold profile sits at small μ with a narrow spread of speeds, a hot one at larger μ with a wider spread and more energy. Two splats with the same profile carry no heat flux together, whatever their shapes. A cold and a hot splat can carry heat flux together, depending on their relative phase. The real snapshot also carries its heat at higher energies.",
      show: [{ to: "f2-vel", label: "Open the fold Cold and hot ions" }], deeper: ["chen-2016"] },

    "eq:gk": { t: "The gyrokinetic equation", sign: "q", at: "∂f∂t",
      explain: "The equation tells how δf changes in time. Ions stream along the field line and drift across it, a force slows those that enter a stronger field, and the drift caused by the potential adds the nonlinear term that produces the turbulence. S is the source term for collisions.",
      show: [{ to: "f2-form", label: "Open the fold Gyrokinetic equations" }], deeper: ["gyroswin-blog", "gkw-2009"], outside: ["krommes-2012", "frieman-chen-1982"] },
    "eq:field": { t: "The field equation", sign: "q", at: "φ(k) = n(k) / D(k)",
      explain: "First δf is summed over velocity, each ion averaged over its ring by the Bessel function J0, which gives the density n. Then each mode of the density is divided by a fixed factor D(k) that does not depend on δf. A sum and a division by a fixed number are linear, so twice the δf gives twice the potential.",
      show: [{ to: "fig2", label: "Show the figure From δf to the potential and the heat flux" }], deeper: ["gkw-2009"], outside: ["dlmf-bessel"] },
    "eq:flux": { t: "The heat flux formula", sign: "q", at: "ε J0 δf dv ]*",
      explain: "For each mode, the energy-weighted sum of δf over velocity is paired with minus the slope of φ along y, which is, up to a constant, the drift out of the plasma. The real part of their product, summed over s and x, is the heat flux of that mode. δf enters twice, so the flux is quadratic and every pair of terms adds to it.",
      show: [{ to: "fig3", label: "Show the figure The flux spectrum of plain Gaussian splats" }], deeper: ["gkw-2009"] },
    "eq:linear": { t: "Potential and flux of a sum of splats", sign: "q", at: "φ = Σi ai φi",
      explain: "If δf is a sum of splats with amplitudes a, the potential is the same sum of the potentials of the single splats. The flux becomes a sum over pairs, weighted by the flux matrix A. Its entries depend only on the shapes of two splats, not on their amplitudes, so they can be computed once.",
      show: [{ to: "fig7-fold", label: "Open the fold Splat pairs" }], deeper: ["paper"] },
    "eq:kappa": { t: "κ, gross per net transport", sign: "q", at: "Q−|Q|",
      explain: "κ adds the heat going out and the heat coming back and divides by the absolute value of the net heat flux. It is large when much heat moves back and forth for little net transport. We compare each code with the ground truth by κ/κtruth, where 1 matches the ground truth and a larger value means too much heat moves both ways.",
      show: [{ to: "kx-fold", label: "Open the fold An example for κ" }], deeper: ["paper"] },
    "eq:gauss": { t: "The Gaussian of a splat", sign: "q", at: "g(x)=e",
      explain: "g is a soft bump around the centre m. The shape L stretches and turns it, and its value falls off smoothly away from the centre, without a hard edge. In GyroSplat each splat is such a Gaussian over velocity times one over position.",
      show: [{ to: "figS1", label: "Show the figure One splat in velocity and in position" }], deeper: ["kerbl-2023"], outside: ["zwicker-2002"] },
    "eq:alpha": { t: "Blending in 3D Gaussian splatting", sign: "q", at: "C=∑",
      explain: "In 3D Gaussian splatting the colour C of a pixel blends the Gaussians from front to back, each weighted by its opacity and by how much light the ones in front let through. We do not blend. We add the splats, each times its amplitude, so δf stays linear in the amplitudes.",
      show: [{ to: "figSum", label: "Show the figure Decoding the splats into δf" }], deeper: ["kerbl-2023"], outside: ["inria-3dgs", "hf-3dgs"] },
    "eq:readout": { t: "Exact readouts", sign: "q", at: "Φ = LΨ",
      explain: "With the geometry θ fixed, δf is a matrix Ψ times the amplitudes a. The potential is another matrix times a, and the flux of each mode is a quadratic form in a. So both quantities and their gradients follow exactly from these formulas, without storing the matrices.",
      show: [{ to: "fig7-fold", label: "Open the fold Splat pairs" }], deeper: ["paper", "code"] },

    "term:splat": { t: "Splat", sign: "q", at: "splat",
      explain: "A splat is one soft blob of the stored file, a Gaussian over velocity times a Gaussian over position, scaled by a complex amplitude. Thousands of them add up to δf. A Gabor splat also carries a wave along y.",
      show: [{ to: "figS1", label: "Show the figure One splat in velocity and in position" }], outside: ["hf-3dgs"] },
    "term:df": { t: "δf, the ion distribution", sign: "q", at: "δf",
      explain: "At each velocity and position, δf tells how many more or fewer ions there are than in the calm background. On the maps orange means more and teal fewer. It is what the file encodes, and everything else is computed from it.",
      show: [{ to: "fig1", label: "Show the figure From a simulated tokamak to one snapshot" }] },
    "term:velocities": { t: "The two velocities", sign: "q", at: "v∥, μ",
      explain: "Each ion runs along a magnetic field line and circles around it at the same time. v∥ is the running speed and μ the size of the circle, its magnetic moment. The grid has 32 speeds and 8 ring sizes.",
      show: [{ to: "f1-more", label: "Open the fold The two velocity dimensions" }], deeper: ["chen-2016"] },
    "term:positions": { t: "The three positions", sign: "q", at: "s, x, y",
      explain: "The simulated region is a thin tube that follows a field line. s runs along it in 16 slices, x points out of the plasma in 85 points and y runs sideways within the surface, stored as 32 Fourier modes.",
      show: [{ to: "fig1", label: "Show the figure From a simulated tokamak to one snapshot" }], outside: ["beer-1995"] },
    "term:ky": { t: "Binormal mode ky", sign: "q", at: "ky",
      explain: "Along y every field is a sum of waves, and ky numbers them. Low modes are broad shapes and high modes fine ripples. The heat flux is counted for modes 1 to 31, and mode 0, the zonal mode, carries none.",
      show: [{ to: "figG1", label: "Show the figure The Gabor function" }], outside: ["diamond-2005"] },
    "term:phi": { t: "Potential φ", sign: "q", at: "φ",
      explain: "φ is the electric potential that the ions create, a voltage at each point of the plasma. Its slope makes the plasma drift across the magnetic field, and this drift carries the heat. Twice the δf gives twice the φ.",
      show: [{ to: "fig2", label: "Show the figure From δf to the potential and the heat flux" }] },
    "term:qky": { t: "Flux spectrum Q(ky)", sign: "q", at: "Q(ky)",
      explain: "Q(ky) splits the heat flux into one bar per mode along y, from 1 to 31. A reactor study needs every bar, not only their sum. Plain splats and several other codes lose the bars of the high modes.",
      show: [{ to: "fig12-fold", label: "Open the fold Spectral bias" }] },
    "term:q": { t: "Net heat flux Q", sign: "q", at: "Q",
      explain: "Q is the net heat that leaves the plasma, the spectrum summed over all modes, and the number these simulations are run to predict. For the opening figure at t = 181.2, the first snapshot of its loop, the solver gives 58.6665, and so does our file.",
      show: [{ to: "fig2", label: "Show the figure From δf to the potential and the heat flux" }], outside: ["garbet-2010"] },
    "term:qpm": { t: "Outward and inward heat", sign: "q", at: "Q+, Q−",
      explain: "The turbulence moves heat out and back in at the same time. Q+ adds up all the heat going out and Q− all the heat coming back, and only their difference leaves the plasma. In the example snapshot, at t = 181.2, 83.6 go out and 25.0 come back.",
      show: [{ to: "kx-fold", label: "Open the fold An example for κ" }] },
    "term:kappa": { t: "Gross per net transport κ", sign: "q", at: "κ",
      explain: "κ tells how much heat moves back and forth for each unit that really leaves. A code can match the net and still move far too much heat both ways, and then κ grows. The tables give κ/κtruth, where 1 matches the simulation.",
      show: [{ to: "fig10-fold", label: "Open the fold Transport" }] },
    "term:hat": { t: "The hat", sign: "q", at: "f, φ, Q",
      explain: "A hat marks the version rebuilt from a stored file, so f with a hat is the decoded δf and Q with a hat its flux spectrum. Comparing a hat with the original gives the errors in the tables.",
      show: [{ to: "figSum", label: "Show the figure Decoding the splats into δf" }] },
    "term:psnr": { t: "PSNR", sign: "q", at: "PSNR",
      explain: "PSNR measures the error against the largest value of the data, in dB, and higher is better. 20 dB means an error of 10 % of the peak, 38 dB about 1.3 %, and every 6 dB more halves the error. We give it for δf and for the potential φ.",
      show: [{ to: "fig11", label: "Show the figure Quality by file size, 1000× to 100×" }] },
    "term:ratio": { t: "Compression ratio", sign: "q", at: "302×",
      explain: "The ratio divides the size of the raw snapshot by the size of the stored file, in bytes. At 302× the file has 294,928 bytes in place of 89 MB, and the other codes get the same budget to within 1 %. We test sizes from 1000× to 100×.",
      show: [{ to: "fig9-fold", label: "Open the fold One snapshot" }] },
    "term:tokamak": { t: "Tokamak", sign: "bang", at: "tokamak",
      explain: "A tokamak is a ring-shaped machine whose magnetic field holds a hot plasma so that it touches no wall. The picture in the blog post shows ITER, the tokamak under construction in France.",
      show: [{ to: "fig1", label: "Show the figure From a simulated tokamak to one snapshot" }], outside: ["iter-tokamak"] },
    "term:eddies": { t: "Turbulent eddies", sign: "q", at: "Turbulent eddies",
      explain: "Eddies are small swirls in the plasma, a few ion orbits wide, that form and break up all the time. They mix hot plasma from the inside with cooler plasma further out, and so they carry heat out.",
      show: [{ to: "fig2", label: "Show the figure From δf to the potential and the heat flux" }], outside: ["horton-1999"] },
    "term:gaussian-splatting": { t: "Gaussian splatting", sign: "bang", at: "Gaussian splatting",
      explain: "Gaussian splatting stores a 3D scene as many small Gaussians, fitted to photographs by gradient descent, to render new views. We keep the Gaussians and the fitting, but add them with signed amplitudes on a 5D grid.",
      show: [{ to: "figS1", label: "Show the figure One splat in velocity and in position" }], deeper: ["kerbl-2023"], outside: ["inria-3dgs"] },
    "term:wave-packet": { t: "Wave packet", sign: "q", at: "wave packet",
      explain: "A wave packet is a wave that lives inside a bump and fades to zero outside it. The simplest one is a Gaussian times a wave, the Gabor function.",
      show: [{ to: "figG1", label: "Show the figure The Gabor function" }], outside: ["gabor-1946"] },
    "term:fourier": { t: "Fourier code", sign: "q", at: "Fourier",
      explain: "A Fourier code writes the data as a sum of waves and keeps only the strongest. Smooth data needs few waves, so the file is small, and JPEG images are compressed in a similar way. We also refine it with our physics objective.",
      show: [{ to: "fig12-fold", label: "Open the fold Spectral bias" }], outside: ["wallace-1992"] },
    "term:wavelets": { t: "Wavelets", sign: "q", at: "wavelets",
      explain: "Wavelets are short waves that each sit at one place, so a local detail costs only a few coefficients and the weak ones are dropped. JPEG 2000 uses them. Refined Haar wavelets match the net heat flux and still move far too much heat both ways.",
      show: [{ to: "fig10-fold", label: "Open the fold Transport" }], outside: ["skodras-2001"] },
    "term:pca": { t: "PCA", sign: "q", at: "PCA",
      explain: "Principal component analysis finds the few patterns that explain most of the variation in the data and stores them with the weight of each. In the example for κ at 142×, PCA gives a net heat flux of 17.3 where the ground truth has 39.6.",
      show: [{ to: "kx-fold", label: "Open the fold An example for κ" }], outside: ["jolliffe-2016"] },
    "term:zfp": { t: "ZFP", sign: "q", at: "ZFP",
      explain: "ZFP compresses arrays of floating-point numbers from simulations. It cuts the array into small blocks, transforms each block and keeps its bits up to a set budget. At 302× its flux error is 0.979, so nearly all of the flux spectrum is wrong.",
      show: [{ to: "f11-data", label: "Open the fold Table" }], outside: ["zfp"] },
    "term:sz3": { t: "SZ3", sign: "q", at: "SZ3",
      explain: "SZ3 compresses scientific data by predicting each value from its neighbours and storing only the rounded difference, within an error bound that the user sets. A bound on the error in δf does not guarantee an accurate potential or heat flux.",
      show: [{ to: "f11-data", label: "Open the fold Table" }], outside: ["sz3"] },
    "term:autoencoders": { t: "Autoencoders", sign: "q", at: "autoencoders",
      explain: "An autoencoder is a pair of neural networks. One squeezes a snapshot into a small set of numbers, the latent, which is the file, and the other rebuilds the snapshot from it. We also refine the latents through the frozen decoder with our objective.",
      show: [{ to: "fig9-fold", label: "Open the fold One snapshot" }], deeper: ["pinc-paper"], outside: ["vae-intro-2019"] },
    "term:neural-fields": { t: "Neural fields", sign: "q", at: "neural fields",
      explain: "A neural field is a small network that takes a position in the snapshot and returns δf there. It is trained on one snapshot, and its weights are the file. With the physics losses of PINC it leads on the potential at 1000× and 800×.",
      show: [{ to: "fig11", label: "Show the figure Quality by file size, 1000× to 100×" }], deeper: ["pinc-blog"], outside: ["neural-fields-2022"] },
    "term:flux-error": { t: "Flux error", sign: "q", at: "flux error",
      explain: "The flux error adds up how far the flux spectrum of a code is from the ground truth over modes 1 to 31 and divides by the total flux. 0 is exact, and 1 means as much error as there is flux. GyroSplat reaches 5.2×10⁻⁷ at 302×.",
      show: [{ to: "fig12-fold", label: "Open the fold Spectral bias" }] },

    "num:302x": { t: "302 times smaller", sign: "q", at: "our method at 302×",
      explain: "The stored file is 302 times smaller than the raw snapshot, 295 KB in place of 89 MB. At this size the 266 saturated snapshots of a run take 78 MB, less than a single raw snapshot.",
      show: [{ to: "sz-fold", label: "Open the fold Snapshot sizes" }] },
    "num:295kb": { t: "295 KB stored", sign: "q", at: "we store it in 295 KB",
      explain: "The 295 KB file keeps only the parameters of the splats, 73,732 parameters for 6,936 splats. Every other code in the comparison gets about the same number of bytes.",
      show: [{ to: "figS1", label: "Show the figure One splat in velocity and in position" }], outside: ["gaussianimage-2024"] },
    "num:size-bar": { t: "The size bar", sign: "q", at: "The bar shows file sizes to scale",
      explain: "The bar draws the two sizes to scale. The whole bar is the run of 266 saved snapshots as the solver writes them, 24 GB, and their stored files, 78 MB, are the thin strip at its right end, 302 times smaller. One snapshot of this small run holds 32 × 8 velocities, 16 × 85 positions and 32 complex modes along y, 22.3 million values, 89 MB. Runs used to study a reactor are far larger.",
      show: [{ to: "sz-fold", label: "Open the fold Snapshot sizes" }], deeper: ["gyroswin-paper"] },
    "num:flux-diff": { t: "GyroSplat keeps all 16", sign: "q", at: "keeps all 16",
      explain: "In the spectrum view this line sums up what the six tiles above it show. The four other codes lose part of the heat flux in the 16 smallest eddy sizes, while GyroSplat stays below 0.01 % there at all ten times of the loop. Most codes lose these fine wave modes first, the spectral bias, and each Gabor splat carries a wave that keeps them.",
      show: [{ to: "fig12-fold", label: "Open the fold Spectral bias" }], outside: ["rahaman-2019"] },
    "num:keep-flux": { t: "The heat flux kept", sign: "q", at: "the same to numerical precision",
      explain: "At t = 181.2 the solver gives a net heat flux of 58.6665, and the file gives the same number, equal to numerical precision. The row follows the time loop of the map. At 302× the median flux error of GyroSplat is below 10⁻⁶.",
      show: [{ to: "fig2", label: "Show the figure From δf to the potential and the heat flux" }] },
    "num:keep-phi": { t: "Potential PSNR 27.3 dB", sign: "q", at: "27.3 dB",
      explain: "For this snapshot the potential rebuilt from the file reaches a PSNR of 27.3 dB, the highest of all codes compared. The potential is one of the four requirements, since it drives the turbulent transport.",
      show: [{ to: "fig11", label: "Show the figure Quality by file size, 1000× to 100×" }] },
    "num:keep-df": { t: "Field PSNR 38.0 dB", sign: "q", at: "38.0 dB",
      explain: "δf rebuilt from the file reaches a PSNR of 38.0 dB for this snapshot, the highest of the codes compared at this size. δf is what the file stores, and the potential and the heat flux are computed from it.",
      show: [{ to: "fig6-fold", label: "Open the fold Gaussian–Gabor comparison" }] },
    "num:time": { t: "Simulation time", sign: "q", at: "R/vth",
      explain: "The time is given in the unit of the simulation, the time an ion at the thermal speed needs to cross the major radius of the tokamak. The simulation saved a snapshot every 1.2 of these units, and the frames between two saved snapshots are blended.",
      show: [{ to: "fig1", label: "Show the figure From a simulated tokamak to one snapshot" }] },

    "num:headline": { t: "Keeping the physics is hard", sign: "q", at: "Keeping the physics is hard",
      explain: "Any lossy code can make a snapshot small, but it gives up some precision. What a study needs from the file is not only δf but what follows from it, the potential and the heat flux. The heat flux depends on δf twice, so a small error in δf can grow in it. In the spectrum view the tiles beside the map show how much of it the other codes lose in the small eddies.",
      show: [{ to: "fig12-fold", label: "Open the fold Spectral bias" }], deeper: ["paper"], outside: ["gong-2022"] },
    "num:claim": { t: "One way to keep the physics", sign: "q", at: "We found",
      explain: "The derived observables are the potential and the heat flux, which follow from δf. GyroSplat writes δf as a sum of splats whose amplitudes enter linearly, so both follow from exact formulas of the stored parameters and can be fitted directly. Gabor splats carry a wave and so keep the small eddies that most codes lose first. We show this for GKW runs with one kinetic ion species and adiabatic electrons.",
      show: [{ to: "ovw-more", label: "Open the fold The method in four steps" }], deeper: ["paper", "code"] },
    "num:map-show": { t: "What the map shows", sign: "q", at: "What the map shows",
      explain: "The three buttons choose what the map shows, δf, the potential φ or the heat flux at each point. Only δf is stored. The potential and the heat flux are computed from it, left of the divider from the simulation and right of it from our file.",
      show: [{ to: "fig2", label: "Show the figure From δf to the potential and the heat flux" }], deeper: ["gkw-2009"] },
    "num:divider": { t: "Ground truth and our file", sign: "q", at: "Divider between the simulation",
      explain: "Left of the divider is the ground truth, the snapshot as the solver GKW computed it. Right of it is the same slice decoded from our stored file, 302× smaller. Drag the divider or use the arrow keys to compare the two at one place. A click on a tile beside the map puts that code on the right instead.",
      show: [{ to: "fig9-fold", label: "Open the fold One snapshot" }], deeper: ["gkw-2009"] },
    "num:compare": { t: "The Compare switch", sign: "q", at: "What the six tiles compare",
      explain: "The six tiles put the ground truth next to five codes at the same file size, 302×. Spectrum shows the heat flux of the 16 smallest eddy sizes for each code, and field shows the map inside the rectangle with its PSNR. A click on a tile puts that code right of the divider.",
      show: [{ to: "fig11", label: "Show the figure Quality by file size, 1000× to 100×" }], deeper: ["paper"] },
    "num:spectrum": { t: "Heat flux by eddy size", sign: "q", at: "The box marks the 16 smallest",
      explain: "The bars split the heat flux of the ground truth by eddy size, large eddies on the left and small ones on the right, and the large eddies carry most of the heat. The box marks the 16 smallest. The tiles below magnify them 27 times for every code, with the ground truth drawn as outlines. The other four codes lose heat there, while GyroSplat keeps all 16.",
      show: [{ to: "fig12-fold", label: "Open the fold Spectral bias" }], outside: ["rahaman-2019"] },
    "num:spec-error": { t: "Error in the 16 smallest eddy sizes", sign: "q", at: "% error in these 16",
      explain: "Each tile gives the heat flux error of one code in the 16 smallest eddy sizes, added up over them, at 302× and at the current time of the map. These sizes carry only a few percent of the heat flux, and the numbers change as the loop plays. GyroSplat stays below 0.01 % there at all ten saved times. Every code here is our own fit with the recipe of the paper.",
      show: [{ to: "fig12-fold", label: "Open the fold Spectral bias" }], deeper: ["paper"] },
    "num:field": { t: "PSNR in the rectangle", sign: "q", at: "The numbers give the PSNR",
      explain: "In the field view each tile shows the part of the map inside the rectangle for one code, in the quantity the buttons chose, with its PSNR in dB, where higher is better. Drag the rectangle, or move it with the arrow keys, to compare another place. The numbers hold for this place, slice and time only, so they are not the field PSNR of the whole snapshot, 38.0 dB for GyroSplat.",
      show: [{ to: "f9-imgs", label: "Open the fold Decoded snapshots" }], deeper: ["paper"] },
    "num:tiles": { t: "A tile of one code", sign: "q", at: "A click on a tile",
      explain: "Each tile is one code at the same file size, 302×, or the ground truth. A click on a tile puts that code right of the divider, so you can compare its whole map with the ground truth. A click on GyroSplat brings our file back.",
      show: [{ to: "fig9-fold", label: "Open the fold One snapshot" }], deeper: ["pinc-paper"] },
    "num:play": { t: "Play and pause the time loop", sign: "q", at: "Play or pause the loop",
      explain: "The button pauses or plays a loop over ten saved snapshots, from t = 181.2 to 192.0, forward and back, with blended frames between them. Both sides of the divider move together, and so does the heat flux from the solver and from the file. The two PSNR values of the stored file are for t = 181.2, while the tiles follow the time of the map.",
      deeper: ["gkw-2009"] },
    "fig:figGS": { t: "The Gaussian splat", sign: "q",
      explain: "This schematic figure shows the building block of GyroSplat before it goes to 5D. A splat is added with its amplitude instead of blended, so the sum in panel b is linear in the amplitudes. Train runs Adam, a kind of gradient descent that moves every centre, width and amplitude a little to lower the error. The target is a curve that three splats can match exactly.",
      show: [{ to: "figS1-fold", label: "Open the fold Base splat" }, { to: "figGS-fold", label: "Open the fold Gaussian splat" }], deeper: ["kerbl-2023"], outside: ["hf-3dgs"] },
    "num:gs-1d": { t: "One splat in 1D", sign: "q", at: "(a) one splat in 1D",
      explain: "In 1D a splat is a bump along x with three parameters. Its centre sets where it sits, its width how far it spreads and its amplitude a how high it is. Below the zero line the amplitude turns negative.",
      show: [{ to: "figS2-fold", label: "Open the fold Line fit" }], deeper: ["kerbl-2023"] },
    "num:gs-fit": { t: "Fit three splats", sign: "q", at: "(b) fit three splats to a target",
      explain: "The sum adds the values of the three splats at each x, and the line below says how far it is from the target. Drag the dot on top of a splat to move it and set its amplitude, and the small square at its side to set its width. Train fits all three with Adam, and Reset puts them back. The switch shows each splat with the sum, or the sum alone.",
      show: [{ to: "figS2-fold", label: "Open the fold Line fit" }], deeper: ["kerbl-2023"] },
    "num:gs-2d": { t: "One splat in 2D", sign: "q", at: "(c) one splat in 2D",
      explain: "In 2D a splat is a hill over x and y with six parameters. Its height is the amplitude a, and its outline on the plane below shows the centre, two widths and a tilt. In GyroSplat the position blob is the same idea in three dimensions, with 9 parameters.",
      show: [{ to: "figS1-fold", label: "Open the fold Base splat" }], deeper: ["kerbl-2023"] },
    "tbl:f3-tbl": { t: "Plain Gaussian splats, three losses", sign: "q",
      explain: "Three rows fit plain Gaussian splats with more and more in the loss, medians over 39 snapshots at 302×. Adding the potential raises its PSNR from 9.0 to 25.9 dB. Forcing the flux lowers the flux error to 0.036, but the potential falls to −26.8 dB and κ/κtruth rises to 1.74.",
      show: [{ to: "figSt", label: "Show the figure The three fitting stages" }] },
    "tbl:f6-tbl": { t: "Plain splats and GyroSplat", sign: "q",
      explain: "At 302×, 295 KB per snapshot, plain Gaussian splats reach the higher field PSNR, 39.3 dB against 37.6 dB. GyroSplat is far ahead on the potential and the flux, a potential PSNR of 27.7 dB against 7.4 dB and a flux error of 5.7×10⁻⁷ against 0.271.",
      show: [{ to: "fig13-fold", label: "Open the fold Group by group" }] },
    "tbl:st4-tbl": { t: "What each stage fits", sign: "q",
      explain: "Each row is one step, with what the loss compares, which parameters may move and the metrics after it. The base splats take 87 s, the potential 6 s, the Gabor stage 64 s and the final amplitude step 11 s, medians on one GPU at 302×.",
      show: [{ to: "fig3", label: "Show the figure The flux spectrum of plain Gaussian splats" }], deeper: ["code"] },
    "tbl:f11-tbl": { t: "The chart as a table", sign: "q",
      explain: "The table gives the numbers of the chart for the chosen quantity, medians over 39 snapshots at eight file sizes. For κ the table gives κ/κtruth itself, while the chart draws its distance from 1. For the flux error GyroSplat goes from 0.0025 at 1000× to 2.6×10⁻⁸ at 100×, and Fourier with our refinement reaches 0.024 at 302×.",
      show: [{ to: "fig12-fold", label: "Open the fold Spectral bias" }] },
    "tbl:f9-tbl": { t: "All codes at one file size", sign: "q",
      explain: "Each row is one code at the chosen size, medians over 39 test snapshots with ± for the spread between them. At 302× GyroSplat has 27.7 dB on the potential and a flux error of 5.2×10⁻⁷. Fourier with our refinement gets a small flux error, 0.024, but a κ/κtruth of 3.19.",
      show: [{ to: "f9-imgs", label: "Open the fold Decoded snapshots" }] },
    "tbl:f10-tbl": { t: "Outward, inward and net heat", sign: "q",
      explain: "For one snapshot at 142× the ground truth moves 56.53 out and 16.98 in, a net of 39.55. Refined Haar wavelets have the same net but 165.56 out and 126.01 in. Plain splats keep the balance but get the net wrong, 31.97.",
      show: [{ to: "kx-fold", label: "Open the fold An example for κ" }] }
  },
  links: {
    "paper": { url: "https://representations-physical-sciences.github.io/workshop-2026/papers/paper-133.html",
      title: "GyroSplat: A Linear Representation of Fusion Plasma Turbulence with Direct and Differentiable Physics", by: "G. Gutenbrunner et al.", year: 2026,
      venue: "RPS workshop at NeurIPS 2026, oral", kind: "paper", out: false, why: "The workshop paper with the full method and results.", checked: "2026-11-29" },
    "code": { url: "https://github.com/ml-jku/neural-gyrokinetics/tree/master/neugk/gyrosplat",
      title: "neugk/gyrosplat in neural-gyrokinetics", by: "ml-jku", year: null, venue: "GitHub", kind: "code", out: false,
      why: "Our code to fit, store and decode the splats, with its results.", checked: "2026-11-29" },
    "neugk": { url: "https://github.com/ml-jku/neural-gyrokinetics",
      title: "Neural Gyrokinetics", by: "ml-jku", year: null, venue: "GitHub", kind: "code", out: false,
      why: "Our collection of machine-learning work on gyrokinetic turbulence.", checked: "2026-11-29" },
    "pinc-paper": { url: "https://arxiv.org/abs/2602.04758",
      title: "Physics-Informed Neural Compression of High-Dimensional Plasma Data", by: "G. Galletti et al.", year: 2026, venue: "arXiv 2602.04758",
      kind: "paper", out: false, why: "PINC, the source of the autoencoders and the neural field with physics.", checked: "2026-11-29" },
    "pinc-blog": { url: "https://ml-jku.github.io/blog/2026/pinc/",
      title: "Physics-Informed Neural Compression of High-Dimensional Plasma Data", by: "G. Galletti et al.", year: 2026, venue: "Institute for Machine Learning @ JKU, blog",
      kind: "blog", out: false, why: "The blog post on PINC and its neural fields with physics.", checked: "2026-11-29" },
    "gyroswin-paper": { url: "https://arxiv.org/abs/2510.07314",
      title: "GyroSwin: 5D Surrogates for Gyrokinetic Plasma Turbulence Simulations", by: "F. Paischer et al.", year: 2025, venue: "NeurIPS 2025, arXiv 2510.07314",
      kind: "paper", out: false, why: "A 5D neural surrogate, from whose dataset our snapshots are taken.", checked: "2026-11-29" },
    "gyroswin-blog": { url: "https://ml-jku.github.io/blog/2025/gyroswin/",
      title: "GyroSwin: 5D Surrogates for Gyrokinetic Plasma Turbulence Simulations", by: "F. Paischer et al.", year: 2025, venue: "Institute for Machine Learning @ JKU, blog",
      kind: "blog", out: false, why: "The blog post on GyroSwin, with more detail on the gyrokinetic equation.", checked: "2026-11-29" },
    "kerbl-2023": { url: "https://arxiv.org/abs/2308.04079",
      title: "3D Gaussian Splatting for Real-Time Radiance Field Rendering", by: "B. Kerbl, G. Kopanas, T. Leimkühler, G. Drettakis", year: 2023,
      venue: "ACM Transactions on Graphics 42(4)", kind: "paper", out: false, why: "The paper on 3D Gaussian splatting that GyroSplat builds on.", checked: "2026-11-29" },
    "watanabe-2025": { url: "https://arxiv.org/abs/2504.11003",
      title: "3D Gabor Splatting: Reconstruction of High-frequency Surface Texture using Gabor Noise", by: "H. Watanabe, K. Tojo, N. Umetani", year: 2025,
      venue: "Eurographics 2025 Short Papers", kind: "paper", out: false, why: "Gabor splats for fine surface texture in 3D.", checked: "2026-11-29" },
    "gkw-2009": { url: "https://doi.org/10.1016/j.cpc.2009.07.001",
      title: "The nonlinear gyro-kinetic flux tube code GKW", by: "A. G. Peeters et al.", year: 2009, venue: "Computer Physics Communications 180(12)",
      kind: "paper", out: false, why: "The code that computed the data of this post.", checked: "2026-11-29" },
    "brizard-hahm-2007": { url: "https://doi.org/10.1103/RevModPhys.79.421",
      title: "Foundations of nonlinear gyrokinetic theory", by: "A. J. Brizard, T. S. Hahm", year: 2007, venue: "Reviews of Modern Physics 79(2)",
      kind: "paper", out: false, why: "The theory behind the sums over velocity of the potential and the flux.", checked: "2026-11-29" },
    "chen-2016": { url: "https://doi.org/10.1007/978-3-319-22309-4",
      title: "Introduction to Plasma Physics and Controlled Fusion", by: "F. F. Chen", year: 2016, venue: "Springer",
      kind: "book", out: false, why: "A textbook on plasmas, cited for ion rings and cold and hot ions.", checked: "2026-11-29" },

    "iter-fusion": { url: "https://www.iter.org/fusion-energy/what-fusion",
      title: "What is Fusion?", by: "ITER Organization", year: 2026, venue: "iter.org", kind: "intro", out: true,
      why: "What fusion is and why it needs about 150 million degrees.", checked: "2026-11-29" },
    "iter-tokamak": { url: "https://www.iter.org/machine/what-tokamak",
      title: "What is a tokamak?", by: "ITER Organization", year: 2026, venue: "iter.org", kind: "intro", out: true,
      why: "How a tokamak holds a hot plasma with strong magnetic fields.", checked: "2026-11-29" },
    "frieman-chen-1982": { url: "https://doi.org/10.1063/1.863762",
      title: "Nonlinear gyrokinetic equations for low-frequency electromagnetic waves in general plasma equilibria", by: "E. A. Frieman, L. Chen", year: 1982,
      venue: "The Physics of Fluids 25(3)", kind: "paper", out: true, why: "A classic original paper on the nonlinear gyrokinetic equations.", checked: "2026-11-29" },
    "krommes-2012": { url: "https://doi.org/10.1146/annurev-fluid-120710-101223",
      title: "The Gyrokinetic Description of Microturbulence in Magnetized Plasmas", by: "J. A. Krommes", year: 2012, venue: "Annual Review of Fluid Mechanics 44",
      kind: "paper", out: true, why: "A review of how gyrokinetics describes small-scale plasma turbulence.", checked: "2026-11-29" },
    "garbet-2010": { url: "https://doi.org/10.1088/0029-5515/50/4/043002",
      title: "Gyrokinetic simulations of turbulent transport", by: "X. Garbet, Y. Idomura, L. Villard, T. H. Watanabe", year: 2010, venue: "Nuclear Fusion 50(4)",
      kind: "paper", out: true, why: "A review of gyrokinetic simulations of turbulent transport.", checked: "2026-11-29" },
    "horton-1999": { url: "https://doi.org/10.1103/RevModPhys.71.735",
      title: "Drift waves and transport", by: "W. Horton", year: 1999, venue: "Reviews of Modern Physics 71(3)",
      kind: "paper", out: true, why: "A classic review of drift waves and the transport they cause.", checked: "2026-11-29" },
    "diamond-2005": { url: "https://doi.org/10.1088/0741-3335/47/5/R01",
      title: "Zonal flows in plasma—a review", by: "P. H. Diamond, S.-I. Itoh, K. Itoh, T. S. Hahm", year: 2005, venue: "Plasma Physics and Controlled Fusion 47(5)",
      kind: "paper", out: true, why: "A review of zonal flows, the part of the turbulence at mode 0.", checked: "2026-11-29" },
    "beer-1995": { url: "https://doi.org/10.1063/1.871232",
      title: "Field-aligned coordinates for nonlinear simulations of tokamak turbulence", by: "M. A. Beer, S. C. Cowley, G. W. Hammett", year: 1995,
      venue: "Physics of Plasmas 2(7)", kind: "paper", out: true, why: "Field-aligned coordinates like s, x and y for simulations of tokamak turbulence.", checked: "2026-11-29" },
    "dimits-2000": { url: "https://doi.org/10.1063/1.873896",
      title: "Comparisons and physics basis of tokamak transport models and turbulence simulations", by: "A. M. Dimits et al.", year: 2000,
      venue: "Physics of Plasmas 7(3)", kind: "paper", out: true, why: "The cyclone base case, the standard case our data are sampled around.", checked: "2026-11-29" },
    "dlmf-bessel": { url: "https://dlmf.nist.gov/10",
      title: "Bessel Functions", by: "F. W. J. Olver, L. C. Maximon", year: null, venue: "NIST Digital Library of Mathematical Functions, chapter 10",
      kind: "book", out: true, why: "Reference pages on Bessel functions such as J0.", checked: "2026-11-29" },
    "inria-3dgs": { url: "https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/",
      title: "3D Gaussian Splatting for Real-Time Radiance Field Rendering", by: "B. Kerbl et al.", year: 2023, venue: "SIGGRAPH 2023, project page",
      kind: "paper", out: true, why: "The project page of 3D Gaussian splatting, with the paper and the code.", checked: "2026-11-29" },
    "hf-3dgs": { url: "https://huggingface.co/blog/gaussian-splatting",
      title: "Introduction to 3D Gaussian Splatting", by: "D. Ebert", year: 2023, venue: "Hugging Face blog",
      kind: "intro", out: true, why: "A plain introduction to 3D Gaussian splatting.", checked: "2026-11-29" },
    "westover-1990": { url: "https://doi.org/10.1145/97880.97919",
      title: "Footprint evaluation for volume rendering", by: "L. Westover", year: 1990, venue: "ACM SIGGRAPH Computer Graphics 24(4)",
      kind: "paper", out: true, why: "An early splatting paper on footprints for volume rendering.", checked: "2026-11-29" },
    "zwicker-2002": { url: "https://doi.org/10.1109/TVCG.2002.1021576",
      title: "EWA splatting", by: "M. Zwicker, H. Pfister, J. van Baar, M. Gross", year: 2002, venue: "IEEE Transactions on Visualization and Computer Graphics 8(3)",
      kind: "paper", out: true, why: "EWA splatting, earlier work on splatting that the paper cites.", checked: "2026-11-29" },
    "gaussianimage-2024": { url: "https://arxiv.org/abs/2403.08551",
      title: "GaussianImage: 1000 FPS Image Representation and Compression by 2D Gaussian Splatting", by: "X. Zhang et al.", year: 2024, venue: "ECCV 2024",
      kind: "paper", out: true, why: "2D Gaussian splats used to represent and compress images.", checked: "2026-11-29" },
    "gabor-1946": { url: "https://doi.org/10.1049/ji-3-2.1946.0074",
      title: "Theory of communication. Part 1: The analysis of information", by: "D. Gabor", year: 1946,
      venue: "Journal of the Institution of Electrical Engineers, Part III 93(26)", kind: "paper", out: true, why: "The 1946 paper behind the Gabor function, a Gaussian times a wave.", checked: "2026-11-29" },
    "wurster-2024": { url: "https://doi.org/10.1145/3641234.3671081",
      title: "Gabor Splatting for High-Quality Gigapixel Image Representations", by: "S. Wurster, R. Zhang, C. Zheng", year: 2024, venue: "ACM SIGGRAPH 2024 Posters",
      kind: "paper", out: true, why: "Gabor splats for gigapixel images, which we extend to 5D.", checked: "2026-11-29" },
    "rahaman-2019": { url: "https://proceedings.mlr.press/v97/rahaman19a.html",
      title: "On the Spectral Bias of Neural Networks", by: "N. Rahaman et al.", year: 2019, venue: "ICML 2019, PMLR 97",
      kind: "paper", out: true, why: "Why neural networks learn low frequencies first, the spectral bias.", checked: "2026-11-29" },
    "tancik-2020": { url: "https://proceedings.neurips.cc/paper_files/paper/2020/hash/55053683268957697aa39fba6f231c68-Abstract.html",
      title: "Fourier Features Let Networks Learn High Frequency Functions in Low Dimensional Domains", by: "M. Tancik et al.", year: 2020, venue: "NeurIPS 2020",
      kind: "paper", out: true, why: "Sine features that reduce the spectral bias of neural fields.", checked: "2026-11-29" },
    "neural-fields-2022": { url: "https://arxiv.org/abs/2111.11426",
      title: "Neural Fields in Visual Computing and Beyond", by: "Y. Xie et al.", year: 2022, venue: "Computer Graphics Forum 41(2)",
      kind: "intro", out: true, why: "A survey of neural fields, networks that map a position to a value.", checked: "2026-11-29" },
    "wallace-1992": { url: "https://doi.org/10.1109/30.125072",
      title: "The JPEG still picture compression standard", by: "G. K. Wallace", year: 1992, venue: "IEEE Transactions on Consumer Electronics 38(1)",
      kind: "paper", out: true, why: "The JPEG standard, which compresses images with waves much like a Fourier code.", checked: "2026-11-29" },
    "skodras-2001": { url: "https://doi.org/10.1109/79.952804",
      title: "The JPEG 2000 still image compression standard", by: "A. Skodras, C. Christopoulos, T. Ebrahimi", year: 2001, venue: "IEEE Signal Processing Magazine 18(5)",
      kind: "intro", out: true, why: "The JPEG 2000 standard, which compresses images with wavelets.", checked: "2026-11-29" },
    "jolliffe-2016": { url: "https://doi.org/10.1098/rsta.2015.0202",
      title: "Principal component analysis: a review and recent developments", by: "I. T. Jolliffe, J. Cadima", year: 2016,
      venue: "Philosophical Transactions of the Royal Society A 374(2065)", kind: "intro", out: true, why: "A review of principal component analysis and its recent developments.", checked: "2026-11-29" },
    "zfp": { url: "https://computing.llnl.gov/projects/zfp",
      title: "zfp: Compressed Floating-Point and Integer Arrays", by: "Lawrence Livermore National Laboratory", year: null, venue: "LLNL Computing",
      kind: "code", out: true, why: "The ZFP library for compressed arrays of floating-point numbers.", checked: "2026-11-29" },
    "sz3": { url: "https://github.com/szcompressor/SZ3",
      title: "SZ3: A Modular Error-bounded Lossy Compression Framework for Scientific Datasets", by: "szcompressor", year: null, venue: "GitHub",
      kind: "code", out: true, why: "The SZ3 library for error-bounded lossy compression of scientific data.", checked: "2026-11-29" },
    "vae-intro-2019": { url: "https://arxiv.org/abs/1906.02691",
      title: "An Introduction to Variational Autoencoders", by: "D. P. Kingma, M. Welling", year: 2019, venue: "Foundations and Trends in Machine Learning 12(4)",
      kind: "intro", out: true, why: "An introduction to variational autoencoders.", checked: "2026-11-29" },
    "vqvae-2017": { url: "https://proceedings.neurips.cc/paper_files/paper/2017/hash/7a98af17e63a0ac09ce2e96d03992fbc-Abstract.html",
      title: "Neural Discrete Representation Learning", by: "A. van den Oord, O. Vinyals, K. Kavukcuoglu", year: 2017, venue: "NIPS 2017",
      kind: "paper", out: true, why: "The VQ-VAE, an autoencoder that stores indices into a learned codebook.", checked: "2026-11-29" },
    "neural-compression-2023": { url: "https://arxiv.org/abs/2202.06533",
      title: "An Introduction to Neural Data Compression", by: "Y. Yang, S. Mandt, L. Theis", year: 2023, venue: "Foundations and Trends in Computer Graphics and Vision 15(2)",
      kind: "intro", out: true, why: "An introduction to compressing data with neural networks.", checked: "2026-11-29" },
    "gong-2022": { url: "https://doi.org/10.1007/978-3-030-96498-6_2",
      title: "Maintaining Trust in Reduction: Preserving the Accuracy of Quantities of Interest for Lossy Compression", by: "Q. Gong et al.", year: 2022,
      venue: "Communications in Computer and Information Science, Springer", kind: "paper", out: true,
      why: "Keeping derived quantities accurate under lossy compression, cited in the post.", checked: "2026-11-29" },
    "nocedal-2006": { url: "https://doi.org/10.1007/978-0-387-40065-5",
      title: "Numerical Optimization", by: "J. Nocedal, S. J. Wright", year: 2006, venue: "Springer",
      kind: "book", out: true, why: "A textbook on numerical optimization, including Gauss–Newton steps.", checked: "2026-11-29" }
  } })
}()
} catch (e) { console.warn("companion help content", e); }

try { if (window.GSPet) GSPet.debug.setPack("help_act");


(function packHelpAct() {
  const P = typeof GSPet === "object" ? GSPet : null
  if (!P) return
  const U = P.util, TAU = Math.PI * 2


  const fr = x => x - Math.floor(x)
  const rnd = (i, n) => fr(Math.sin(i.seed * 91.73 + n * 12.9898) * 43758.5453)
  const warp = (t, k) => t + k * t * (1 - t)
  const lwarp = (t, a) => t + a * Math.sin(TAU * t) / TAU
  const seg = (t, a, b) => U.clamp((t - a) / (b - a), 0, 1)
  const K = c => c.size.unit / 0.594
  const fd = c => { const f = c.focus; return f && f.kind !== "none" && f.d > 8 ? f.d : 0 }
  const fX = c => { const d = fd(c); return d ? c.focus.dx / d : -1 }
  const fY = c => { const d = fd(c); return d ? c.focus.dy / d : 0 }
  const fS = c => fX(c) < 0 ? -1 : 1
  const tS = c => { const q = c.read, b = c.body; return q && b && typeof q.x === "number" ? (q.x < b.x ? -1 : 1) : -1 }
  const eyeTo = (r, w, x, y) => { r.eye.gaze -= w; r.eye.x += w * x; r.eye.y += w * y }
  const eyeMe = (r, w) => { r.eye.gaze -= w; r.eye.narrow -= 0.3 * w; r.eye.glow += 0.22 * w; r.eye.size += 0.05 * w }
  const smile = (r, w) => { r.eye.lid += 0.32 * w; r.eye.narrow += 0.3 * w; r.eye.glow += 0.35 * w }

  const poleOut = (r, top, s, root, rot) => { if (top) { r.top.root += s * root; r.top.rot += s * rot } else { r.bottom.root -= s * root; r.bottom.rot -= s * rot } }
  const freePole = (r, top, v) => { if (top) r.bottom.rot += v; else r.top.rot += v }

  const signK = c => c.size.unit / 0.594
  const signLean = (r, c, w) => { if (c.body.peek) r.x += -26 * signK(c) * w }
  const signDots = (r, c, w) => { const k = signK(c); r.eye.gaze += -w; r.disc.sq += -0.5 * w; r.disc.scale += -0.25 * w; r.orbit.alpha += -w; r.band.alpha += -w; r.poles.alpha += -w
    r.core0.scale += -0.7 * w; r.core0.x += -20 * k * w; r.core0.rot += 0.49 * w; r.core1.scale += -0.33 * w; r.core1.x += -1.8 * k * w; r.core1.y += 1.8 * k * w; r.core1.rot += 0.49 * w
    r.core2.scale += 0.25 * w; r.core2.x += 15.7 * k * w; r.core2.y += 4.2 * k * w; signLean(r, c, w) }



  const GEST = [[0, 0], [0.1, -0.14], [0.34, 1.08, "out"], [0.45, 0.96], [0.72, 1], [0.9, -0.07, "inOut"], [1, 0]]
  const NOD = [[0, 0], [0.32, 1, "out"], [0.6, -0.22, "inOut"], [0.82, 0.06], [1, 0]]
  const DIP = [[0, 0], [0.15, -0.12], [0.45, 1, "inOut"], [0.62, 0.92], [0.86, -0.1, "inOut"], [1, 0]]
  const STEP = [[0, 0], [0.1, -0.12], [0.35, 1, "out"], [0.72, 1], [1, 0, "inOut"]]
  const FLOUR = [[0, 0], [0.12, -0.2], [0.4, 1.15, "out"], [0.55, 0.9], [0.75, 1], [0.92, -0.1, "inOut"], [1, 0]]
  const TAP = [[0, 0], [0.38, 1, "inOut"], [0.52, 1], [0.64, -0.18, "in"], [0.82, 0.05], [1, 0]]
  const BOW = [[0, 0], [0.12, -0.15], [0.42, 1, "inOut"], [0.62, 1], [0.84, -0.08, "inOut"], [1, 0]]
  const SHRUG = [[0, 0], [0.25, 1, "out"], [0.45, 1], [0.7, -0.1, "inOut"], [1, 0]]
  const AIM = [[0, 0], [0.22, 1, "out"], [0.82, 1], [1, 0, "inOut"]]
  const SALUTE = [[0, 0], [0.3, 1, "out"], [0.5, 0.9], [0.75, -0.15, "inOut"], [1, 0]]
  const TIPEYE = [[0, 0.5], [0.2, 0.5], [0.32, 1.15, "out"], [0.56, 1.05], [1, 1]]
  const GUIDE = [[0, 0.15], [0.14, 0.15], [0.3, 0.6, "out"], [0.46, 1.25, "inOut"], [1, 1.25]]
  const LEANK = [[0, 0], [0.34, 1, "sine"], [0.4, 1], [0.48, -0.45, "out"], [0.58, 0.15, "inOut"], [0.68, 0, "inOut"], [1, 0]]
  const SLIDE = [[0, 0], [0.2, -1, "inOut"], [0.62, 1, "inOut"], [0.85, 0, "inOut"], [1, 0]]
  const OOPS = [[0, 0], [0.12, -0.2, "inOut"], [0.3, 1.25, "out"], [0.42, 1.15], [0.62, 1.1], [0.72, -0.12, "out"], [0.82, 0.04], [1, 0]]
  const ROWS = [[0, -1], [0.12, -1], [0.16, 0, "out"], [0.28, 0], [0.32, 1, "out"], [0.44, 1], [0.48, 0, "out"], [0.56, 0], [0.86, 0], [0.92, -1, "inOut"], [1, -1]]

  const RX3 = [[0, -1], [0.25, 1, "sine"], [0.285, -1, "out"], [0.535, 1, "sine"], [0.57, -1, "out"], [0.79, 0.6, "sine"], [0.95, 0.3], [1, -1, "out"]]
  const RY3 = [[0, -1], [0.25, -1], [0.285, 0, "out"], [0.535, 0], [0.57, 1, "out"], [0.79, 1], [0.86, 1.4], [0.95, 1.3], [1, -1, "out"]]
  const RX2 = [[0, -1], [0.38, 1, "sine"], [0.43, -1, "out"], [0.8, 1, "sine"], [0.9, 0.8], [1, -1, "out"]]
  const RY2 = [[0, -1], [0.38, -1], [0.43, 1, "out"], [0.9, 1], [1, -1, "out"]]
  const RXS = [[0, -1], [0.04, -0.5, "out"], [0.1, -0.5], [0.14, 0, "out"], [0.2, 0], [0.24, 0.5, "out"], [0.3, 0.5], [0.34, 1, "out"], [0.4, 1], [0.44, -1, "out"],
    [0.48, -1], [0.52, -0.5, "out"], [0.58, -0.5], [0.62, 0, "out"], [0.68, 0], [0.72, 0.5, "out"], [0.78, 0.5], [0.82, 1, "out"], [0.86, 1], [1, -1, "inOut"]]
  const RYS = [[0, -1], [0.4, -1], [0.44, 0.6, "out"], [0.86, 0.6], [0.93, 1.1], [1, -1, "inOut"]]
  const RXA = [[0, -1], [0.3, 1, "sine"], [0.42, 1], [0.47, -1, "out"], [0.78, 1, "sine"], [0.9, 1], [1, -1, "out"]]
  const RYA = [[0, -1], [0.42, -1], [0.47, 0.6, "out"], [0.9, 0.6], [1, -1, "out"]]
  const RXK = [[0, -1], [0.12, 0.6, "sine"], [0.15, -1, "out"], [0.27, 0.6, "sine"], [0.3, -1, "out"], [0.42, 0.6, "sine"], [0.45, -1, "out"], [0.57, 0.6, "sine"],
    [0.62, -0.6, "out"], [0.72, -0.6], [0.8, 0.2, "sine"], [0.92, 0.2], [1, -1, "out"]]
  const RYK = [[0, -1.2], [0.12, -1.2], [0.15, -0.4, "out"], [0.27, -0.4], [0.3, 0.4, "out"], [0.42, 0.4], [0.45, 1.2, "out"], [0.57, 1.2], [0.62, -0.4, "out"],
    [0.92, -0.4], [1, -1.2, "out"]]
  const tags = flow => [flow, "help"]




  P.clip("help-offer-present", { tags: tags("help-offer"), dur: 1050, cooldown: 0,
    principles: ["anticipation", "staging", "overlapping", "follow-through", "slow-in-out", "arcs", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), a = 0.85 + 0.3 * i.seed, tt = warp(t, 0.3 * (i.seed - 0.5)), top = i.side < 0
      const own = U.hold(tt, 0, 0.07, 0.84, 1), me = U.hold(tt, 0.46, 0.6, 0.74, 0.9)
      eyeTo(r, own * (1 - me), 0.95 * fx, 0.95 * fy); eyeMe(r, me); r.eye.y -= 0.18 * U.pulse(tt, 0.46, 0.64)
      r.eye.glow += 0.25 * U.hold(tt, 0.08, 0.3, 0.7, 1); r.eye.lid += 0.22 * U.pulse(tt, 0.62, 0.9)
      const g = U.keys(seg(tt, 0.05, 1), GEST), lean = U.hold(tt, 0.12, 0.38, 0.7, 0.96), wob = U.decay(seg(tt, 0.18, 1), 1.5, 3.5)
      r.sq -= 0.05 * U.pulse(tt, 0, 0.16); r.tilt += 0.08 * a * S * lean; r.x += 2 * S * lean
      poleOut(r, top, S, 0.75 * a * g, (top ? 0.55 : 0.8) * g); poleOut(r, !top, S, 0, 0.14 * wob)
      if (top) { r.top.len += 0.2 * g; r.top.tip += 0.35 * lean } else { r.bottom.len += 0.2 * g; r.bottom.tip += 0.3 * lean }
    } })


  P.clip("help-offer-fan", { tags: tags("help-offer"), dur: 950, cooldown: 0,
    principles: ["overlapping", "staging", "anticipation", "follow-through", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), a = 0.85 + 0.3 * rnd(i, 1), tt = warp(t, 0.35 * (i.seed - 0.5)), topFirst = i.side > 0
      const g1 = U.keys(seg(tt, 0.04, 0.9), GEST), g2 = U.keys(seg(tt, 0.13, 0.99), GEST), gT = topFirst ? g1 : g2, gB = topFirst ? g2 : g1
      poleOut(r, true, S, 0.4 * a * gT, 0.42 * gT); poleOut(r, false, S, 0.4 * a * gB, 0.45 * gB); r.top.len += 0.12 * gT; r.bottom.len += 0.12 * gB
      const own = U.hold(tt, 0, 0.06, 0.82, 1), me = U.hold(tt, 0.5, 0.62, 0.76, 0.92)
      eyeTo(r, own * (1 - me), 1.05 * fx, 1.05 * fy); eyeMe(r, me)
      r.eye.glow += 0.3 * U.hold(tt, 0.1, 0.3, 0.75, 1); smile(r, 0.6 * U.pulse(tt, 0.6, 0.92))
      const lean = U.hold(tt, 0.1, 0.35, 0.72, 0.98); r.tilt += 0.06 * S * lean; r.sq += -0.04 * U.pulse(tt, 0, 0.14) + 0.03 * lean
    } })


  P.clip("help-offer-glad", { tags: tags("help-offer"), dur: 850, cooldown: 0,
    principles: ["anticipation", "squash-stretch", "arcs", "follow-through", "exaggeration", "timing", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), k = K(c), h = 3 + 2 * i.seed, tt = warp(t, 0.25 * (rnd(i, 2) - 0.5))
      const crouch = U.pulse(tt, 0, 0.2), air = U.arc(seg(tt, 0.17, 0.52), 1), land = U.pulse(tt, 0.5, 0.68)
      r.y += 1.5 * crouch - h * air + 1.2 * land
      r.sq += -0.08 * crouch + 0.06 * U.pulse(tt, 0.16, 0.34) - 0.06 * land + 0.03 * U.decay(seg(tt, 0.66, 1), 1.5, 3)
      r.eye.narrow -= 0.45 * U.hold(tt, 0.12, 0.25, 0.45, 0.65); r.eye.glow += 0.5 * U.hold(tt, 0.12, 0.28, 0.6, 1)
      r.top.len += 0.25 * air; r.bottom.len -= 0.15 * air; r.cores.y += 1.2 * k * U.pulse(tt, 0.18, 0.4) - k * land
      r.top.rot += 0.22 * i.side * U.decay(seg(tt, 0.2, 1), 2, 4); r.bottom.rot -= 0.16 * i.side * U.decay(seg(tt, 0.26, 1), 2, 4)
      const own = U.hold(tt, 0.5, 0.62, 0.86, 1); eyeTo(r, own, 0.95 * fx, 0.95 * fy); smile(r, 0.5 * U.pulse(tt, 0.72, 1))
      r.tilt += 0.05 * S * U.hold(tt, 0.55, 0.7, 0.85, 1)
    } })


  P.clip("help-offer-tip", { tags: tags("help-offer"), dur: 1100, cooldown: 0, calm: true,
    principles: ["staging", "anticipation", "secondary-action", "follow-through", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const fx = fX(c), fy = fY(c), tt = warp(t, 0.3 * (i.seed - 0.5)), top = fy < 0.3 && (fy < -0.3 || i.side > 0)
      const g = U.keys(seg(tt, 0.04, 0.96), GEST), tip = U.hold(tt, 0.14, 0.3, 0.68, 0.9), jab = U.pulse(tt, 0.3, 0.42)
      if (top) { r.top.aim += 0.55 * g; r.top.tip += 0.8 * tip; r.top.len += 0.25 * jab } else { r.bottom.aim += 0.55 * g; r.bottom.tip += 0.8 * tip; r.bottom.len += 0.25 * jab }
      const own = U.hold(tt, 0.04, 0.12, 0.84, 1), me = U.hold(tt, 0.56, 0.68, 0.78, 0.92), far = U.keys(tt, TIPEYE)
      eyeTo(r, own * (1 - me), far * fx, far * fy); eyeMe(r, me); r.eye.glow += 0.3 * tip
      r.sq -= 0.04 * U.pulse(tt, 0, 0.14); r.tilt += 0.05 * fS(c) * U.hold(tt, 0.12, 0.32, 0.7, 0.95)
    } })


  P.clip("help-offer-curtsy", { tags: tags("help-offer"), dur: 1000, cooldown: 0,
    principles: ["anticipation", "squash-stretch", "slow-in-out", "overlapping", "follow-through", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), a = 0.85 + 0.3 * i.seed, tt = warp(t, 0.45 * (rnd(i, 3) - 0.5))
      const d = U.keys(tt, DIP), dl = U.keys(seg(tt, 0.06, 1), DIP)
      r.sq -= 0.085 * a * d; r.y += 2.2 * d; r.tilt += 0.07 * S * dl
      poleOut(r, false, -S, 0.45 * dl, 0.5 * dl); poleOut(r, true, S, 0.1 * dl, (0.24 + 0.1 * i.side) * dl)
      const me = U.hold(tt, 0.08, 0.22, 0.48, 0.6), own = U.hold(tt, 0.5, 0.62, 0.86, 1)
      eyeMe(r, me); r.eye.y += 0.35 * me; smile(r, 0.8 * U.hold(tt, 0.15, 0.3, 0.45, 0.6))
      eyeTo(r, own, 0.95 * fx, 0.95 * fy); r.eye.glow += 0.2 * own
    } })


  P.clip("help-offer-room", { tags: tags("help-offer"), dur: 1100, cooldown: 0,
    principles: ["anticipation", "arcs", "staging", "follow-through", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), a = 0.8 + 0.4 * i.seed, tt = warp(t, 0.3 * (rnd(i, 4) - 0.5))
      const st = U.keys(tt, STEP), hop = U.arc(seg(tt, 0.1, 0.36), 1)
      r.x -= 6 * a * S * st; r.y -= 2 * hop; r.sq += 0.04 * U.pulse(tt, 0.1, 0.24) - 0.05 * U.pulse(tt, 0.33, 0.45)
      const g = U.keys(seg(tt, 0.2, 1), GEST)
      poleOut(r, i.side < 0, S, 0.55 * g, 0.45 * g); r.tilt += 0.05 * S * g
      const own = U.hold(tt, 0, 0.08, 0.86, 1), me = U.hold(tt, 0.6, 0.72, 0.8, 0.94)
      eyeTo(r, own * (1 - me), 0.95 * fx, 0.95 * fy); eyeMe(r, me); r.eye.glow += 0.2 * g
    } })


  P.clip("help-offer-ring", { tags: tags("help-offer"), dur: 950, cooldown: 0,
    principles: ["anticipation", "overlapping", "follow-through", "arcs", "secondary-action", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), a = 0.85 + 0.3 * i.seed, tt = warp(t, 0.3 * (rnd(i, 5) - 0.5)), k = K(c)
      const f = U.keys(seg(tt, 0.03, 0.97), FLOUR), fl = U.keys(seg(tt, 0.1, 1), FLOUR)
      r.orbit.rot += 0.3 * a * S * f; r.orbit.x += 1.5 * k * S * f; r.orbit.scale += 0.05 * U.pulse(tt, 0.15, 0.55)
      r.lower.rot += 0.1 * S * i.side * fl; r.lower.open += 0.12 * U.pulse(tt, 0.2, 0.6)
      const own = U.hold(tt, 0.02, 0.1, 0.84, 1), me = U.hold(tt, 0.56, 0.68, 0.78, 0.92)
      eyeTo(r, own * (1 - me), 0.95 * fx, 0.95 * fy - 0.2 * U.pulse(tt, 0.05, 0.4)); eyeMe(r, me)
      r.eye.glow += 0.35 * U.hold(tt, 0.15, 0.35, 0.7, 1); r.tilt += 0.04 * S * U.hold(tt, 0.1, 0.3, 0.7, 0.95)
      r.top.rot += 0.12 * S * (i.side > 0 ? 1 : 0.6) * U.decay(seg(tt, 0.3, 1), 1.5, 4)
    } })



  P.clip("help-wait-glance", { tags: tags("help-wait"), loop: true, dur: 4400, cooldown: 0, calm: true,
    principles: ["timing", "slow-in-out", "staging", "secondary-action", "arcs", "appeal"],
    update(t, r, c, i) {
      const g0 = 0.3 + 0.2 * i.seed, me = U.hold(t, g0, g0 + 0.07, g0 + 0.2, g0 + 0.28)
      eyeMe(r, me); r.eye.y -= 0.12 * U.pulse(t, g0, g0 + 0.1) + 0.1 * U.pulse(t, g0 + 0.19, g0 + 0.29); r.eye.lid += 0.16 * U.pulse(t, g0 + 0.11, g0 + 0.24)
      r.orbit.scale += 0.02 * Math.sin(TAU * t); r.lower.open += 0.05 * Math.sin(TAU * t - 1); r.sq += 0.015 * Math.sin(TAU * t + 0.5)
      const ta = 0.68 + 0.12 * rnd(i, 1), tp = U.keys(seg(t, ta, ta + 0.14), TAP)
      if (i.side > 0) r.bottom.rot += 0.45 * tp; else { r.top.rot -= 0.34 * tp; r.top.bend += 0.35 * tp }
    } })


  P.clip("help-wait-sway", { tags: tags("help-wait"), loop: true, dur: 5000, cooldown: 0,
    principles: ["slow-in-out", "follow-through", "overlapping", "timing", "arcs", "appeal"],
    update(t, r, c, i) {
      const s = Math.sin(TAU * t), a = 0.8 + 0.4 * i.seed, sd = i.side
      r.tilt += 0.05 * a * sd * s; r.x += 1.6 * sd * s
      r.top.rot -= 0.1 * sd * Math.sin(TAU * t - 0.7); r.bottom.rot += 0.07 * sd * Math.sin(TAU * t - 0.9)
      r.orbit.rot += 0.03 * sd * Math.sin(TAU * t - 0.5); r.lower.open += 0.04 * Math.sin(TAU * 2 * t)
      const me = U.hold(t, 0.17, 0.24, 0.34, 0.42); eyeMe(r, me); r.eye.y -= 0.1 * U.pulse(t, 0.15, 0.27)
      const ta = 0.64 + 0.1 * rnd(i, 2), tp = U.keys(seg(t, ta, ta + 0.15), TAP)
      if (rnd(i, 3) < 0.5) { r.top.bend += 0.5 * tp; r.top.rot += 0.2 * sd * tp } else r.bottom.rot -= 0.42 * sd * tp
    } })


  P.clip("help-wait-lidded", { tags: tags("help-wait"), loop: true, dur: 4600, cooldown: 0, calm: true,
    principles: ["timing", "slow-in-out", "secondary-action", "appeal"],
    update(t, r, c, i) {
      const s = Math.sin(TAU * t), b0 = 0.55 + 0.15 * i.seed
      r.eye.lid += 0.2 + 0.04 * s + 0.75 * U.pulse(t, b0, b0 + 0.09); r.eye.glow += 0.08 + 0.06 * Math.sin(TAU * t + 1)
      const me = U.hold(t, 0.14, 0.21, 0.33, 0.41); eyeMe(r, me); r.eye.lid -= 0.2 * me
      r.lower.open += 0.05 * s; r.orbit.scale += 0.015 * Math.sin(TAU * t - 0.8); r.sq += 0.012 * Math.sin(TAU * t + 0.3)
      const tp = U.keys(seg(t, 0.8, 0.95), TAP); if (i.side > 0) r.bottom.rot -= 0.4 * tp; else r.top.rot += 0.36 * tp
    } })


  P.clip("help-wait-cane", { tags: tags("help-wait"), loop: true, dur: 5200, cooldown: 0,
    principles: ["timing", "secondary-action", "follow-through", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const sd = i.side, s = Math.sin(TAU * t), a = 0.85 + 0.3 * i.seed
      r.bottom.rot += 0.3 * a * sd + 0.03 * s; r.bottom.len += 0.08; r.tilt -= 0.025 * sd; r.top.rot -= 0.08 * sd + 0.04 * Math.sin(TAU * t - 1)
      const ta = 0.5 + 0.12 * rnd(i, 4), tp = U.keys(seg(t, ta, ta + 0.16), TAP)
      r.bottom.rot += 0.3 * sd * tp; r.y -= 0.8 * tp; r.sq += 0.03 * U.pulse(t, ta + 0.09, ta + 0.13)
      const me = U.hold(t, 0.12, 0.19, 0.3, 0.38); eyeMe(r, me); r.eye.lid += 0.12 * U.pulse(t, 0.2, 0.36)
      r.lower.open += 0.04 * s; r.orbit.scale += 0.015 * Math.sin(TAU * t + 2)
    } })


  P.clip("help-wait-ring", { tags: tags("help-wait"), loop: true, dur: 5600, cooldown: 0,
    principles: ["secondary-action", "overlapping", "slow-in-out", "timing", "appeal"],
    update(t, r, c, i) {
      const s = Math.sin(TAU * t), sd = i.side
      r.orbit.rot += 0.07 * sd * s; r.lower.rot -= 0.04 * sd * Math.sin(TAU * t - 0.6); r.orbit.scale += 0.02 * Math.sin(TAU * 2 * t)
      const up = U.hold(t, 0.12, 0.19, 0.3, 0.37); eyeTo(r, up, 0.5, -0.75)
      const g0 = 0.52 + 0.1 * i.seed, me = U.hold(t, g0, g0 + 0.07, g0 + 0.17, g0 + 0.24); eyeMe(r, me)
      const tp = U.keys(seg(t, 0.84, 0.97), TAP); r.top.rot += 0.36 * sd * tp; r.top.len += 0.1 * tp
    } })


  P.clip("help-wait-hover", { tags: tags("help-wait"), loop: true, dur: 3600, cooldown: 0,
    principles: ["slow-in-out", "overlapping", "follow-through", "timing", "appeal"],
    update(t, r, c, i) {
      const k = K(c), a = 0.8 + 0.4 * i.seed, sd = i.side
      r.y -= 1.6 * a * Math.sin(TAU * 2 * t); r.sq += 0.02 * Math.sin(TAU * 2 * t + 1.2); r.cores.y += 0.5 * k * Math.sin(TAU * 2 * t - 0.9)
      r.top.rot += 0.06 * sd * Math.sin(TAU * 2 * t - 1); r.bottom.rot -= 0.05 * sd * Math.sin(TAU * 2 * t - 1.3)
      const me = U.hold(t, 0.2, 0.28, 0.42, 0.5); eyeMe(r, me)
      const tp = U.keys(seg(t, 0.78, 0.94), TAP); r.bottom.rot += 0.4 * sd * tp
    } })


  P.clip("help-wait-options", { tags: tags("help-wait"), loop: true, dur: 6000, cooldown: 0, calm: true,
    principles: ["staging", "pose-to-pose", "timing", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), u = lwarp(t, 0.6 * (rnd(i, 5) - 0.5)), row = U.keys(u, ROWS), me = U.hold(u, 0.6, 0.66, 0.78, 0.84), sp = 0.22 + 0.08 * i.seed
      eyeTo(r, 1 - me, 0.9 * fx, 0.9 * fy + sp * row); eyeMe(r, me); r.eye.narrow += 0.12 * (1 - me)
      r.tilt += 0.035 * S + 0.008 * Math.sin(TAU * t); r.lower.open += 0.04 * Math.sin(TAU * t + 1)
      const tp = U.keys(seg(u, 0.4, 0.55), TAP); if (i.side > 0) r.bottom.rot -= 0.36 * S * tp; else r.top.rot += 0.34 * S * tp
    } })


  P.clip("help-wait-glow", { tags: tags("help-wait"), loop: true, dur: 4400, cooldown: 0, calm: true,
    principles: ["timing", "secondary-action", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const p0 = 0.08 + 0.06 * i.seed, b1 = U.pulse(t, p0, p0 + 0.12), b2 = U.pulse(t, p0 + 0.16, p0 + 0.28)
      r.eye.glow += 0.28 * b1 + 0.18 * b2; r.eye.size += 0.04 * b1 + 0.025 * b2; r.orbit.scale += 0.015 * (b1 + b2); r.eye.lid += 0.1
      const me = U.hold(t, 0.48, 0.55, 0.68, 0.76); eyeMe(r, me); r.eye.lid -= 0.1 * me
      const tp = U.keys(seg(t, 0.8, 0.95), TAP); if (i.side > 0) r.bottom.rot += 0.4 * tp; else { r.top.bend -= 0.45 * tp; r.top.rot -= 0.15 * tp }
      r.sq += 0.012 * Math.sin(TAU * t)
    } })



  P.clip("help-read-lines", { tags: tags("help-read"), loop: true, dur: 4200, cooldown: 0, calm: true,
    principles: ["timing", "staging", "pose-to-pose", "slow-in-out", "secondary-action"],
    update(t, r, c, i) {
      const bx = 0.55 * fX(c), by = 0.55 * fY(c), ax = 0.4 + 0.08 * i.seed, u = lwarp(t, 0.5 * (rnd(i, 1) - 0.5)), X = U.keys(u, RX3), Y = U.keys(u, RY3), nd = U.keys(seg(u, 0.8, 0.97), NOD)
      eyeTo(r, 1, bx + ax * X, by + 0.2 * Y - 0.25 * U.pulse(u, 0.95, 1) + 0.15 * nd)
      r.eye.lid += 0.12 + 0.05 * (Y + 1) + 0.18 * nd; r.eye.narrow += 0.15
      r.y += (1.2 + 0.6 * i.seed) * nd; r.sq -= 0.03 * nd; r.top.rot += 0.08 * i.side * nd; r.tilt += 0.03 * i.side * nd; r.lower.open -= 0.05 * nd
    } })


  P.clip("help-read-trace", { tags: tags("help-read"), loop: true, dur: 4800, cooldown: 0,
    principles: ["staging", "overlapping", "secondary-action", "slow-in-out", "timing"],
    update(t, r, c, i) {
      const S = fS(c), bx = 0.55 * fX(c), by = 0.55 * fY(c), X = U.keys(t, RX2), Y = U.keys(t, RY2), Xl = U.keys(fr(t - 0.04), RX2), nd = U.keys(seg(t, 0.82, 0.98), NOD)
      eyeTo(r, 1, bx + 0.38 * X, by + 0.22 * Y + 0.12 * nd); r.eye.lid += 0.14 + 0.05 * (Y + 1) + 0.15 * nd; r.eye.narrow += 0.2
      const sw = (0.3 + 0.1 * i.seed) * Xl
      if (fY(c) < 0.5) { r.top.root += 0.45 * S; r.top.rot += 0.35 * S + sw; r.top.tip += 0.2; r.top.len += 0.1 } else { r.bottom.root -= 0.45 * S; r.bottom.rot -= 0.35 * S + sw; r.bottom.tip += 0.2; r.bottom.len += 0.1 }
      r.top.rot += 0.08 * i.side; r.y += 1.2 * nd; r.sq -= 0.025 * nd; r.tilt += 0.03 * S + 0.04 * i.side * nd
    } })


  P.clip("help-read-steps", { tags: tags("help-read"), loop: true, dur: 3800, cooldown: 0, calm: true,
    principles: ["pose-to-pose", "timing", "staging", "secondary-action"],
    update(t, r, c, i) {
      const bx = 0.55 * fX(c), by = 0.55 * fY(c), u = lwarp(t, 0.6 * (rnd(i, 2) - 0.5)), X = U.keys(u, RXS), Y = U.keys(u, RYS), nd = U.keys(seg(u, 0.85, 0.99), NOD)
      eyeTo(r, 1, bx + (0.36 + 0.08 * i.seed) * X, by + 0.22 * Y + 0.12 * nd); r.eye.lid += 0.12 + 0.05 * (Y + 1) + 0.15 * nd; r.eye.narrow += 0.18
      r.cores.x += 0.25 * K(c) * X
      r.y += 1.2 * nd; if (i.side > 0) r.top.rot += 0.1 * nd; else r.bottom.rot -= 0.1 * nd
    } })


  P.clip("help-read-agree", { tags: tags("help-read"), loop: true, dur: 4400, cooldown: 0, calm: true,
    principles: ["timing", "staging", "pose-to-pose", "secondary-action", "appeal"],
    update(t, r, c, i) {
      const bx = 0.55 * fX(c), by = 0.55 * fY(c), u = lwarp(t, 0.5 * (rnd(i, 3) - 0.5)), X = U.keys(u, RXA), Y = U.keys(u, RYA)
      const n1 = U.keys(seg(u, 0.3, 0.45), NOD), n2 = U.keys(seg(u, 0.78, 0.93), NOD), nd = n1 + (0.55 + 0.3 * i.seed) * n2
      eyeTo(r, 1, bx + 0.4 * X, by + 0.2 * Y + 0.15 * nd); r.eye.lid += 0.12 + 0.05 * (Y + 1); smile(r, 0.45 * nd)
      r.y += 1.4 * nd; r.sq -= 0.03 * nd; r.top.rot += 0.07 * i.side * nd; r.bottom.rot -= 0.04 * i.side * nd
    } })


  P.clip("help-read-lean", { tags: tags("help-read"), loop: true, dur: 5000, cooldown: 0,
    principles: ["staging", "slow-in-out", "timing", "secondary-action", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), bx = 0.55 * fX(c), by = 0.55 * fY(c), w = lwarp(t, 0.4 * (rnd(i, 4) - 0.5)), u = seg(w, 0.06, 0.8), X = U.keys(u, RX2), Y = U.keys(u, RY2)
      const lean = U.hold(w, 0.02, 0.14, 0.78, 0.94), back = U.hold(w, 0.8, 0.86, 0.92, 0.99)
      eyeTo(r, 1, bx + 0.38 * X * lean, by + 0.2 * Y * lean); r.eye.narrow += 0.25 * lean; r.eye.lid += 0.1 * lean
      r.tilt += (0.06 + 0.02 * i.seed) * S * lean; r.x += 2 * S * lean; smile(r, 0.6 * back); r.sq += 0.03 * back
      r.top.rot += 0.08 * S * lean; r.orbit.rot -= 0.03 * S * lean; r.bottom.rot += 0.12 * i.side * lean; r.eye.x += 0.25 * i.side * back
      const nd = U.keys(seg(w, 0.78, 0.92), NOD); r.y += 1.3 * nd; r.eye.y += 0.15 * nd
    } })


  P.clip("help-read-skim", { tags: tags("help-read"), loop: true, dur: 3200, cooldown: 0, calm: true,
    principles: ["timing", "pose-to-pose", "staging", "exaggeration"],
    update(t, r, c, i) {
      const bx = 0.55 * fX(c), by = 0.55 * fY(c), u = lwarp(t, 0.5 * (i.seed - 0.5)), X = U.keys(u, RXK), Y = U.keys(u, RYK), hm = U.hold(u, 0.6, 0.65, 0.72, 0.8), nd = U.keys(seg(u, 0.82, 0.97), NOD)
      eyeTo(r, 1, bx + (0.36 + 0.12 * rnd(i, 5)) * X, by + 0.18 * Y + 0.12 * nd); r.eye.lid += 0.12 + 0.04 * (Y + 1.2); r.eye.narrow += 0.15 - 0.4 * hm; r.eye.glow += 0.2 * hm
      r.y += 1.2 * nd; r.top.len += 0.12 * hm; r.top.rot += 0.06 * i.side * (nd - hm)
    } })




  P.clip("help-think-dots", { tags: tags("help-think"), loop: true, dur: 2000, cooldown: 0, fadeIn: 420, fadeOut: 380,
    principles: ["staging", "timing", "overlapping", "secondary-action", "appeal"],
    update(t, r, c, i) {
      if (c.reduced) { eyeTo(r, 1, 0.3 * i.side, -0.8); r.eye.glow += 0.2 + 0.15 * Math.sin(TAU * t); r.eye.narrow += 0.2; return }
      signDots(r, c, 1); r.eye.lid -= 1
      const k = signK(c), h = (2.2 + 0.8 * i.seed) * k, o = i.side > 0 ? 0 : 2, sp = 0.18
      const u = lwarp(t, 0.5 * (rnd(i, 1) - 0.5)) + 0.3 * i.seed, b0 = Math.max(0, Math.sin(TAU * (u - o * sp))) ** 2, b1 = Math.max(0, Math.sin(TAU * (u - sp))) ** 2, b2 = Math.max(0, Math.sin(TAU * (u - (2 - o) * sp))) ** 2
      r.core0.y -= h * b0; r.core0.scale += 0.06 * b0; r.core1.y -= h * b1; r.core1.scale += 0.06 * b1; r.core2.y -= h * b2; r.core2.scale += 0.06 * b2
      r.eye.glow += 0.25 + 0.1 * Math.sin(TAU * t); r.disc.sq += 0.03 * Math.sin(TAU * 2 * t)
    } })


  P.clip("help-think-circle", { tags: tags("help-think"), loop: true, dur: 2200, cooldown: 0, calm: true,
    principles: ["arcs", "secondary-action", "staging", "timing"],
    update(t, r, c, i) {
      const sd = i.side, k = K(c), R = (2.6 + 0.8 * i.seed) * k, a = TAU * t * sd
      eyeTo(r, 1, 0.45 * sd, -0.75); r.eye.lidTilt += 0.28 * sd; r.eye.narrow += 0.2; r.eye.lid += 0.08
      r.core2.x += R * (Math.cos(a) - 1); r.core2.y += R * Math.sin(a); r.core1.x += 0.35 * R * (Math.cos(a - 1) - Math.cos(-1)); r.core1.y += 0.35 * R * (Math.sin(a - 1) - Math.sin(-1))
      r.top.bend += 0.2 * Math.sin(TAU * t); r.top.rot += 0.05 * sd
    } })


  P.clip("help-think-pulse", { tags: tags("help-think"), loop: true, dur: 1800, cooldown: 0,
    principles: ["timing", "overlapping", "secondary-action", "appeal"],
    update(t, r, c, i) {
      const k = K(c), o = i.side > 0 ? 0 : 2, sp = 0.18 + 0.08 * i.seed, a = 0.85 + 0.3 * rnd(i, 2), u = lwarp(t, 0.5 * (rnd(i, 3) - 0.5))
      const b0 = Math.max(0, Math.sin(TAU * (u - o * sp))) ** 3, b1 = Math.max(0, Math.sin(TAU * (u - sp))) ** 3, b2 = Math.max(0, Math.sin(TAU * (u - (2 - o) * sp))) ** 3
      r.core0.scale += 0.16 * a * b0; r.core1.scale += 0.22 * a * b1; r.core2.scale += 0.3 * a * b2; r.core0.y -= 0.6 * k * b0; r.core1.y -= 0.8 * k * b1; r.core2.y -= k * b2
      eyeTo(r, 1, 0.2 * i.side, -0.55); r.eye.glow += 0.1 + 0.12 * (b0 + b1 + b2); r.eye.narrow += 0.1
      r.lower.open += 0.04 * Math.sin(TAU * t); r.top.rot += 0.03 * Math.sin(TAU * t + 0.5)
    } })


  P.clip("help-think-spinner", { tags: tags("help-think"), loop: true, dur: 2400, cooldown: 0, calm: true,
    principles: ["arcs", "overlapping", "secondary-action", "timing"],
    update(t, r, c, i) {
      const a = TAU * t * i.side + 1.5 * i.seed, rr = 0.5 + 0.1 * rnd(i, 1)
      eyeTo(r, 1, rr * Math.cos(a), -0.3 + 0.8 * rr * Math.sin(a)); r.eye.narrow += 0.2; r.eye.glow += 0.15
      r.orbit.rot += 0.06 * Math.sin(a + 0.8); r.lower.rot -= 0.04 * Math.sin(a + 1.4); r.top.rot += 0.08 * Math.cos(a + 0.5); r.bottom.rot -= 0.06 * Math.cos(a + 0.9)
    } })


  P.clip("help-think-tip", { tags: tags("help-think"), loop: true, dur: 1600, cooldown: 0, calm: true,
    principles: ["secondary-action", "timing", "staging", "slow-in-out"],
    update(t, r, c, i) {
      const u = lwarp(t, 0.6 * (rnd(i, 4) - 0.5)), f1 = U.pulse(u, 0.08, 0.42), f2 = U.pulse(u, 0.55, 0.85)
      r.top.tip += (0.5 + 0.2 * i.seed) * f1 + 0.3 * f2; r.top.len += 0.15 * f1 + 0.08 * f2; r.top.bend += 0.2 * i.side * Math.sin(TAU * t)
      eyeTo(r, 1, 0.1 * i.side, -1); r.eye.narrow += 0.28; r.eye.lidTilt += 0.22 * i.side; r.eye.glow += 0.15 * f1
      r.sq += 0.015 * Math.sin(TAU * t)
    } })



  P.clip("help-point-show", { tags: tags("help-point"), dur: 1500, cooldown: 0, calm: true,
    principles: ["staging", "anticipation", "overlapping", "follow-through", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), tt = warp(t, 0.25 * (i.seed - 0.5)), top = fy < 0.3
      const own = U.hold(tt, 0, 0.06, 0.86, 1), me = U.hold(tt, 0.6, 0.7, 0.78, 0.88)
      eyeTo(r, own * (1 - me), 1.1 * fx, 1.1 * fy); eyeMe(r, me); r.eye.narrow += 0.3 * U.hold(tt, 0.08, 0.2, 0.55, 0.65)
      const aim = U.keys(seg(tt, 0.1, 0.96), AIM), pre = U.pulse(tt, 0.05, 0.2), tip = U.hold(tt, 0.25, 0.38, 0.75, 0.9), jab = U.pulse(tt, 0.22, 0.4)
      const ft = U.decay(seg(tt, 0.84, 1), 1.5, 3)
      if (top) { r.top.aim += aim; r.top.tip += 0.85 * tip; r.top.len += 0.2 * jab; r.top.rot -= 0.25 * S * pre - 0.15 * S * ft }
      else { r.bottom.aim += aim; r.bottom.tip += 0.85 * tip; r.bottom.len += 0.2 * jab; r.bottom.rot += 0.25 * S * pre - 0.15 * S * ft }
      const lean = U.hold(tt, 0.16, 0.38, 0.75, 0.95); r.tilt += (0.08 + 0.04 * i.seed) * S * lean; r.x += 3 * S * lean; r.sq -= 0.05 * pre
      freePole(r, top, 0.2 * i.side * lean); r.eye.y -= 0.2 * i.side * U.pulse(tt, 0.56, 0.74)
    } })


  P.clip("help-point-low", { tags: tags("help-point"), dur: 1600, cooldown: 0, calm: true,
    principles: ["staging", "overlapping", "follow-through", "anticipation", "slow-in-out"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), tt = warp(t, 0.3 * (rnd(i, 1) - 0.5)), bot = fy > -0.4
      const own = U.hold(tt, 0, 0.07, 0.86, 1), me = U.hold(tt, 0.62, 0.71, 0.8, 0.9)
      eyeTo(r, own * (1 - me), 1.1 * fx, 1.1 * fy + 0.1); eyeMe(r, me)
      const aim = U.keys(seg(tt, 0.12, 0.97), AIM), tip = U.hold(tt, 0.28, 0.4, 0.75, 0.9), lean = U.hold(tt, 0.18, 0.4, 0.76, 0.96)
      if (bot) { r.bottom.aim += aim; r.bottom.tip += 0.8 * tip; r.top.rot -= 0.42 * S * lean; r.top.len += 0.15 * lean } else { r.top.aim += aim; r.top.tip += 0.8 * tip; r.bottom.rot += 0.35 * S * lean }
      r.tilt += 0.09 * S * lean; r.y += 1.5 * lean; r.sq -= 0.04 * lean + 0.04 * U.pulse(tt, 0.04, 0.18)
      r.top.rot += 0.12 * S * U.decay(seg(tt, 0.82, 1), 1.5, 3); r.eye.y -= 0.18 * i.side * U.pulse(tt, 0.58, 0.76); r.orbit.rot += 0.05 * i.side * lean
    } })


  P.clip("help-point-jab", { tags: tags("help-point"), dur: 1300, cooldown: 0, calm: true,
    principles: ["staging", "timing", "exaggeration", "squash-stretch", "follow-through"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), tt = warp(t, 0.25 * (i.seed - 0.5)), top = fy < 0.3, j1 = U.pulse(tt, 0.32, 0.44), j2 = U.pulse(tt, 0.48, 0.6)
      const own = U.hold(tt, 0, 0.06, 0.86, 1), me = U.hold(tt, 0.66, 0.74, 0.8, 0.9)
      eyeTo(r, own * (1 - me), 1.1 * fx, 1.1 * fy); eyeMe(r, me); r.eye.narrow += 0.35 * U.hold(tt, 0.1, 0.25, 0.6, 0.68)
      const aim = U.keys(seg(tt, 0.08, 0.97), AIM), jab = j1 + (0.7 + 0.3 * i.seed) * j2
      if (top) { r.top.aim += aim; r.top.len += 0.32 * jab; r.top.tip += 0.5 * aim + 0.4 * jab } else { r.bottom.aim += aim; r.bottom.len += 0.32 * jab; r.bottom.tip += 0.5 * aim + 0.4 * jab }
      r.x += 1.5 * S * jab; r.sq += 0.04 * jab; r.tilt += 0.06 * S * U.hold(tt, 0.15, 0.3, 0.7, 0.92); freePole(r, top, 0.16 * i.side * jab)
    } })


  P.clip("help-point-circle", { tags: tags("help-point"), dur: 1800, cooldown: 0, calm: true,
    principles: ["staging", "arcs", "follow-through", "slow-in-out", "secondary-action"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), d = fd(c) || 140, tt = warp(t, 0.25 * (rnd(i, 2) - 0.5)), top = fy < 0.3
      const h = U.hold(tt, 0.1, 0.28, 0.8, 0.96), u = seg(tt, 0.32, 0.74), a = TAU * u * i.side, rw = 0.32 * d * U.pulse(u, 0, 1) ** 0.5
      r.aimX += h * (fx * d - fy * rw * Math.sin(a)); r.aimY += h * (fy * d + fx * rw * Math.sin(a))
      const ln = 0.2 * (Math.cos(a) - 1) * h
      if (top) { r.top.aim += h; r.top.tip += 0.7 * h; r.top.len += ln } else { r.bottom.aim += h; r.bottom.tip += 0.7 * h; r.bottom.len += ln }
      const own = U.hold(tt, 0, 0.06, 0.88, 1), me = U.hold(tt, 0.76, 0.82, 0.86, 0.94)
      eyeTo(r, own * (1 - me), 1.1 * fx - 0.15 * fy * Math.sin(a) * h, 1.1 * fy + 0.15 * fx * Math.sin(a) * h); eyeMe(r, me)
      r.tilt += 0.06 * S * h
    } })


  P.clip("help-point-stretch", { tags: tags("help-point"), dur: 1700, cooldown: 0, calm: true,
    principles: ["anticipation", "squash-stretch", "exaggeration", "staging", "follow-through"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), tt = warp(t, 0.25 * (i.seed - 0.5)), top = fy < 0.3
      const pre = U.pulse(tt, 0.04, 0.2), st = U.keys(seg(tt, 0.12, 0.98), AIM), long = U.hold(tt, 0.2, 0.36, 0.62, 0.82)
      const own = U.hold(tt, 0, 0.06, 0.88, 1), me = U.hold(tt, 0.66, 0.74, 0.82, 0.92)
      eyeTo(r, own * (1 - me), 1.2 * fx, 1.2 * fy); eyeMe(r, me); r.eye.narrow -= 0.35 * long; r.eye.glow += 0.3 * long
      if (top) { r.top.aim += st; r.top.len += 0.5 * long; r.top.tip += 0.9 * long } else { r.bottom.aim += st; r.bottom.len += 0.5 * long; r.bottom.tip += 0.9 * long }
      r.tilt += (0.12 + 0.05 * i.seed) * S * long; r.x += 4 * S * long; r.sq += -0.06 * pre + 0.05 * long
      r.bottom.rot += 0.15 * S * U.decay(seg(tt, 0.8, 1), 1.5, 3); freePole(r, top, 0.22 * i.side * long); r.eye.y -= 0.18 * i.side * U.pulse(tt, 0.62, 0.8)
    } })


  P.clip("help-point-polite", { tags: tags("help-point"), dur: 1250, cooldown: 0, calm: true,
    principles: ["staging", "timing", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), tt = warp(t, 0.45 * (rnd(i, 3) - 0.5)), top = fy < 0.3 && (fy < -0.2 || i.side > 0)
      const aim = 0.75 * U.keys(seg(tt, 0.1, 0.95), AIM), nd = U.keys(seg(tt, 0.34, 0.6), NOD)
      const own = U.hold(tt, 0, 0.06, 0.86, 1), me = U.hold(tt, 0.6, 0.68, 0.78, 0.88)
      eyeTo(r, own * (1 - me), 1.05 * fx, 1.05 * fy); eyeMe(r, me); r.eye.lid += 0.12 * U.hold(tt, 0.1, 0.2, 0.55, 0.65); smile(r, 0.5 * U.pulse(tt, 0.66, 0.92))
      if (top) { r.top.aim += aim; r.top.tip += 0.5 * aim } else { r.bottom.aim += aim; r.bottom.tip += 0.5 * aim }
      r.tilt += 0.05 * S * nd + 0.04 * S * aim; r.y += 1.2 * nd
    } })


  P.clip("help-point-guide", { tags: tags("help-point"), dur: 2000, cooldown: 0, calm: true,
    principles: ["staging", "overlapping", "slow-in-out", "timing", "follow-through"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), tt = warp(t, 0.25 * (i.seed - 0.5)), top = fy < 0.3
      const far = U.keys(tt, GUIDE), own = U.hold(tt, 0, 0.05, 0.88, 1), me = U.hold(tt, 0.64, 0.72, 0.8, 0.9)
      eyeTo(r, own * (1 - me), far * fx, far * fy); eyeMe(r, me); r.eye.narrow += 0.25 * U.hold(tt, 0.3, 0.45, 0.58, 0.66)
      const aim = U.keys(seg(tt, 0.06, 0.98), AIM), tip = U.hold(tt, 0.3, 0.44, 0.8, 0.94)
      if (top) { r.top.aim += aim; r.top.tip += 0.8 * tip; r.top.len += 0.15 * U.pulse(tt, 0.4, 0.55) } else { r.bottom.aim += aim; r.bottom.tip += 0.8 * tip; r.bottom.len += 0.15 * U.pulse(tt, 0.4, 0.55) }
      r.tilt += 0.07 * S * U.hold(tt, 0.1, 0.3, 0.8, 0.98); r.x += 2 * S * U.hold(tt, 0.4, 0.5, 0.62, 0.75)
      r.eye.y += 0.16 * i.side * U.pulse(tt, 0.14, 0.46); freePole(r, top, 0.15 * i.side * U.hold(tt, 0.2, 0.4, 0.7, 0.9))
    } })



  P.clip("help-send-wave", { tags: tags("help-send"), dur: 1200, cooldown: 0,
    principles: ["anticipation", "follow-through", "arcs", "secondary-action", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), tt = warp(t, 0.25 * (i.seed - 0.5)), a = 0.85 + 0.3 * rnd(i, 1)
      const w = U.hold(tt, 0.06, 0.24, 0.72, 0.95), wv = Math.sin(TAU * (i.side > 0 ? 2 : 2.5) * seg(tt, 0.2, 0.76))
      poleOut(r, true, S, 0.8 * w, (0.45 + 0.28 * a * wv) * w); r.top.len += 0.3 * w; r.top.tip += 0.4 * w
      const own = U.hold(tt, 0, 0.07, 0.86, 1), far = 1 + 0.25 * seg(tt, 0.2, 0.8)
      eyeTo(r, own, far * fx, far * fy - 0.12 * U.pulse(tt, 0.3, 0.8)); r.eye.glow += 0.3 * w; smile(r, 0.4 * U.pulse(tt, 0.6, 0.95))
      r.tilt += 0.05 * S * w; r.sq -= 0.04 * U.pulse(tt, 0, 0.14)
    } })


  P.clip("help-send-low-wave", { tags: tags("help-send"), dur: 1100, cooldown: 0,
    principles: ["follow-through", "secondary-action", "overlapping", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), tt = warp(t, 0.3 * (rnd(i, 2) - 0.5))
      const w = U.hold(tt, 0.04, 0.2, 0.7, 0.92), wv = Math.sin(TAU * (2 + (i.side > 0 ? 0 : 1)) * seg(tt, 0.16, 0.72))
      poleOut(r, false, S, 0.7 * w, (0.4 + 0.25 * wv) * w); r.bottom.len += 0.2 * w
      const own = U.hold(tt, 0, 0.06, 0.6, 0.72), me = U.hold(tt, 0.62, 0.72, 0.86, 1)
      eyeTo(r, own, 1.1 * fx, 1.1 * fy); eyeMe(r, me); smile(r, 0.7 * me)
      r.tilt += 0.04 * S * w; r.top.rot += 0.1 * S * U.decay(seg(tt, 0.2, 1), 2, 4)
    } })


  P.clip("help-send-salute", { tags: tags("help-send"), dur: 900, cooldown: 0,
    principles: ["timing", "anticipation", "follow-through", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), tt = warp(t, 0.3 * (i.seed - 0.5)), sl = U.keys(seg(tt, 0.12, 0.86), SALUTE)
      r.top.rot += S * (0.5 + 0.15 * i.side) * sl; r.top.len += 0.15 * sl; r.top.tip += 0.5 * U.pulse(tt, 0.2, 0.55)
      const own = U.hold(tt, 0, 0.06, 0.5, 0.62), me = U.hold(tt, 0.52, 0.62, 0.84, 1)
      eyeTo(r, own, 1.1 * fx, 1.1 * fy); eyeMe(r, me); smile(r, 0.6 * me)
      r.y += 1.2 * U.pulse(tt, 0.1, 0.4); r.sq -= 0.04 * U.pulse(tt, 0.08, 0.3); r.tilt += 0.03 * S * sl
    } })


  P.clip("help-send-follow", { tags: tags("help-send"), dur: 1400, cooldown: 0,
    principles: ["staging", "overlapping", "arcs", "slow-in-out", "follow-through", "appeal"],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), tt = warp(t, 0.4 * (rnd(i, 3) - 0.5)), far = 1 + (0.25 + 0.2 * i.seed) * U.keys(tt, STEP)
      const own = U.hold(tt, 0, 0.06, 0.7, 0.82), me = U.hold(tt, 0.72, 0.82, 0.9, 1)
      eyeTo(r, own, far * fx, far * fy - 0.25 * U.pulse(tt, 0.2, 0.7)); eyeMe(r, me); smile(r, 0.5 * me)
      const lean = U.hold(tt, 0.1, 0.36, 0.6, 0.86); r.tilt += 0.08 * S * lean; r.x += 3 * S * lean
      const wv = U.hold(tt, 0.4, 0.5, 0.66, 0.8); poleOut(r, i.side > 0, S, 0.6 * wv, (0.35 + 0.25 * Math.sin(TAU * 2 * seg(tt, 0.45, 0.78))) * wv)
      r.bottom.rot -= 0.1 * S * U.decay(seg(tt, 0.3, 1), 1.5, 3)
    } })


  P.clip("help-send-spark", { tags: tags("help-send"), dur: 1050, cooldown: 0,
    principles: ["anticipation", "follow-through", "secondary-action", "staging", "arcs"],
    cues: [[0.36, (c, api, i) => { const fx = fX(c), fy = fY(c); api.fx("blob", { n: 1, x: 0.3 * c.size.r * fx, y: -1.1 * c.size.r, dir: Math.atan2(fy - 0.4, fx), spread: 0.1, speed: 90, life: 650, size: 0.6, color: "core2" }) }]],
    update(t, r, c, i) {
      const S = fS(c), fx = fX(c), fy = fY(c), tt = warp(t, 0.2 * (rnd(i, 6) - 0.5)), fl = U.keys(seg(tt, 0.08, 0.7), SALUTE)
      r.top.rot += S * 0.55 * fl + 0.12 * i.side * U.pulse(tt, 0.5, 0.78); r.top.tip += 0.9 * U.hold(tt, 0.05, 0.2, 0.34, 0.42); r.top.len += 0.15 * U.pulse(tt, 0.1, 0.36) - 0.1 * U.pulse(tt, 0.36, 0.5)
      const own = U.hold(tt, 0.02, 0.1, 0.72, 0.86), far = 0.6 + 0.6 * seg(tt, 0.3, 0.7), me = U.hold(tt, 0.72, 0.8, 0.88, 1)
      eyeTo(r, own, far * fx, far * fy - (0.2 + 0.15 * i.side) * U.pulse(tt, 0.3, 0.7)); eyeMe(r, me); smile(r, 0.4 * me)
      r.sq -= 0.05 * U.pulse(tt, 0.05, 0.3); r.sq += 0.03 * U.pulse(tt, 0.3, 0.5); r.tilt += 0.04 * S * U.pulse(tt, 0.2, 0.7) * (0.8 + 0.4 * i.seed)
    } })




  P.clip("help-thanks-bow", { tags: tags("help-thanks"), dur: 1200, cooldown: 0,
    principles: ["anticipation", "slow-in-out", "solid-drawing", "follow-through", "appeal"],
    update(t, r, c, i) {
      const a = 0.85 + 0.3 * i.seed, tt = warp(t, 0.3 * (rnd(i, 1) - 0.5)), bw = U.keys(tt, BOW), k = K(c)
      r.y += 3 * a * bw; r.sq -= 0.07 * a * bw; r.scale -= 0.02 * bw; r.tilt += 0.05 * i.side * bw; r.cores.y += 1.5 * k * bw
      eyeTo(r, U.hold(tt, 0.1, 0.3, 0.68, 0.84), 0.1 * i.side, 0.75); r.eye.lid += 0.4 * U.hold(tt, 0.15, 0.4, 0.62, 0.84); r.eye.glow += 0.45 * U.hold(tt, 0.2, 0.4, 0.75, 1)
      r.top.len -= 0.35 * bw; r.top.rot += 0.08 * i.side * bw; r.lower.open -= 0.1 * bw
      const up = U.pulse(tt, 0.7, 1); eyeMe(r, up); smile(r, 0.7 * up)
    } })


  P.clip("help-thanks-courtly", { tags: tags("help-thanks"), dur: 1350, cooldown: 0,
    principles: ["anticipation", "arcs", "overlapping", "slow-in-out", "follow-through", "appeal"],
    update(t, r, c, i) {
      const sd = i.side, tt = warp(t, 0.3 * (i.seed - 0.5)), bw = U.keys(tt, BOW), bl = U.keys(seg(tt, 0.06, 1), BOW)
      r.tilt += (0.22 + 0.06 * i.seed) * sd * bw; r.y += 1.5 * bw; r.sq -= 0.04 * bw
      poleOut(r, true, -sd, 0.3 * bl, 0.6 * bl); poleOut(r, false, sd, 0.25 * bl, 0.3 * bl)
      eyeTo(r, U.hold(tt, 0.12, 0.3, 0.64, 0.8), 0.3 * sd, 0.6); r.eye.lid += 0.4 * U.hold(tt, 0.18, 0.4, 0.62, 0.8)
      const up = U.pulse(tt, 0.66, 1); eyeMe(r, up); smile(r, 0.8 * up); r.eye.glow += 0.3 * U.hold(tt, 0.2, 0.4, 0.8, 1)
    } })


  P.clip("help-thanks-glow", { tags: tags("help-thanks"), dur: 1000, cooldown: 0, calm: true,
    principles: ["timing", "exaggeration", "secondary-action", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const tt = warp(t, 0.3 * (i.seed - 0.5)), own = U.hold(tt, 0, 0.12, 0.85, 1), wide = U.hold(tt, 0.04, 0.16, 0.26, 0.4), hap = U.hold(tt, 0.32, 0.46, 0.76, 0.96)
      eyeMe(r, own); r.eye.narrow -= 0.3 * wide; r.eye.glow += 0.55 * U.hold(tt, 0.06, 0.25, 0.7, 1); smile(r, (1 + 0.2 * i.seed) * hap)
      r.top.rot += 0.15 * i.side * hap; r.bottom.rot -= 0.12 * i.side * hap; r.top.len += 0.12 * hap; r.orbit.scale += 0.04 * U.pulse(tt, 0.06, 0.5)
      r.sq += 0.03 * U.pulse(tt, 0.05, 0.35)
    } })


  P.clip("help-thanks-hop", { tags: tags("help-thanks"), dur: 1000, cooldown: 0,
    principles: ["anticipation", "squash-stretch", "arcs", "follow-through", "timing", "appeal"],
    update(t, r, c, i) {
      const tt = warp(t, 0.2 * (rnd(i, 2) - 0.5)), h = 4 + 2 * i.seed, k = K(c)
      const crouch = U.pulse(tt, 0, 0.2), air = U.arc(seg(tt, 0.18, 0.5), 1), land = U.pulse(tt, 0.48, 0.66)
      r.y += 1.8 * crouch - h * air + 1.5 * land; r.sq += -0.1 * crouch + 0.07 * U.pulse(tt, 0.17, 0.33) - 0.08 * land + 0.03 * U.decay(seg(tt, 0.64, 1), 1.5, 3)
      r.cores.y += 1.3 * k * U.pulse(tt, 0.2, 0.42) - 0.8 * k * land
      r.top.rot += 0.25 * i.side * U.decay(seg(tt, 0.2, 1), 2, 4); r.bottom.rot += 0.2 * i.side * U.decay(seg(tt, 0.24, 1), 2, 4)
      const own = U.hold(tt, 0.1, 0.22, 0.8, 1); eyeMe(r, own); smile(r, 0.9 * U.hold(tt, 0.2, 0.32, 0.75, 1))
    } })


  P.clip("help-thanks-shy", { tags: tags("help-thanks"), dur: 1300, cooldown: 0,
    principles: ["secondary-action", "timing", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const tt = warp(t, 0.3 * (i.seed - 0.5)), env = U.hold(tt, 0.04, 0.16, 0.6, 0.85), wg = Math.sin(TAU * 2 * seg(tt, 0.05, 0.75))
      r.tilt += (0.07 + 0.03 * i.seed) * i.side * wg * env; r.rot += 0.03 * wg * env; r.x += 1.2 * i.side * wg * env
      const dn = U.hold(tt, 0.05, 0.18, 0.4, 0.55), me = U.hold(tt, 0.45, 0.58, 0.82, 1)
      eyeTo(r, dn, 0.25 * i.side, 0.7); r.eye.lid += 0.35 * dn; eyeMe(r, me); smile(r, 0.9 * me); r.eye.glow += 0.4 * env
      r.top.len -= 0.22 * dn; r.bottom.len -= 0.18 * dn; r.top.rot += 0.12 * i.side * dn; r.scale -= 0.02 * dn
    } })


  P.clip("help-thanks-ember", { tags: tags("help-thanks"), dur: 1300, cooldown: 0, calm: true,
    principles: ["secondary-action", "staging", "slow-in-out", "appeal"],
    cues: [[0.3, (c, api, i) => api.fx("ember", { n: 1, x: 0.25 * c.size.r * i.side, y: -0.95 * c.size.r, size: 1, color: "core1" })]],
    update(t, r, c, i) {
      const tt = warp(t, 0.25 * (i.seed - 0.5)), gl = U.hold(tt, 0.05, 0.25, 0.7, 1), up = U.hold(tt, 0.26, 0.36, 0.64, 0.76), rise = seg(tt, 0.3, 0.7)
      r.eye.glow += 0.6 * gl; r.eye.size += 0.05 * gl
      eyeTo(r, up, 0.3 * i.side, -0.55 - 0.45 * rise); const me = U.hold(tt, 0.66, 0.76, 0.86, 1); eyeMe(r, me); smile(r, (0.8 + 0.3 * i.seed) * me)
      r.sq += 0.03 * U.pulse(tt, 0.2, 0.45); r.top.tip += 0.3 * U.pulse(tt, 0.12, 0.34); r.top.len += 0.1 * U.pulse(tt, 0.1, 0.4)
    } })


  P.clip("help-thanks-ring", { tags: tags("help-thanks"), dur: 1100, cooldown: 0,
    principles: ["secondary-action", "overlapping", "follow-through", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const tt = warp(t, 0.3 * (rnd(i, 4) - 0.5)), f = U.keys(seg(tt, 0.02, 0.96), FLOUR), fl = U.keys(seg(tt, 0.1, 1), FLOUR), sd = i.side
      r.orbit.rot += (0.22 + 0.08 * i.seed) * sd * f; r.orbit.scale += 0.05 * U.pulse(tt, 0.1, 0.5); r.lower.rot -= 0.08 * sd * fl; r.lower.open += 0.1 * U.pulse(tt, 0.2, 0.55)
      const bw = U.keys(seg(tt, 0.3, 1), BOW); r.y += 1.6 * bw; r.sq -= 0.04 * bw; eyeTo(r, 0.8 * bw, 0, 0.6); r.eye.lid += 0.3 * bw
      const me = U.pulse(tt, 0.05, 0.4) + U.pulse(tt, 0.72, 1); eyeMe(r, me); smile(r, 0.7 * me); r.eye.glow += 0.3 * U.hold(tt, 0.05, 0.2, 0.8, 1)
    } })



  P.clip("help-dismiss-nod", { tags: tags("help-dismiss"), dur: 800, cooldown: 0, calm: true,
    principles: ["timing", "slow-in-out", "follow-through", "appeal"],
    update(t, r, c, i) {
      const T = tS(c), tt = warp(t, 0.3 * (i.seed - 0.5)), nd = U.keys(seg(tt, 0.04, 0.6), NOD), own = U.hold(tt, 0.36, 0.56, 0.8, 1)
      r.y += (1.6 + 0.8 * i.seed) * nd; r.sq -= 0.04 * nd; r.eye.y += 0.35 * nd; r.eye.lid += 0.25 * nd; r.top.rot += 0.08 * i.side * nd; r.tilt += 0.04 * i.side * nd
      eyeTo(r, own, 0.85 * T, 0.12); r.eye.narrow += 0.12 * own
    } })


  P.clip("help-dismiss-of-course", { tags: tags("help-dismiss"), dur: 1050, cooldown: 0,
    principles: ["slow-in-out", "staging", "secondary-action", "appeal"],
    update(t, r, c, i) {
      const T = tS(c), sd = i.side, tt = warp(t, 0.3 * (rnd(i, 1) - 0.5)), h = U.hold(tt, 0.04, 0.26, 0.56, 0.88)
      r.tilt += (0.08 + 0.04 * i.seed) * sd * h; r.eye.lid += 0.18 * h; r.eye.glow += 0.15 * h
      r.top.rot += 0.2 * sd * h; r.top.len += 0.1 * h; r.bottom.rot += 0.08 * sd * U.decay(seg(tt, 0.1, 1), 1.5, 3.5)
      const me = U.hold(tt, 0.04, 0.16, 0.38, 0.5), own = U.hold(tt, 0.44, 0.6, 0.82, 1)
      eyeMe(r, me); smile(r, 0.4 * me); eyeTo(r, own, 0.85 * T, 0.12)
    } })


  P.clip("help-dismiss-shrug", { tags: tags("help-dismiss"), dur: 900, cooldown: 0,
    principles: ["timing", "squash-stretch", "follow-through", "appeal"],
    update(t, r, c, i) {
      const T = tS(c), k = K(c), tt = warp(t, 0.3 * (i.seed - 0.5)), sh = U.keys(seg(tt, 0.02, 0.8), SHRUG)
      r.y -= 3 * sh; r.sq += 0.06 * sh; r.tilt += 0.06 * i.side * sh; r.lower.y -= 3 * k * sh; r.lower.open -= 0.15 * sh; r.cores.y -= 1.2 * k * sh
      r.top.len += 0.3 * sh; r.top.rot += 0.16 * i.side * sh; r.bottom.len -= 0.2 * sh
      const me = U.hold(tt, 0.04, 0.14, 0.4, 0.52), own = U.hold(tt, 0.44, 0.6, 0.82, 1)
      eyeMe(r, me); smile(r, 0.6 * me); eyeTo(r, own, 0.85 * T, 0.1)
    } })


  P.clip("help-dismiss-step-back", { tags: tags("help-dismiss"), dur: 950, cooldown: 0,
    principles: ["staging", "solid-drawing", "slow-in-out", "timing"],
    update(t, r, c, i) {
      const T = tS(c), tt = warp(t, 0.3 * (rnd(i, 2) - 0.5)), st = U.keys(tt, STEP), nd = U.keys(seg(tt, 0.3, 0.68), NOD), own = U.hold(tt, 0.42, 0.6, 0.82, 1)
      r.scale -= (0.065 + 0.025 * i.seed) * st; r.y -= 1.5 * st; r.y += 1.4 * nd; r.eye.lid += 0.2 * nd; r.eye.y += 0.25 * nd; r.sq += 0.03 * U.pulse(tt, 0.06, 0.3)
      eyeTo(r, own, 0.85 * T, 0.12); r.top.rot -= 0.08 * T * U.decay(seg(tt, 0.1, 1), 1.5, 3.5)
      r.tilt += 0.04 * i.side * st; if (i.side > 0) r.bottom.rot += 0.15 * st; else r.top.rot -= 0.12 * st
    } })


  P.clip("help-dismiss-blink", { tags: tags("help-dismiss"), dur: 800, cooldown: 0, calm: true,
    principles: ["timing", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const T = tS(c), tt = warp(t, 0.3 * (i.seed - 0.5)), bl = U.hold(tt, 0.08, 0.26, 0.34 + 0.06 * rnd(i, 3), 0.52), own = U.hold(tt, 0.42, 0.62, 0.82, 1)
      r.eye.lid += 0.95 * bl; r.eye.glow += 0.15 * bl; r.sq -= 0.02 * bl; eyeTo(r, own, 0.85 * T, 0.12); r.eye.narrow += 0.1 * own; r.eye.y -= 0.2 * i.side * U.pulse(tt, 0.4, 0.75)
      r.top.rot += 0.05 * i.side * U.decay(seg(tt, 0.2, 1), 1.5, 3.5)
    } })


  P.clip("help-dismiss-wave-off", { tags: tags("help-dismiss"), dur: 950, cooldown: 0,
    principles: ["secondary-action", "follow-through", "timing", "appeal"],
    update(t, r, c, i) {
      const T = tS(c), tt = warp(t, 0.3 * (rnd(i, 4) - 0.5)), w = U.hold(tt, 0.04, 0.18, 0.6, 0.84), wv = Math.sin(TAU * (i.side > 0 ? 1.5 : 2) * seg(tt, 0.14, 0.66))
      poleOut(r, false, -T, (0.35 + 0.15 * i.seed) * w, (0.3 + 0.22 * wv) * w); r.top.rot += 0.08 * i.side * w
      const me = U.hold(tt, 0.04, 0.14, 0.4, 0.52), own = U.hold(tt, 0.44, 0.6, 0.82, 1)
      eyeMe(r, me); smile(r, 0.5 * me); eyeTo(r, own, 0.85 * T, 0.12); r.tilt += 0.03 * T * own * (1 - seg(tt, 0.82, 1))
    } })


  P.clip("help-dismiss-settle", { tags: tags("help-dismiss"), dur: 1100, cooldown: 0,
    principles: ["follow-through", "overlapping", "slow-in-out", "timing"],
    update(t, r, c, i) {
      const T = tS(c), tt = warp(t, 0.25 * (i.seed - 0.5)), sd = i.side
      const sit = U.keys(seg(tt, 0, 0.5), DIP); r.y += 2.5 * sit; r.sq -= 0.08 * sit; r.sq += 0.06 * U.decay(seg(tt, 0.3, 1), 1.6, 3.5)
      r.orbit.rot += 0.1 * sd * U.decay(seg(tt, 0.2, 1), 1.4, 3.5); r.lower.rot -= 0.08 * sd * U.decay(seg(tt, 0.26, 1), 1.4, 3.5)
      r.top.rot += 0.25 * sd * U.decay(seg(tt, 0.28, 1), 2, 4); r.bottom.rot -= 0.18 * sd * U.decay(seg(tt, 0.32, 1), 2, 4)
      const own = U.hold(tt, 0.06, 0.26, 0.8, 1); eyeTo(r, own, 0.85 * T, 0.14); r.eye.narrow += 0.2 * own; r.eye.lid += 0.1 * own
    } })



  P.clip("help-nod-yes", { tags: tags("help-nod"), layer: "over", dur: 520, cooldown: 0, calm: true,
    principles: ["timing", "follow-through", "appeal"],
    update(t, r, c, i) {
      const nd = U.keys(warp(t, 0.3 * (rnd(i, 3) - 0.5)), NOD), a = 0.8 + 0.4 * i.seed
      r.y += 2.2 * a * nd; r.sq -= 0.04 * nd; r.eye.y += 0.4 * nd; r.eye.lid += 0.22 * nd; r.top.rot += 0.08 * i.side * nd
    } })

  P.clip("help-nod-double", { tags: tags("help-nod"), layer: "over", dur: 760, cooldown: 0, calm: true,
    principles: ["timing", "follow-through", "appeal"],
    update(t, r, c, i) {
      const g = 0.4 + 0.06 * (rnd(i, 4) - 0.5), n1 = U.keys(seg(t, 0, g + 0.08), NOD), n2 = U.keys(seg(t, g, 0.96), NOD), nd = n1 + (0.6 + 0.3 * i.seed) * n2
      r.y += 2 * nd; r.sq -= 0.035 * nd; r.eye.y += 0.36 * nd; r.eye.lid += 0.2 * nd; r.top.rot += 0.07 * i.side * nd
    } })


  P.clip("help-nod-not-this", { tags: tags("help-nod"), layer: "over", dur: 650, cooldown: 0, calm: true,
    principles: ["timing", "slow-in-out", "follow-through"],
    update(t, r, c, i) {
      const u = warp(seg(t, 0.04, 0.86), 0.3 * (i.seed - 0.5)), a = 0.85 + 0.3 * rnd(i, 1), env = U.pulse(u, 0, 1) ** 0.6, sh = a * Math.sin(TAU * 2 * u) * env * i.side
      r.eye.x += 0.48 * sh; r.rot += 0.055 * Math.sin(TAU * 2 * u - 0.5) * env * i.side; r.top.rot -= 0.1 * sh; r.bottom.rot += 0.07 * sh
      r.eye.glow += 0.08 * env
    } })


  P.clip("help-nod-this-one", { tags: tags("help-nod"), layer: "over", dur: 600, cooldown: 0, calm: true,
    principles: ["anticipation", "squash-stretch", "exaggeration", "follow-through", "appeal"],
    update(t, r, c, i) {
      const tt = warp(t, 0.3 * (i.seed - 0.5)), a = 0.85 + 0.3 * rnd(i, 2), pk = a * U.keys(tt, SALUTE), tp = U.pulse(tt, 0.1, 0.8)
      r.eye.narrow -= 0.45 * tp; r.eye.glow += 0.4 * tp; r.eye.size += 0.06 * tp
      r.top.len += 0.3 * pk; r.top.tip += 0.45 * tp; r.top.rot += 0.08 * i.side * pk; r.sq += 0.05 * pk - 0.03 * U.pulse(tt, 0, 0.12)
    } })




  P.clip("help-life-check-reader", { tags: tags("help-life"), dur: 2400, cooldown: 0, calm: true,
    principles: ["staging", "timing", "pose-to-pose", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const tt = warp(t, 0.3 * (i.seed - 0.5)), half = U.hold(tt, 0.05, 0.14, 0.22, 0.28), me = U.hold(tt, 0.26, 0.36, 0.68, 0.8)
      eyeTo(r, 0.5 * half, 0, -0.3 * i.side); eyeMe(r, me); r.scale += (0.025 + 0.015 * i.seed) * me; r.top.len += 0.12 * me
      r.eye.lid += 0.9 * U.pulse(tt, 0.56, 0.64) + 0.25 * U.pulse(tt, 0.64, 0.82); r.eye.glow += 0.2 * U.pulse(tt, 0.6, 0.85)
      r.tilt += 0.03 * i.side * U.hold(tt, 0.3, 0.4, 0.6, 0.75)
    } })


  P.clip("help-life-almost-offer", { tags: tags("help-life"), dur: 2800, cooldown: 0,
    principles: ["anticipation", "timing", "staging", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const sd = i.side, tt = warp(t, 0.3 * (rnd(i, 1) - 0.5)), rise = U.hold(tt, 0.06, 0.24, 0.48, 0.78), tip = U.hold(tt, 0.12, 0.26, 0.42, 0.6)
      r.top.len += 0.35 * rise; r.top.rot += 0.25 * sd * rise; r.top.tip += 0.5 * tip; r.top.rot += 0.07 * sd * Math.sin(TAU * 3 * seg(tt, 0.36, 0.52)) * U.pulse(tt, 0.36, 0.52)
      const me = U.hold(tt, 0.16, 0.26, 0.44, 0.52); eyeMe(r, me); r.eye.narrow -= 0.2 * U.pulse(tt, 0.16, 0.32)
      const no = U.hold(tt, 0.5, 0.58, 0.66, 0.74); eyeTo(r, no, 0.2 * sd, 0.55); r.rot += 0.03 * Math.sin(TAU * 2 * seg(tt, 0.56, 0.74)) * U.pulse(tt, 0.56, 0.74)
      r.sq += 0.03 * rise - 0.03 * U.pulse(tt, 0.6, 0.85); r.eye.lid += 0.15 * U.pulse(tt, 0.66, 0.92)
    } })


  P.clip("help-life-tidy-orbit", { tags: tags("help-life"), dur: 3000, cooldown: 0,
    principles: ["staging", "secondary-action", "follow-through", "overlapping", "appeal"],
    update(t, r, c, i) {
      const k = K(c), tt = warp(t, 0.25 * (i.seed - 0.5)), look = U.hold(tt, 0.04, 0.14, 0.7, 0.8), reach = U.hold(tt, 0.16, 0.32, 0.52, 0.66)
      eyeTo(r, look, 0.6, -0.7); r.eye.narrow += 0.22 * look
      r.top.root += 0.75 * reach; r.top.rot += 0.75 * reach; r.top.len += 0.12 * reach
      const n1 = U.pulse(tt, 0.32, 0.42), n2 = i.side > 0 ? U.pulse(tt, 0.44, 0.52) : 0
      r.orbit.rot += 0.1 * (n1 + 0.85 * n2) - 0.05 * U.decay(seg(tt, 0.42, 1), 1.5, 3.5); r.orbit.x += 1.2 * k * (n1 + 0.85 * n2); r.top.rot += 0.12 * n2
      r.lower.rot += 0.04 * U.decay(seg(tt, 0.4, 1), 2, 4); r.top.rot += 0.12 * U.decay(seg(tt, 0.62, 1), 2, 4)
      smile(r, 0.7 * U.hold(tt, 0.76, 0.84, 0.9, 1))
    } })


  P.clip("help-life-practise-bow", { tags: tags("help-life"), dur: 2800, cooldown: 0,
    principles: ["timing", "slow-in-out", "staging", "secondary-action", "appeal"],
    update(t, r, c, i) {
      const sd = i.side, tt = warp(t, 0.25 * (rnd(i, 2) - 0.5)), b1 = U.keys(seg(tt, 0.04, 0.4), BOW), b2 = U.keys(seg(tt, 0.62, 0.86), BOW)
      r.tilt += 0.18 * sd * b1 - 0.1 * sd * b2; r.y += 2 * b1 + 1.2 * b2; r.sq -= 0.04 * (b1 + b2)
      eyeTo(r, 0.9 * b1 + 0.7 * b2, 0.2 * sd, 0.65); r.eye.lid += 0.4 * b1 + 0.3 * b2
      const caught = U.hold(tt, 0.42, 0.47, 0.54, 0.6); eyeMe(r, caught); r.eye.narrow -= 0.2 * caught
      r.eye.glow += 0.4 * U.hold(tt, 0.46, 0.56, 0.82, 0.98); r.top.rot += 0.1 * sd * U.decay(seg(tt, 0.86, 1), 2, 4)
    } })


  P.clip("help-life-peek-text", { tags: tags("help-life"), dur: 2400, cooldown: 0,
    principles: ["staging", "anticipation", "pose-to-pose", "timing", "appeal"],
    update(t, r, c, i) {
      const T = tS(c), tt = warp(t, 0.3 * (i.seed - 0.5)), h = U.hold(tt, 0.04, 0.22, 0.7, 0.88), X = U.keys(seg(tt, 0.2, 0.5), RX2)
      r.tilt += (0.06 + 0.03 * i.seed) * T * h; r.x += 3 * T * h
      eyeTo(r, h, 0.75 * T + 0.22 * X * U.hold(tt, 0.2, 0.24, 0.48, 0.52), 0.08); r.eye.narrow += 0.25 * U.hold(tt, 0.18, 0.26, 0.48, 0.52)
      const oh = U.pulse(tt, 0.5, 0.62); r.eye.narrow -= 0.45 * oh; r.eye.glow += 0.3 * oh; if (i.side > 0) r.top.len += 0.2 * oh; else r.bottom.len += 0.2 * oh
      const nd = U.keys(seg(tt, 0.6, 0.82), NOD); r.y += 1.5 * nd; r.eye.y += 0.2 * nd; smile(r, 0.6 * nd); r.tilt += 0.04 * i.side * nd
    } })


  P.clip("help-life-quiet-pride", { tags: tags("help-life"), dur: 2400, cooldown: 0,
    principles: ["squash-stretch", "slow-in-out", "secondary-action", "exaggeration", "appeal"],
    cues: [[0.42, (c, api, i) => api.fx("spark", { n: 1, x: 0.15 * c.size.r * i.side, y: -1.25 * c.size.r, size: 0.55, speed: 40, life: 520 })]],
    update(t, r, c, i) {
      const tt = warp(t, 0.3 * (rnd(i, 8) - 0.5)), puff = U.hold(tt, 0.08, 0.32, 0.62, 0.88), a = 0.85 + 0.3 * i.seed
      r.scale += 0.04 * a * puff; r.sq += 0.04 * puff; r.y -= 1.5 * puff
      r.top.len += 0.2 * puff; r.bottom.len += 0.1 * puff; r.top.rot += 0.1 * i.side * puff; r.bottom.rot -= 0.06 * i.side * puff; r.top.tip += 0.3 * U.pulse(tt, 0.3, 0.55)
      eyeTo(r, 0.6 * puff, 0.15 * i.side, -0.35); smile(r, puff); r.eye.glow += 0.15 * puff
      r.sq -= 0.03 * U.decay(seg(tt, 0.84, 1), 1.5, 3)
    } })


  P.clip("help-life-count-cores", { tags: tags("help-life"), dur: 2600, cooldown: 0,
    principles: ["timing", "overlapping", "secondary-action", "staging", "appeal"],
    update(t, r, c, i) {
      const k = K(c), tt = warp(t, 0.2 * (rnd(i, 3) - 0.5)), o = i.side > 0, sp = 0.16 + 0.03 * i.seed
      const c0 = U.pulse(tt, o ? 0.12 : 0.12 + 2 * sp, (o ? 0.12 : 0.12 + 2 * sp) + 0.14), c1 = U.pulse(tt, 0.12 + sp, 0.26 + sp), c2 = U.pulse(tt, o ? 0.12 + 2 * sp : 0.12, (o ? 0.12 + 2 * sp : 0.12) + 0.14)
      r.core0.scale += 0.3 * c0; r.core1.scale += 0.42 * c1; r.core2.scale += 0.55 * c2; r.core0.y -= 1.6 * k * c0; r.core1.y -= 2 * k * c1; r.core2.y -= 2.4 * k * c2
      r.top.rot += 0.12 * (c0 + c1 + c2) * i.side; r.top.len += 0.1 * (c0 + c1 + c2); r.eye.glow += 0.15 * (c0 + c1 + c2)
      const look = U.hold(tt, 0.06, 0.12, 0.6, 0.66); eyeTo(r, look, 0, 0.25)
      const me = U.hold(tt, 0.68, 0.76, 0.86, 0.96); eyeMe(r, me); smile(r, 0.6 * me)
    } })


  P.clip("help-life-straighten-up", { tags: tags("help-life"), dur: 2400, cooldown: 0,
    principles: ["timing", "follow-through", "anticipation", "overlapping", "appeal"],
    update(t, r, c, i) {
      const sd = i.side, tt = warp(t, 0.2 * (i.seed - 0.5)), ln = U.keys(tt, LEANK)
      r.tilt += (0.1 + 0.03 * i.seed) * sd * ln; r.x += 1.5 * sd * ln; r.top.rot -= 0.08 * sd * ln
      const no = U.pulse(tt, 0.34, 0.44); r.eye.narrow -= 0.4 * no; r.eye.lid += 0.2 * U.pulse(tt, 0.33, 0.37)
      r.top.rot += 0.15 * sd * U.decay(seg(tt, 0.46, 1), 2, 4); r.bottom.rot -= 0.1 * sd * U.decay(seg(tt, 0.5, 1), 2, 4)
      const nd = U.keys(seg(tt, 0.7, 0.9), NOD); r.y += 1.2 * nd; r.eye.y += 0.2 * nd; smile(r, 0.5 * nd)
    } })


  P.clip("help-life-hum", { tags: tags("help-life"), dur: 3600, cooldown: 0,
    principles: ["timing", "secondary-action", "overlapping", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const k = K(c), env = U.hold(t, 0.04, 0.14, 0.84, 0.96), u = seg(t, 0.04, 0.96), nb = i.seed < 0.5 ? 2 : 2.5, sw = Math.sin(TAU * nb * u), bt = Math.sin(TAU * 2 * nb * u) ** 2
      r.top.rot += (0.2 + 0.06 * i.seed) * sw * env * i.side; r.bottom.rot -= 0.16 * Math.sin(TAU * nb * u - 0.5) * env * i.side; r.tilt += 0.04 * sw * env * i.side
      r.cores.y -= 1.1 * k * bt * env; r.core2.y -= 0.8 * k * Math.sin(TAU * 2 * nb * u - 0.6) ** 2 * env; r.eye.glow += 0.2 * bt * env
      r.eye.lid += 0.28 * env; r.eye.narrow += 0.2 * env; r.lower.open += 0.05 * Math.sin(TAU * 2 * nb * u) * env
    } })


  P.clip("help-life-antenna", { tags: tags("help-life"), dur: 2400, cooldown: 0,
    principles: ["anticipation", "staging", "secondary-action", "timing", "slow-in-out"],
    update(t, r, c, i) {
      const sd = i.side, tt = warp(t, 0.3 * (rnd(i, 4) - 0.5)), perk = U.hold(tt, 0.06, 0.2, 0.6, 0.84)
      r.top.len += (0.45 + 0.15 * i.seed) * perk; r.top.tip += 0.25 * perk; r.top.bend += 0.18 * Math.sin(TAU * 1.5 * seg(tt, 0.2, 0.6)) * U.pulse(tt, 0.2, 0.6)
      const sideX = U.keys(seg(tt, 0.2, 0.6), STEP); eyeTo(r, perk, 0.45 * sd - 0.7 * sd * sideX, -0.85); r.eye.narrow += 0.25 * perk
      r.sq += 0.03 * perk - 0.04 * U.pulse(tt, 0.62, 0.84); r.y -= 1 * perk
    } })


  P.clip("help-life-smooth-band", { tags: tags("help-life"), dur: 2800, cooldown: 0,
    principles: ["secondary-action", "overlapping", "follow-through", "staging", "slow-in-out"],
    update(t, r, c, i) {
      const sd = i.side, tt = warp(t, 0.25 * (i.seed - 0.5)), rp = Math.sin(TAU * 4 * seg(tt, 0.04, 0.7)) * U.hold(tt, 0.03, 0.12, 0.3, 0.68)
      r.lower.open += 0.16 * rp; r.lower.rot += 0.035 * rp
      const sl = U.keys(tt, SLIDE) * sd; r.bottom.root += 0.8 * sl; r.bottom.rot -= 0.5 * sl
      const own = U.hold(tt, 0.04, 0.14, 0.72, 0.82); eyeTo(r, own, 0.35 * sl, 0.75); r.eye.narrow += 0.15 * own
      smile(r, 0.6 * U.hold(tt, 0.78, 0.86, 0.9, 1))
    } })


  P.clip("help-life-flex-poles", { tags: tags("help-life"), dur: 2600, cooldown: 0,
    principles: ["anticipation", "squash-stretch", "follow-through", "overlapping", "appeal"],
    update(t, r, c, i) {
      const tt = warp(t, 0.25 * (rnd(i, 5) - 0.5)), topFirst = i.side > 0, s1 = U.hold(tt, 0.06, 0.2, 0.26, 0.38), s2 = U.hold(tt, 0.34, 0.48, 0.54, 0.66)
      const sT = topFirst ? s1 : s2, sB = topFirst ? s2 : s1
      r.top.len += 0.55 * sT; r.top.bend += 0.25 * sT; r.bottom.len += 0.45 * sB; r.bottom.bend -= 0.2 * sB; r.sq += 0.05 * sT - 0.035 * sB
      eyeTo(r, sT, 0.1, -0.9); eyeTo(r, sB, -0.1, 0.8)
      const sh = U.decay(seg(tt, 0.66, 1), 3, 4); r.top.rot += 0.22 * sh; r.bottom.rot -= 0.2 * sh; r.orbit.rot += 0.03 * sh
      const me = U.hold(tt, 0.72, 0.8, 0.88, 0.98); eyeMe(r, me); r.eye.narrow += 0.2 * me
    } })


  P.clip("help-life-rehearse-point", { tags: tags("help-life"), dur: 2600, cooldown: 0,
    principles: ["pose-to-pose", "timing", "staging", "secondary-action", "appeal"],
    update(t, r, c, i) {
      const T = tS(c), tt = warp(t, 0.25 * (i.seed - 0.5)), g1 = U.keys(seg(tt, 0.06, 0.42), GEST), g2 = U.keys(seg(tt, 0.46, 0.68), GEST)
      r.aimX += (g1 + g2) * 140 * T; r.aimY += (g1 + g2) * 10; r.top.aim += 0.75 * g1; r.top.tip += 0.5 * g1
      if (i.side > 0) { r.top.aim += 0.45 * g2; r.top.tip += 0.3 * g2 } else { r.bottom.aim += 0.5 * g2; r.bottom.tip += 0.3 * g2 }
      eyeTo(r, U.hold(tt, 0.04, 0.12, 0.66, 0.7), 0.9 * T, 0.05)
      const caught = U.hold(tt, 0.7, 0.76, 0.84, 0.96); eyeMe(r, caught); r.eye.lid += 0.25 * caught; r.eye.glow += 0.25 * caught; r.sq -= 0.03 * caught
    } })


  P.clip("help-life-tiptoe", { tags: tags("help-life"), dur: 2400, cooldown: 0,
    principles: ["squash-stretch", "anticipation", "straight-ahead", "timing", "appeal"],
    update(t, r, c, i) {
      const sd = i.side, tt = warp(t, 0.25 * (rnd(i, 6) - 0.5)), rise = U.hold(tt, 0.08, 0.26, 0.62, 0.8)
      r.bottom.len += 0.55 * rise; r.y -= (3.5 + 1.5 * i.seed) * rise; r.sq += 0.04 * rise - 0.06 * U.pulse(tt, 0.02, 0.1) - 0.05 * U.pulse(tt, 0.78, 0.92)
      r.tilt += 0.05 * Math.sin(TAU * 2.5 * seg(tt, 0.24, 0.66)) * U.pulse(tt, 0.24, 0.66) + 0.012 * U.noise(tt * 6, i.seed * 9) * rise
      const X = U.keys(seg(tt, 0.24, 0.62), STEP); eyeTo(r, rise, -0.8 * sd + 1.5 * sd * X, -0.35)
    } })


  P.clip("help-life-polish-eye", { tags: tags("help-life"), dur: 2400, cooldown: 0, calm: true,
    principles: ["secondary-action", "timing", "exaggeration", "appeal"],
    update(t, r, c, i) {
      const tt = warp(t, 0.25 * (i.seed - 0.5)), w1 = U.pulse(tt, 0.08, 0.24), w2 = U.pulse(tt, 0.28, 0.44), sd = i.side
      r.eye.lid += 0.55 * (w1 + w2); r.eye.lidTilt += 0.45 * sd * (w1 - w2); r.lower.rot += 0.05 * sd * (w1 - w2); r.eye.narrow += 0.2 * (w1 + w2)
      const shine = U.hold(tt, 0.48, 0.58, 0.76, 0.96); eyeMe(r, shine); r.eye.glow += 0.45 * shine; r.eye.narrow -= 0.2 * shine; r.eye.size += 0.04 * shine
      r.eye.lid += 0.9 * U.pulse(tt, 0.8, 0.88); r.top.tip += 0.25 * U.pulse(tt, 0.5, 0.75)
    } })


  P.clip("help-life-oops", { tags: tags("help-life"), dur: 2600, cooldown: 0,
    principles: ["anticipation", "exaggeration", "follow-through", "timing", "staging", "appeal"],
    update(t, r, c, i) {
      const sd = i.side, tt = warp(t, 0.2 * (rnd(i, 7) - 0.5)), f = U.keys(tt, OOPS)
      const flop = U.hold(tt, 0.26, 0.34, 0.62, 0.72)
      r.top.rot += (0.62 + 0.15 * i.seed) * sd * f; r.top.bend += 0.7 * sd * flop; r.top.len += 0.15 * U.pulse(tt, 0.1, 0.3) + 0.25 * flop
      const oh = U.hold(tt, 0.32, 0.36, 0.44, 0.5); r.eye.narrow -= 0.5 * oh; r.eye.size += 0.08 * oh; eyeTo(r, oh, 0.5 * sd, -0.6); r.sq -= 0.04 * U.pulse(tt, 0.3, 0.42)
      const look = U.hold(tt, 0.46, 0.52, 0.6, 0.66); eyeMe(r, look)
      const shy = U.hold(tt, 0.7, 0.76, 0.86, 0.98); r.eye.lid += 0.3 * shy; r.eye.glow += 0.35 * shy; eyeTo(r, 0.6 * shy, -0.2 * sd, 0.5)
    } })
})()
} catch (e) { console.warn("companion pack help_act", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("help_eye_cx");


(function packHelpEyeCx() {
  const P = typeof GSPet === "object" ? GSPet : null
  if (!P) return
  const U = P.util, TAU = Math.PI * 2
  const principles = ["anticipation", "overlapping", "follow-through", "slow-in-out", "arcs", "staging", "appeal"]
  const pulse = U.pulse, hold = U.hold, smooth = U.smooth
  const phase = (t, a, b) => smooth(U.clamp((t - a) / (b - a), 0, 1))

  const SKIP = ["idea-flicker", "over-band-rim", "brave-lift", "small-core-peek", "cores-column"]
  function add(name, dur, pose) {
    if (SKIP.includes(name)) return
    P.clip("help-eye-cx-" + name, {
      tags: ["help", "help-life"], dur, cooldown: 0, loop: false, principles,
      update(t, r, c, i) {
        const k = i.seed, s = i.side, a = 0.82 + 0.28 * k
        const u = t + (k - 0.5) * 0.16 * Math.sin(Math.PI * t)
        const e = U.env(u, 0.14, 0.18), pre = pulse(u, 0, 0.16)
        pose(u, r, a, s, k, e)
        r.eye.gaze = -e
        r.eye.narrow += 0.09 * pre
        r.eye.x -= 0.045 * s * pre
        r.tilt += s * a * (0.026 * pulse(u, 0.13, 0.83) - 0.014 * pre)
        r.y += 0.35 * a * pulse(u, 0.17, 0.86)
        r.disc.sq += 0.012 * a * pulse(u, 0.18, 0.87)
        r.orbit.y += 0.18 * s * pulse(u, 0.21, 0.94)
        r.top.bend += 0.035 * s * a * U.decay(U.lag(u, 0.3 + 0.06 * k), 1.2, 3)
        r.bottom.bend -= 0.03 * s * a * U.decay(U.lag(u, 0.34 - 0.04 * k), 1.1, 3)
      }
    })
  }

  add("follow-fly", 3300, (t, r, a, s, k, e) => {
    const q = phase(t, 0.12, 0.72), w = TAU * q
    r.eye.x = s * a * (0.5 * Math.sin(w) * e + 0.22 * pulse(t, 0.75, 0.94))
    r.eye.y = 0.32 * a * (1 - Math.cos(w)) * e
    r.eye.lidTilt = s * 0.18 * pulse(t, 0.76, 0.96)
    r.orbit.rot = 0.06 * s * pulse(t, 0.24, 0.9)
  })
  add("read-three-lines", 3600, (t, r, a, s, k, e) => {
    const q = U.clamp((t - 0.12) / 0.7, 0, 1) * 3, row = Math.min(2, Math.floor(q))
    const f = Math.min(1, q - row), sweep = phase(f, 0, 0.83)
    r.eye.x = a * (-0.55 + 1.1 * sweep) * e
    r.eye.y = a * (-0.28 + 0.25 * row + 0.05 * Math.sin(Math.PI * f)) * e
    r.eye.lid = 0.22 * (pulse(t, 0.315, 0.36) + pulse(t, 0.55, 0.595))
    r.band.rot = 0.025 * s * e
  })
  add("wonder", 2800, (t, r, a, s, k, e) => {
    const w = hold(t, 0.14, 0.59, 0.72, 1)
    r.eye.narrow = -0.58 * a * w; r.eye.size = 0.16 * a * w
    r.eye.glow = 0.27 * w; r.eye.y = -0.13 * w
    r.orbit.spin = -0.18 * w; r.top.len = 0.08 * pulse(t, 0.3, 0.94)
  })
  add("bright-squint", 2400, (t, r, a, s, k, e) => {
    const w = hold(t, 0.12, 0.3, 0.64, 1)
    r.eye.narrow = 0.72 * a * w; r.eye.lid = 0.28 * w
    r.eye.lidTilt = 0.2 * s * w; r.eye.x = -0.13 * s * w
    r.band.rot = -0.07 * s * pulse(t, 0.23, 0.94)
  })
  add("big-core-shelter", 2500, (t, r, a, s, k, e) => {
    const w = hold(t, 0.16, 0.42, 0.66, 1)
    r.core0.scale = 0.25 * a * w
    r.core1.x = -3.8 * w; r.core1.y = 1.6 * w; r.core1.scale = -0.35 * w
    r.core2.x = -5 * w; r.core2.y = 2.8 * w; r.core2.scale = -0.48 * w
    r.eye.x = 0.08 * s * e
  })
  add("cores-row", 2600, (t, r, a, s, k, e) => {
    const w = hold(t, 0.17, 0.43, 0.64, 1), v = hold(t, 0.2 + 0.04 * k, 0.48, 0.67, 1)
    r.core0.x = -3 * w; r.core1.x = 0.8 * v; r.core1.y = 3 * v
    r.core2.x = 3.8 * w; r.core2.y = 5 * w
    r.core0.sq = 0.025 * a * w; r.eye.lidTilt = 0.08 * s * e
  })
  add("cores-column", 2700, (t, r, a, s, k, e) => {
    const w = hold(t, 0.15, 0.45, 0.63, 1), v = hold(t, 0.2, 0.48 + 0.04 * k, 0.67, 1)
    r.core0.y = 3 * w; r.core1.x = -3 * v; r.core1.y = -0.7 * v
    r.core2.x = -5.5 * w; r.core2.y = -3.6 * w
    r.eye.size = 0.04 * a * w; r.eye.x = 0.06 * s * e
  })
  add("small-core-peek", 1900, (t, r, a, s, k, e) => {
    const w = hold(t, 0.18, 0.48, 0.59, 0.73)
    r.core2.x = 5 * s * a * w; r.core2.y = -1.5 * w
    r.core2.scale = 0.1 * w; r.eye.x = 0.1 * s * pulse(t, 0.32, 0.89)
    r.eye.lid = 0.18 * pulse(t, 0.64, 0.8)
  })
  add("rest-eye", 3600, (t, r, a, s, k, e) => {
    r.eye.lid = hold(t, 0.1, 0.34, 0.69 + 0.04 * k, 1)
    r.eye.glow = -0.18 * e; r.eye.droop = 0.13 * e
    r.eye.lidTilt = 0.06 * s * e; r.band.open = -0.08 * pulse(t, 0.22, 0.92)
  })
  add("slanted-wink", 1500, (t, r, a, s, k, e) => {
    const w = hold(t, 0.17, 0.34, 0.46, 0.74)
    r.eye.lid = 0.72 * w; r.eye.lidTilt = 0.65 * s * w
    r.eye.glow = 0.12 * a * e; r.band.rot = 0.055 * s * pulse(t, 0.24, 0.88)
  })
  add("lid-chuckle", 1800, (t, r, a, s, k, e) => {
    const w = pulse(t, 0.17, 0.42) + 0.8 * pulse(t, 0.48, 0.76)
    r.eye.lid = 0.48 * a * w; r.eye.narrow = 0.18 * w
    r.eye.lidTilt = 0.1 * s * e; r.band.open = 0.09 * w
    r.sq = -0.025 * (pulse(t, 0.23, 0.48) + pulse(t, 0.54, 0.83))
  })
  add("ember-glow", 3400, (t, r, a, s, k, e) => {
    const w = pulse(t, 0.1, 1)
    r.eye.glow = 0.58 * a * w; r.eye.size = 0.07 * w
    r.core2.scale = 0.05 * pulse(t, 0.23 + 0.05 * k, 0.94)
    r.eye.lidTilt = 0.04 * s * e; r.band.open = 0.06 * pulse(t, 0.25, 0.97)
  })
  add("idea-flicker", 1600, (t, r, a, s, k, e) => {
    const w = pulse(t, 0.24, 0.43)
    r.eye.glow = 0.7 * a * w + 0.13 * pulse(t, 0.42, 0.94)
    r.eye.size = 0.09 * w; r.eye.y = -0.15 * pulse(t, 0.21, 0.82)
    r.top.tip = 0.42 * pulse(t, 0.34, 0.78); r.top.rot = 0.06 * s * e
  })
  add("brave-lift", 3100, (t, r, a, s, k, e) => {
    r.eye.droop = 0.48 * a * pulse(t, 0.1, 0.68)
    r.eye.y = 0.25 * pulse(t, 0.12, 0.61) - 0.2 * pulse(t, 0.56, 1)
    r.eye.glow = 0.22 * pulse(t, 0.52, 1); r.eye.lidTilt = -0.16 * s * e
    r.band.open = 0.12 * pulse(t, 0.65, 1)
  })
  add("over-band-rim", 2500, (t, r, a, s, k, e) => {
    const w = hold(t, 0.14, 0.42, 0.63, 1)
    r.eye.y = -0.38 * a * w; r.eye.x = 0.12 * s * w
    r.band.y = 3 * hold(t, 0.22, 0.5, 0.66, 1)
    r.band.open = 0.13 * w; r.eye.narrow = -0.16 * w
  })
  add("lid-hide-peek", 2800, (t, r, a, s, k, e) => {
    r.eye.lid = 0.93 * hold(t, 0.08, 0.25, 0.65, 1) - 0.38 * pulse(t, 0.41, 0.65)
    r.eye.x = 0.25 * s * a * pulse(t, 0.34, 0.82)
    r.eye.lidTilt = 0.22 * s * pulse(t, 0.35, 0.86)
  })
  add("orbit-pendulum", 3600, (t, r, a, s, k, e) => {
    const w = Math.sin(TAU * phase(t, 0.14, 0.9)) * e
    r.orbit.rot = 0.19 * a * s * w
    r.eye.x = 0.4 * a * s * Math.sin(TAU * phase(t, 0.09, 0.85)) * e
    r.eye.y = -0.12 * w * w; r.band.rot = -0.025 * s * w
  })
  add("orbit-face-ring", 3100, (t, r, a, s, k, e) => {
    const w = hold(t, 0.14, 0.49, 0.66, 1)
    r.orbit.spin = -1.06 * w; r.orbit.rot = 0.04 * s * a * w
    r.eye.narrow = -0.19 * w; r.eye.size = 0.06 * w
  })
  add("round-band-brow", 2300, (t, r, a, s, k, e) => {
    r.band.open = 0.7 * a * hold(t, 0.2, 0.43, 0.6, 1)
    r.eye.narrow = -0.32 * pulse(t, 0.12, 0.88)
    r.eye.lidTilt = 0.07 * s * e; r.band.rot = 0.03 * s * e
  })
  add("rings-counterturn", 3000, (t, r, a, s, k, e) => {
    const w = hold(t, 0.16, 0.48, 0.65, 1)
    r.orbit.rot = 0.17 * s * a * w; r.band.rot = -0.13 * s * a * w
    r.band.spin = -0.2 * s * w; r.orbit.spin = 0.16 * s * w
    r.eye.x = 0.13 * s * pulse(t, 0.09, 0.86)
  })
  add("two-eye-circles", 3800, (t, r, a, s, k, e) => {
    const q = phase(t, 0.13, 0.49) - phase(t, 0.51, 0.88), w = TAU * q
    r.eye.x = 0.34 * a * Math.sin(w) * e
    r.eye.y = 0.2 * a * (1 - Math.cos(w)) * e
    r.orbit.rot = 0.035 * s * pulse(t, 0.24, 0.96)
  })
  add("bottom-pole-glance", 2400, (t, r, a, s, k, e) => {
    r.eye.y = 0.52 * a * hold(t, 0.12, 0.3, 0.63, 1)
    r.eye.x = 0.09 * s * e
    r.bottom.rot = 0.16 * s * a * U.decay(U.lag(t, 0.38), 2, 2)
    r.bottom.len = 0.08 * pulse(t, 0.4, 0.93)
  })
  add("top-pole-glance", 2400, (t, r, a, s, k, e) => {
    r.eye.y = -0.52 * a * hold(t, 0.12, 0.3, 0.62, 1)
    r.eye.x = 0.1 * s * e
    r.top.bend = -0.28 * s * hold(t, 0.32, 0.5, 0.7, 1)
    r.top.len = -0.1 * pulse(t, 0.37, 0.95)
  })
  add("cross-focus", 2200, (t, r, a, s, k, e) => {
    const w = hold(t, 0.16, 0.43, 0.63, 1)
    r.core1.x = 1.8 * a * w; r.core2.x = -2 * a * w
    r.core1.y = -0.5 * w; r.core2.y = 0.7 * w
    r.eye.narrow = 0.28 * w; r.eye.lidTilt = 0.1 * s * e
  })
  add("dreamy-drift", 3500, (t, r, a, s, k, e) => {
    const w = hold(t, 0.16, 0.62, 0.7, 0.83)
    r.eye.x = 0.44 * s * a * w; r.eye.y = -0.22 * w * w
    r.eye.droop = 0.22 * w; r.eye.lid = 0.38 * pulse(t, 0.76, 0.86)
    r.eye.narrow = -0.18 * pulse(t, 0.85, 1)
    r.orbit.rot = 0.07 * s * pulse(t, 0.3, 1)
  })
  add("reader-nod", 2800, (t, r, a, s, k, e) => {
    r.eye.x = 0.08 * s * e; r.eye.narrow = -0.12 * a * e
    r.eye.y = 0.15 * pulse(t, 0.22, 0.62)
    r.y = 1.4 * a * pulse(t, 0.3, 0.76)
    r.disc.drop = -0.045 * pulse(t, 0.32, 0.83)
    r.band.open = -0.09 * pulse(t, 0.38, 0.9)
  })
  add("cores-breathe", 3600, (t, r, a, s, k, e) => {
    const w = Math.sin(TAU * phase(t, 0.13, 0.91)) * e
    r.core0.scale = 0.13 * a * w; r.core1.scale = -0.1 * a * w
    r.core2.scale = -0.13 * a * Math.sin(TAU * phase(t, 0.16 + 0.04 * k, 0.94)) * e
    r.eye.lidTilt = 0.04 * s * e; r.eye.glow = 0.08 * w
  })
  add("slit-focus", 2600, (t, r, a, s, k, e) => {
    r.eye.narrow = 0.8 * a * hold(t, 0.13, 0.34, 0.65, 1)
    const w = hold(t, 0.28, 0.49, 0.7, 1)
    r.top.rot = 0.17 * s * w; r.bottom.rot = -0.17 * s * w
    r.poles.bend = 0.12 * s * w; r.eye.x = 0.16 * s * e
  })
  add("relieved-widen", 2900, (t, r, a, s, k, e) => {
    r.eye.narrow = 0.54 * a * pulse(t, 0.08, 0.46) - 0.37 * a * pulse(t, 0.4, 1)
    r.eye.size = 0.09 * pulse(t, 0.43, 1); r.eye.glow = 0.21 * pulse(t, 0.45, 1)
    r.band.open = 0.18 * pulse(t, 0.51, 1); r.eye.lidTilt = 0.07 * s * e
  })

  add("friendly-eye-roll", 4000, (t, r, a, s, k, e) => {
    r.eye.spin = TAU * phase(t, 0.16, 0.79) * (1 - phase(t, 0.88, 0.92))
    r.eye.lid = hold(t, 0.8, 0.87, 0.93, 1)
    r.eye.narrow = -0.12 * a * pulse(t, 0.12, 0.78)
    r.eye.lidTilt = 0.07 * s * e; r.orbit.rot = -0.06 * s * pulse(t, 0.28, 1)
  })
  add("blink-clear", 1800, (t, r, a, s, k, e) => {
    r.eye.lid = 0.65 * (pulse(t, 0.17, 0.29) + pulse(t, 0.34, 0.46) + pulse(t, 0.51, 0.63))
    r.eye.x = 0.11 * s * a * Math.sin(TAU * 2 * phase(t, 0.28, 0.83)) * e
    r.rot = 0.035 * s * U.decay(U.lag(t, 0.4), 2, 2)
    r.band.rot = -0.025 * s * pulse(t, 0.46, 0.94)
  })
  add("cores-arrive", 3000, (t, r, a, s, k, e) => {
    const w = hold(t, 0.08, 0.2, 0.25, 0.62)
    const v = hold(t, 0.1, 0.23, 0.34 + 0.05 * k, 0.78)
    const z = hold(t, 0.12, 0.26, 0.47, 0.94)
    r.core0.x = 2.5 * s * a * w; r.core0.y = -0.8 * w
    r.core1.x = -2.8 * s * a * (k < 0.5 ? v : z); r.core1.y = 1.2 * v
    r.core2.x = 3.6 * s * a * (k < 0.5 ? z : v); r.core2.y = -1.6 * z
    r.eye.glow = 0.12 * pulse(t, 0.64, 1)
  })
})()
} catch (e) { console.warn("companion pack help_eye_cx", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("help_life_cx");


(function packHelpLife() {
  const P = typeof GSPet === "object" ? GSPet : null
  if (!P) return
  const U = P.util, E = P.ease, TAU = 2 * Math.PI
  const principles = ["anticipation", "overlapping", "follow-through", "slow-in-out", "arcs", "staging", "appeal", "timing", "squash-stretch", "secondary-action"]
  const pulse = U.pulse, hold = U.hold
  const turn = t => E.smoother(U.clamp((t - 0.18) / 0.68, 0, 1))

  const SKIP = ["top-taps", "core-circle", "double-take", "count-cores", "shiver", "toe-wiggle", "look-up"]
  function add(name, dur, act) {
    if (SKIP.includes(name)) return
    P.clip("help-life-cx-" + name, {
      tags: ["help", "help-life"], dur, cooldown: 0, loop: false, principles,
      update(t, r, c, i) {
        if (t <= 0 || t >= 1) return
        const k = i.seed, s = i.side, a = 0.82 + 0.3 * k
        const u = t + (k - 0.5) * 0.11 * Math.sin(Math.PI * t)
        const prep = pulse(u, 0.01, 0.18), tail = U.decay(U.lag(u, 0.72), 1.5, 5)
        r.eye.narrow = 0.05 * prep
        r.eye.gaze = -0.75 * U.env(u, 0.12, 0.18)
        r.y = 0.25 * a * pulse(u, 0.045, 0.22)
        r.tilt = -0.012 * s * prep
        r.top.bend = s * a * (0.025 * pulse(u, 0.09 + 0.025 * k, 0.26) + 0.04 * tail)
        r.bottom.bend = -s * a * (0.02 * pulse(u, 0.115 - 0.025 * k, 0.28) + 0.03 * tail)
        act(u, r, s, a, k)
      }
    })
  }
  add("breath", 3400, (t, r, s, a) => {
    const e = pulse(t, 0.12, 0.9), b = pulse(t, 0.18, 0.96)
    r.eye.size = 0.035 * a * e; r.eye.glow = 0.08 * e
    r.sq = 0.045 * a * b; r.orbit.scale = 0.075 * a * b
    r.orbit.y = -0.7 * b; r.bottom.len = 0.04 * pulse(t, 0.25, 1)
    r.eye.x = 0.035 * s * e
  })
  add("stretch", 2900, (t, r, s, a, k) => {
    const b = hold(t, 0.18, 0.42, 0.58, 0.9), p = hold(t, 0.25, 0.49, 0.62, 0.97)
    r.eye.lid = 0.35 * pulse(t, 0.08, 0.76); r.sq = 0.085 * a * b
    r.top.len = 0.32 * a * p; r.bottom.len = 0.29 * a * hold(t, 0.28 - 0.06 * k, 0.46, 0.62, 0.98)
    r.top.rot = -0.12 * s * p; r.bottom.rot = 0.1 * s * p
  })
  add("yawn", 3200, (t, r, s, a) => {
    const e = hold(t, 0.09, 0.3, 0.52, 0.87), b = pulse(t, 0.18, 0.95)
    r.eye.lid = 0.82 * e; r.eye.size = 0.08 * a * b; r.eye.droop = 0.2 * e
    r.sq = 0.07 * a * b; r.orbit.scale = 0.035 * b
    r.top.len = 0.1 * pulse(t, 0.3, 0.98); r.eye.lidTilt = 0.08 * s * e
  })
  add("look-up", 2400, (t, r, s, a) => {
    const e = hold(t, 0.1, 0.32, 0.56, 0.88), b = hold(t, 0.2, 0.42, 0.6, 0.96)
    r.eye.y = -0.65 * a * e; r.eye.x = 0.1 * s * e
    r.y += -1.1 * b; r.orbit.y = -1.4 * b
    r.top.rot = -0.07 * s * pulse(t, 0.3, 0.98)
  })
  add("count-cores", 3000, (t, r, s, a, k) => {
    const p = pulse(t, 0.12, 0.4), q = pulse(t, 0.34, 0.63), z = pulse(t, 0.57, 0.87)
    r.core0.scale = 0.16 * a * (k < 0.5 ? p : z)
    r.core1.scale = 0.17 * a * q; r.core2.scale = 0.17 * a * (k < 0.5 ? z : p)
    r.eye.x = s * 0.16 * (p - z); r.eye.y = -0.1 * q
    r.top.tip = 0.05 * pulse(t, 0.21, 0.94)
  })
  add("trade-cores", 3200, (t, r, s, a) => {
    const p = hold(t, 0.16, 0.43, 0.56, 0.9), h = Math.sin(Math.PI * p)
    r.core0.x = 5.8 * s * p; r.core1.x = -5.8 * s * p
    r.core0.y = -2.5 * a * h; r.core1.y = 2.5 * a * h
    r.core2.y = -1.2 * pulse(t, 0.27, 0.96); r.eye.narrow += 0.12 * pulse(t, 0.07, 0.83)
  })
  add("core-circle", 3500, (t, r, s, a) => {
    const p = turn(t), z = TAU * p
    r.core2.x = 3.1 * a * (Math.cos(z) - 1); r.core2.y = 3.1 * a * s * Math.sin(z)
    r.core0.sq = 0.025 * pulse(t, 0.25, 0.95); r.eye.x = 0.1 * s * Math.sin(z)
    r.eye.y = -0.12 * pulse(t, 0.08, 0.85)
  })
  add("sticky-blink", 2600, (t, r, s, a) => {
    const close = hold(t, 0.12, 0.3, 0.36, 0.53), stuck = hold(t, 0.32, 0.48, 0.68, 0.9)
    r.eye.lid = 0.85 * close + 0.42 * stuck; r.eye.lidTilt = 0.08 * s * stuck
    r.eye.droop = 0.08 * a * stuck; r.orbit.y = 0.4 * pulse(t, 0.25, 0.97)
  })
  add("double-take", 2200, (t, r, s, a) => {
    const first = hold(t, 0.1, 0.23, 0.3, 0.43), second = hold(t, 0.49, 0.59, 0.73, 0.95)
    r.eye.x = s * a * (0.4 * first + 0.73 * second)
    r.eye.narrow += -0.27 * second; r.tilt += 0.05 * s * pulse(t, 0.58, 0.98)
    r.top.rot = 0.09 * s * pulse(t, 0.63, 1)
  })
  add("polish-orbit", 3900, (t, r, s, a) => {
    const p = turn(t), z = s * TAU * p, e = U.env(t, 0.15, 0.15)
    r.orbit.spin = t < 0.86 ? z : 0
    r.eye.x = 0.38 * a * Math.sin(z); r.eye.y = -0.22 * a * (1 - Math.cos(z))
    r.orbit.rot = 0.06 * s * e; r.top.bend += 0.08 * s * pulse(t, 0.25, 0.95)
  })
  add("band-hoop", 3700, (t, r, s, a) => {
    const p = turn(t), z = s * TAU * p
    r.band.spin = t < 0.86 ? z : 0; r.band.open = 0.08 * a * pulse(t, 0.2, 0.93)
    r.x = 1.4 * a * Math.sin(z); r.y += 0.6 * (1 - Math.cos(z))
    r.eye.x = -0.12 * s * pulse(t, 0.09, 0.8)
  })
  add("top-taps", 1900, (t, r, s, a) => {
    const p = pulse(t, 0.25, 0.43), q = pulse(t, 0.53, 0.73)
    r.eye.y = -0.24 * hold(t, 0.09, 0.2, 0.64, 0.89)
    r.top.rot = 0.16 * a * s * (p + 0.85 * q); r.top.len = -0.12 * (p + q)
    r.top.bend += -0.14 * s * (p + q); r.orbit.y = 0.5 * pulse(t, 0.3, 0.94)
  })
  add("shrug", 2400, (t, r, s, a, k) => {
    const e = hold(t, 0.12, 0.32, 0.47, 0.88), p = pulse(t, 0.23, 0.95)
    r.eye.lidTilt = 0.19 * s * e; r.eye.y = -0.13 * e
    r.top.root = 0.17 * s * p; r.bottom.root = -0.14 * s * pulse(t, 0.22 + 0.05 * k, 1)
    r.top.len = -0.11 * a * p; r.bottom.len = -0.1 * a * p; r.sq = -0.025 * p
  })
  add("content-hop", 1700, (t, r, s, a) => {
    const prep = pulse(t, 0.12, 0.32), air = pulse(t, 0.31, 0.66), land = pulse(t, 0.65, 0.85)
    r.eye.glow = 0.19 * pulse(t, 0.07, 0.88); r.eye.narrow += -0.14 * air
    r.y += a * (1.2 * prep - 5.3 * air); r.x = 0.9 * s * air
    r.sq = a * (-0.07 * prep + 0.07 * air - 0.05 * land)
    r.poles.len = 0.08 * pulse(t, 0.4, 0.92)
  })
  add("foot-rock", 3000, (t, r, s, a) => {
    const e = U.env(t, 0.2, 0.22), z = TAU * E.sine(t)
    r.eye.x = 0.17 * s * a * e * Math.sin(z + 0.3)
    r.tilt += 0.09 * s * a * e * Math.sin(z); r.y += -0.6 * e * Math.sin(z) ** 2
    r.bottom.bend += -0.12 * s * e * Math.sin(z - 0.3)
  })
  add("small-print", 3100, (t, r, s, a) => {
    const e = hold(t, 0.08, 0.28, 0.61, 0.85), b = hold(t, 0.2, 0.43, 0.67, 0.96)
    r.eye.x = 0.43 * s * a * e; r.eye.narrow += 0.5 * e; r.eye.size = -0.05 * e
    r.x = 3 * s * a * b; r.tilt += 0.09 * s * b
    r.top.rot = 0.1 * s * pulse(t, 0.34, 1)
  })
  add("figure-eight", 3600, (t, r, s, a) => {
    const z = TAU * turn(t), e = U.env(t, 0.13, 0.13)
    r.eye.x = 0.49 * s * a * Math.sin(z); r.eye.y = 0.23 * a * Math.sin(2 * z)
    r.orbit.rot = 0.035 * s * e * Math.sin(z - 0.15)
    r.top.bend += 0.05 * s * e * Math.sin(z - 0.3)
  })
  add("small-idea", 2700, (t, r, s, a) => {
    const thought = hold(t, 0.1, 0.28, 0.43, 0.59), idea = pulse(t, 0.51, 0.93)
    r.eye.narrow += 0.47 * thought - 0.3 * idea; r.eye.glow = 0.28 * a * idea
    r.eye.y = -0.15 * idea; r.eye.lidTilt = 0.11 * s * thought
    r.sq = 0.03 * pulse(t, 0.57, 0.98); r.top.tip = 0.1 * pulse(t, 0.64, 1)
  })
  add("sleep-catch", 3100, (t, r, s, a) => {
    const sleep = hold(t, 0.12, 0.39, 0.51, 0.64), catchUp = pulse(t, 0.6, 0.82)
    r.eye.lid = 0.85 * sleep; r.eye.droop = 0.35 * sleep; r.eye.narrow += -0.28 * catchUp
    r.tilt += s * a * (0.08 * pulse(t, 0.22, 0.69) - 0.04 * catchUp)
    r.y += 1.8 * sleep - 0.8 * catchUp; r.top.len = -0.1 * pulse(t, 0.32, 0.76)
    r.bottom.rot = 0.08 * s * U.decay(U.lag(t, 0.66), 1.5, 5)
  })
  add("shiver", 1500, (t, r, s, a, k) => {
    const e = pulse(t, 0.18, 0.84), z = TAU * (5 + k) * t
    r.eye.narrow += 0.23 * pulse(t, 0.08, 0.8); r.x = 0.8 * s * a * e * Math.sin(z)
    r.orbit.rot = 0.035 * s * e * Math.sin(z - 0.3)
    r.top.bend += 0.09 * s * e * Math.sin(z - 0.6); r.bottom.bend += -0.07 * s * e * Math.sin(z - 0.9)
  })
  add("proud-puff", 2700, (t, r, s, a) => {
    const e = hold(t, 0.1, 0.33, 0.5, 0.86), b = hold(t, 0.2, 0.43, 0.56, 0.95)
    r.eye.glow = 0.27 * a * e; r.eye.narrow += -0.16 * e; r.eye.y = -0.12 * e
    r.scale = 0.065 * a * b; r.disc.scale = 0.02 * b
    r.top.len = 0.1 * pulse(t, 0.3, 1); r.tilt += 0.025 * s * b
  })
  add("toe-wiggle", 2300, (t, r, s, a, k) => {
    const e = pulse(t, 0.24, 0.88), z = TAU * (2.5 + 0.4 * k) * t
    r.eye.y = 0.28 * hold(t, 0.1, 0.24, 0.66, 0.92); r.eye.x = 0.07 * s * e
    r.bottom.rot = 0.16 * s * a * e * Math.sin(z)
    r.bottom.bend += 0.16 * s * e * Math.sin(z - 0.4); r.bottom.root = 0.04 * s * e
  })
  add("adjust-orbit", 2800, (t, r, s, a) => {
    const p = hold(t, 0.2, 0.43, 0.56, 0.92)
    r.eye.y = -0.26 * hold(t, 0.08, 0.25, 0.57, 0.85)
    r.orbit.spin = 0.75 * a * p; r.orbit.y = -1.4 * p; r.orbit.rot = 0.075 * s * p
    r.top.bend += -0.13 * s * pulse(t, 0.29, 0.99)
  })
  add("skeptical-lid", 2500, (t, r, s, a) => {
    const p = hold(t, 0.11, 0.3, 0.56, 0.91)
    r.eye.lidTilt = 0.42 * s * a * p; r.eye.lid = 0.16 * p
    r.eye.x = -0.22 * s * p; r.eye.narrow += 0.2 * p
    r.orbit.rot = -0.025 * s * pulse(t, 0.24, 0.99)
  })
  add("core-pulse", 3500, (t, r, s, a, k) => {
    const dim = pulse(t, 0.12, 0.48), warm = pulse(t, 0.43, 0.94)
    r.eye.glow = a * (-0.24 * dim + 0.23 * warm); r.eye.size = -0.025 * dim + 0.03 * warm
    r.core0.scale = 0.04 * pulse(t, 0.48, 0.96)
    r.core1.scale = 0.045 * pulse(t, 0.5 + 0.025 * k, 0.98)
    r.core2.scale = 0.05 * pulse(t, 0.53 - 0.025 * k, 1); r.eye.x = 0.035 * s * warm
  })
  add("careful-look", 3200, (t, r, s, a) => {
    const left = hold(t, 0.09, 0.21, 0.3, 0.43), right = hold(t, 0.42, 0.54, 0.63, 0.77)
    const front = pulse(t, 0.73, 0.97)
    r.eye.x = 0.5 * a * (-left + right); r.eye.y = -0.09 * front
    r.eye.narrow += 0.13 * (left + right) - 0.1 * front; r.eye.glow = 0.12 * front
    r.tilt += 0.026 * s * pulse(t, 0.23, 0.95)
  })
  add("sigh", 3300, (t, r, s, a) => {
    const rise = pulse(t, 0.12, 0.52), sink = pulse(t, 0.43, 0.96)
    r.eye.lid = 0.38 * pulse(t, 0.08, 0.85); r.eye.droop = 0.21 * sink
    r.sq = a * (0.06 * rise - 0.045 * sink); r.y += -1.6 * rise + 2 * sink
    r.top.len = -0.09 * pulse(t, 0.54, 1); r.orbit.rot = 0.035 * s * sink
  })
  add("balance", 2400, (t, r, s, a) => {
    const wobble = U.decay(U.lag(t, 0.22), 2, 3), late = U.decay(U.lag(t, 0.31), 2, 4)
    r.eye.x = -0.22 * s * pulse(t, 0.09, 0.52); r.eye.narrow += 0.12 * pulse(t, 0.12, 0.74)
    r.tilt += 0.14 * s * a * wobble; r.x = 1.5 * s * wobble
    r.top.rot = -0.17 * s * late; r.bottom.root = 0.12 * s * late; r.orbit.y = -0.7 * late * late
  })
  add("disc-drop", 2800, (t, r, s, a) => {
    const p = pulse(t, 0.21, 0.91)
    r.eye.y = -0.18 * pulse(t, 0.09, 0.78); r.eye.narrow += -0.12 * p
    r.disc.drop = 0.32 * a * p; r.disc.sq = 0.025 * p
    r.top.len = 0.08 * pulse(t, 0.31, 0.98); r.orbit.rot = -0.035 * s * p
  })
  add("line-flick", 1600, (t, r, s, a) => {
    const p = pulse(t, 0.28, 0.52), tail = U.decay(U.lag(t, 0.48), 1.5, 5)
    r.eye.x = 0.16 * s * pulse(t, 0.09, 0.75); r.eye.narrow += 0.13 * pulse(t, 0.12, 0.42)
    r.line.rot = 0.19 * s * a * p + 0.025 * s * tail
    r.line.y = -1.5 * p; r.band.open = 0.08 * pulse(t, 0.35, 0.9)
  })
  add("level-roll", 4000, (t, r, s, a) => {
    const p = turn(t), z = s * TAU * p, e = pulse(t, 0.1, 0.94)

    r.rot = t < 0.86 ? z : 0; r.eye.spin = -r.rot
    r.eye.x = 0.12 * a * e * Math.cos(z); r.eye.y = -0.12 * a * e * Math.sin(z)
    r.eye.gaze = -U.env(t, 0.12, 0.14); r.y += -1.2 * Math.sin(Math.PI * p) ** 2
    r.top.len = -0.06 * pulse(t, 0.24, 0.96); r.bottom.len = -0.06 * pulse(t, 0.27, 1)
  })
  add("quiet-settle", 3600, (t, r, s, a, k) => {
    const e = pulse(t, 0.08, 0.5), b = pulse(t, 0.18, 0.63), o = pulse(t, 0.25, 0.74)
    r.eye.y = 0.14 * a * e; r.eye.lid = 0.21 * e; r.eye.gaze = -0.5 * e
    r.y += 0.9 * b; r.sq = -0.025 * b; r.disc.sq = -0.015 * pulse(t, 0.22, 0.68)
    r.orbit.rot = 0.04 * s * o; r.band.open = -0.04 * pulse(t, 0.31, 0.81)
    r.top.bend = 0.07 * s * pulse(t, 0.37 + 0.04 * k, 0.97)
    r.bottom.bend = -0.06 * s * pulse(t, 0.41 - 0.04 * k, 1)
  })
})()
} catch (e) { console.warn("companion pack help_life_cx", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("help_sign");


(function packHelpSign() {
  const P = typeof GSPet === "object" ? GSPet : null
  if (!P) return
  const E = P.ease, U = P.util, TAU = Math.PI * 2

  const signK = c => c.size.unit / 0.594
  const signLean = (r, c, w) => { if (c.body.peek) r.x += -26 * signK(c) * w }
  const signBall = (r, c, w) => { const k = signK(c); r.eye.gaze += -w; r.disc.scale += -0.85 * w; r.disc.y += 25 * k * w; r.cores.scale += -0.85 * w; r.cores.y += 25 * k * w
    r.core1.x += -1 * k * w; r.core1.y += 1 * k * w; r.core2.x += -2.4 * k * w; r.core2.y += 2.4 * k * w; r.orbit.scale += -0.85 * w; r.orbit.y += 25 * k * w; r.bottom.alpha += -w; signLean(r, c, w) }
  const signBang = (r, c, w) => { const k = signK(c); signBall(r, c, w); r.band.scale += -0.85 * w; r.band.y += 25 * k * w; r.top.scale += 0.6 * w; r.top.len += 0.6 * w; r.top.y += 18 * k * w }
  const signQ = (r, c, w) => { const k = signK(c); signBall(r, c, w); r.lower.spin += Math.PI * w; r.lower.open += 1.2 * w; r.lower.scale += -0.45 * w; r.lower.rot += 0.95 * w; r.lower.y += -14 * k * w
    r.line.alpha += -w; r.top.y += 30 * k * w; r.top.rot += Math.PI * w; r.top.len += -0.5 * w; r.top.scale += -0.3 * w }
  const signDots = (r, c, w) => { const k = signK(c); r.eye.gaze += -w; r.disc.sq += -0.5 * w; r.disc.scale += -0.25 * w; r.orbit.alpha += -w; r.band.alpha += -w; r.poles.alpha += -w
    r.core0.scale += -0.7 * w; r.core0.x += -20 * k * w; r.core0.rot += 0.49 * w; r.core1.scale += -0.33 * w; r.core1.x += -1.8 * k * w; r.core1.y += 1.8 * k * w; r.core1.rot += 0.49 * w
    r.core2.scale += 0.25 * w; r.core2.x += 15.7 * k * w; r.core2.y += 4.2 * k * w; signLean(r, c, w) }



  const fixBall = (r, c, d) => { const k = signK(c); r.disc.scale += -0.85 * d; r.disc.y += 25 * k * d; r.cores.scale += -0.85 * d; r.cores.y += 25 * k * d
    r.core1.x += -1 * k * d; r.core1.y += 1 * k * d; r.core2.x += -2.4 * k * d; r.core2.y += 2.4 * k * d; r.orbit.scale += -0.85 * d; r.orbit.y += 25 * k * d; r.bottom.alpha += -d }
  const fixDot = (r, c, d) => { const k = signK(c); fixBall(r, c, d); r.band.scale += -0.85 * d; r.band.y += 25 * k * d }
  const fixStroke = (r, c, d) => { const k = signK(c); r.top.scale += 0.6 * d; r.top.len += 0.6 * d; r.top.y += 18 * k * d }
  const fixLen = (r, c, d) => { r.top.len += 0.6 * d }
  const fixStem = (r, c, d) => { const k = signK(c); r.top.y += 30 * k * d; r.top.rot += Math.PI * d; r.top.len += -0.5 * d; r.top.scale += -0.3 * d }
  const fixHook = (r, c, d) => { const k = signK(c); r.lower.spin += Math.PI * d; r.lower.open += 1.2 * d; r.lower.scale += -0.45 * d; r.lower.rot += 0.95 * d; r.lower.y += -14 * k * d; r.line.alpha += -d }
  const fixLine = (r, c, d) => { r.line.alpha += -d }
  const fixPill = (r, c, d) => { r.disc.sq += -0.5 * d; r.disc.scale += -0.25 * d; r.orbit.alpha += -d; r.band.alpha += -d; r.poles.alpha += -d }
  const fixC0 = (r, c, d) => { const k = signK(c); r.core0.scale += -0.7 * d; r.core0.x += -20 * k * d; r.core0.rot += 0.49 * d }
  const fixC1 = (r, c, d) => { const k = signK(c); r.core1.scale += -0.33 * d; r.core1.x += -1.8 * k * d; r.core1.y += 1.8 * k * d; r.core1.rot += 0.49 * d }
  const fixC2 = (r, c, d) => { const k = signK(c); r.core2.scale += 0.25 * d; r.core2.x += 15.7 * k * d; r.core2.y += 4.2 * k * d }


  const sgn = v => v < 0 ? -1 : 1
  const toText = c => c.read ? sgn(c.read.x - c.body.x) : sgn(c.focus.dx || -1)
  const cl = (t, a, b) => U.clamp((t - a) / (b - a), 0, 1)
  const sh = (t, a, b, c2, d, fu, fd, ku, kd) => t < c2 ? fu(cl(t, a, b), ku) : 1 - fd(cl(t, c2, d), kd)
  const bell = v => 4 * v * (1 - v)
  const ring = (t, a, n) => U.decay(cl(t, a, 1), n || 2, 4)
  const CK = ["core0", "core1", "core2"]

  const dotXY = (r, c, x, y) => { const k = signK(c); r.disc.x += x * k; r.disc.y += y * k; r.cores.x += x * k; r.cores.y += y * k; r.orbit.x += x * k; r.orbit.y += y * k }
  const dotSq = (r, c, v) => { r.disc.sq += v; r.orbit.sq += v; r.cores.sq += v; dotXY(r, c, 0, -11 * v) }
  const dotXYB = (r, c, x, y) => { const k = signK(c); dotXY(r, c, x, y); r.band.x += x * k; r.band.y += y * k }
  const dotSqB = (r, c, v) => { r.band.sq += v; dotSq(r, c, v); const k = signK(c); r.band.y += -11 * v * k }

  const HX = 8.14, HY = 34.11
  const hookAbout = (r, c, phi, g) => { const u = c.size.unit, f = Math.exp(g), cs = Math.cos(phi), sn = Math.sin(phi)
    r.lower.rot += phi; r.lower.scale += g; r.lower.x += (HX - f * (cs * HX - sn * HY)) * u; r.lower.y += (HY - f * (sn * HX + cs * HY)) * u }

  const qBlink = (r, p) => { r.cores.sq += -0.6 * p; r.eye.glow += -0.15 * p }


  const dBlink = (r, p, w) => { r.core0.sq += -0.5 * p; r.core1.sq += -0.5 * p; r.core2.sq += -0.5 * p; r.core0.sqa += 0.49 * w; r.core1.sqa += 0.49 * w; r.eye.glow += -0.15 * p }



  const awake = (r, w) => { r.eye.lid += -w; r.eye.droop += -w }

  const bBlink = (r, p) => { r.eye.lid += 2 * p }


  const tuckV = w => U.smooth(cl(w, 0, 0.45)) * (1 - U.smooth(cl(w, 0.94, 1)))
  const tuckDots = (r, w) => { const v = tuckV(w); r.poles.len += -0.8 * v; r.poles.scale += -0.4 * v; r.orbit.scale += -0.7 * v; r.band.scale += -0.35 * v; r.band.open += -0.6 * v }
  const tuckFoot = (r, w) => { const v = tuckV(w); r.bottom.len += -0.8 * v; r.bottom.scale += -0.3 * v }

  const hug = (r, c, h, x) => { const k = signK(c); r.band.scale += -0.85 * h; r.band.y += 25 * k * h; r.band.x += x * k * h }

  const TQ = ["help", "help-sign-q"], TB = ["help", "help-sign-bang"], TD = ["help", "help-sign-dots"], TC = ["help", "help-sign-calm"], TN = ["help", "help-notice"], TI = ["help", "help-ignored"]



  { const D = 3900, m = x => x / D


    P.clip("help-q-fern", { tags: TQ, dur: D, cooldown: 0, principles: ["anticipation", "overlapping", "arcs", "follow-through", "slow-in-out", "staging", "appeal"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const wh = sh(t, m(130), m(800 + j), m(3200 + j), m(3520), E.out, E.inOut), w = sh(t, m(260), m(930 + j), m(3290), m(3700), E.inOut, E.smooth), wl = sh(t, m(20), m(170), m(3540), m(3780), E.smooth, E.smooth)
        signQ(r, c, w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w); const curl = bell(wh); hookAbout(r, c, 0.55 * curl, -0.5 * curl)
        const ant = am * U.pulse(t, 0, m(320)); r.sq += -0.05 * ant; r.eye.y += -0.4 * ant; r.lower.spin += -0.3 * ant
        dotXY(r, c, 4 * s * bell(w), 0)
        r.eye.y += -0.35 * U.hold(t, m(1150), m(1350), m(1950), m(2200)); r.eye.glow += 0.3 * U.hold(t, m(900), m(1300), m(3100), m(3400)); r.eye.narrow += -0.2 * U.hold(t, m(2200), m(2400), m(3000), m(3250))
        r.top.rot += 0.3 * am * s * ring(t, m(3650)); r.bottom.rot += -0.2 * am * s * ring(t, m(3680)); r.orbit.spin += 0.12 * ring(t, m(3600), 1.5) } }) }

  { const D = 4000, m = x => x / D


    P.clip("help-q-draw", { tags: TQ, dur: D, cooldown: 0, principles: ["overlapping", "arcs", "slow-in-out", "staging", "timing", "follow-through", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(600), m(3560), m(3860), E.back, E.smooth, 0.5), wl = sh(t, m(60), m(220), m(3720), m(3960), E.smooth, E.smooth)
        const wh = sh(t, m(480), m(1080 + j), m(3330 + j), m(3640), E.inOut, E.inOut)
        signQ(r, c, w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const q = U.smooth(cl(t, m(180), m(480))) * (1 - E.inOut(cl(t, m(480), m(1080 + j)))) + E.inOut(cl(t, m(3330 + j), m(3640))) * (1 - U.smooth(cl(t, m(3640), m(3950))))
        hookAbout(r, c, 1.05 * q, -1.3 * q)
        r.eye.y += 0.3 * U.pulse(t, m(100), m(600)) - 0.3 * U.hold(t, m(700), m(950), m(1150), m(1350)); qBlink(r, U.pulse(t, m(2100 + 3 * j), m(2420 + 3 * j)))
        r.eye.glow += 0.25 * U.hold(t, m(1100), m(1500), m(3000), m(3300))
        r.top.rot += 0.25 * am * s * ring(t, m(3800)); r.sq += 0.04 * ring(t, m(3800), 1.5) } }) }

  { const D = 3700, m = x => x / D


    P.clip("help-q-drop", { tags: TQ, dur: D, cooldown: 0, principles: ["squash-stretch", "timing", "overlapping", "follow-through", "slow-in-out", "staging"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(120), m(450), m(3330), m(3660), E.in, E.smooth), wh = sh(t, m(520), m(1060 + j), m(3360 + j), m(3630), E.back, E.inOut, 0.6), wl = sh(t, m(380), m(540), m(3590), m(3700), E.smooth, E.smooth)
        signQ(r, c, w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w); hug(r, c, w * (1 - wh), 0)
        dotSq(r, c, -0.3 * U.pulse(t, m(440), m(640)) + 0.07 * U.pulse(t, m(640), m(800)) + 0.12 * U.pulse(t, m(3330), m(3630))); r.sq += -0.05 * U.pulse(t, m(440), m(620))
        r.eye.y += 0.4 * U.pulse(t, m(60), m(450)); r.eye.narrow += 0.35 * U.pulse(t, m(430), m(680))
        const tx = toText(c); r.eye.x += 0.45 * tx * U.hold(t, m(1350), m(1500), m(1900), m(2050)); r.eye.glow += 0.3 * U.hold(t, m(2050), m(2300), m(3100), m(3350))
        dotXY(r, c, 0, -1.8 * U.pulse(t, m(2350 + 4 * j), m(2700 + 4 * j)))
        r.top.rot += 0.3 * am * s * ring(t, m(3560)); r.orbit.spin += 0.15 * ring(t, m(3580), 1.5) } }) }

  { const D = 3900, m = x => x / D, SW = [[200 / D, 0], [420 / D, 1, "out"], [700 / D, -0.42, "inOut"], [940 / D, 0.16, "inOut"], [1140 / D, -0.05, "inOut"], [1300 / D, 0, "inOut"]]


    P.clip("help-q-swing", { tags: TQ, dur: D, cooldown: 0, principles: ["arcs", "follow-through", "overlapping", "timing", "slow-in-out", "secondary-action"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(120), m(560), m(3600), m(3880), E.inOut, E.smooth), wh = sh(t, m(220), m(1300 + j), m(3570 + j), m(3800), E.out, E.inOut), wl = sh(t, m(110), m(260), m(3760), m(3890), E.smooth, E.smooth)
        signQ(r, c, w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const sw = 1.25 * s * U.keys(t - m(j), SW) * wh, out = -0.9 * s * E.inOut(cl(t, m(3570 + j), m(3800))) * wh
        hookAbout(r, c, sw + out, 0); r.eye.x += -0.3 * U.clamp(sw, -1, 1); r.eye.glow += 0.3 * U.hold(t, m(1300), m(1600), m(3300), m(3550))
        r.tilt += -0.03 * s * U.pulse(t, m(250), m(700)); r.top.rot += 0.25 * am * s * ring(t, m(3820)) } }) }

  { const D = 4400, m = x => x / D, W = [[400 / D, 0], [880 / D, 0.5, "inOut"], [1040 / D, 0.42, "inOut"], [1560 / D, 1, "inOut"]]


    P.clip("help-q-shy", { tags: TQ, dur: D, cooldown: 0, principles: ["timing", "slow-in-out", "anticipation", "overlapping", "appeal", "staging"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, tx = toText(c)
        const w = t < m(3920) ? U.keys(t - m(j), W) : 1 - E.sine(cl(t, m(3920), m(4300))), wh = t < m(3900) ? U.keys(t - m(80 + j), W) : 1 - E.sine(cl(t, m(3900), m(4260)))
        const wl = sh(t, m(330), m(520), m(4220), m(4390), E.smooth, E.smooth)
        signQ(r, c, w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const away = U.hold(t, m(0), m(400), m(900), m(1400)); r.eye.gaze += -away; r.eye.y += 0.35 * away; r.eye.x += -0.25 * tx * away; r.scale += -0.04 * U.hold(t, 0, m(400), m(1100), m(1700)); r.top.rot += 0.15 * s * away
        r.eye.y += 0.25 * U.hold(t, m(1500), m(1700), m(2150), m(2450)) + 0.22 * U.hold(t, m(3550), m(3750), m(3900), m(4250))
        r.eye.glow += 0.45 * U.hold(t, m(2300), m(2700), m(3400), m(3800)); r.eye.size += 0.05 * U.hold(t, m(2350), m(2600), m(3300), m(3600))
        r.scale += -0.03 * U.pulse(t, m(3920), m(4300)); r.top.rot += 0.15 * am * s * ring(t, m(4250), 1.5) } }) }

  { const D = 3300, m = x => x / D


    P.clip("help-q-bright", { tags: TQ, dur: D, cooldown: 0, weight: 0.5, principles: ["anticipation", "squash-stretch", "exaggeration", "timing", "arcs", "follow-through", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(110), m(380), m(2790), m(3060), E.back, E.smooth, 1.6), wh = sh(t, m(140), m(420 + j), m(2760 + j), m(3030), E.back, E.inOut, 1.6), wl = sh(t, m(20), m(160), m(3020), m(3200), E.smooth, E.smooth)
        const ws = sh(t, m(100), m(440 - j), m(2770 + j), m(3090), E.smooth, E.smooth)
        signQ(r, c, w); fixStem(r, c, ws - w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const ant = am * U.pulse(t, 0, m(160)); r.sq += -0.08 * ant + 0.07 * U.pulse(t, m(150), m(380)); r.eye.narrow += -0.4 * ant
        r.y += -5 * U.arc(cl(t, m(110), m(520)), 1) - 3 * U.arc(cl(t, m(2800), m(3120)), 1)
        r.eye.glow += 0.8 * U.pulse(t, m(300), m(800)) + 0.4 * U.hold(t, m(400), m(600), m(2650), m(2950))
        const h = U.hold(t, m(500), m(650), m(2600), m(2800)); r.eye.narrow += -0.3 * h; r.eye.size += 0.06 * h
        hookAbout(r, c, -0.08 * (U.pulse(t, m(1300 + j), m(1450 + j)) + U.pulse(t, m(1500 + j), m(1650 + j))), 0)
        r.top.rot += 0.3 * am * s * ring(t, m(3060)); r.sq += 0.05 * ring(t, m(3080), 1.5) } }) }

  { const D = 4000, m = x => x / D


    P.clip("help-q-plant", { tags: TQ, dur: D, cooldown: 0, principles: ["overlapping", "squash-stretch", "timing", "staging", "anticipation", "follow-through"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, k = signK(c)
        const w = sh(t, m(100), m(480), m(3640), m(3920), E.in, E.smooth), ws = sh(t, m(300), m(680 + j), m(3580), m(3880), E.in, E.smooth)
        const wh = sh(t, m(760 + j), m(1260 + j), m(3510 + j), m(3780), E.back, E.inOut, 0.8), wl = sh(t, m(680 + j), m(840 + j), m(3780), m(3980), E.smooth, E.smooth)
        signQ(r, c, w); fixStem(r, c, ws - w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w); hug(r, c, w * (1 - wh), 0)
        const thud = U.pulse(t, m(680 + j), m(870 + j)); r.top.y += 3 * k * thud; dotSq(r, c, -0.16 * thud)
        r.eye.y += -0.4 * U.hold(t, m(560), m(700), m(1000), m(1250)); r.eye.glow += 0.3 * U.hold(t, m(1200), m(1500), m(3300), m(3600))
        r.top.rot += 0.2 * s * U.pulse(t, m(300), m(520)) + 0.28 * am * s * ring(t, m(3880)); r.orbit.spin += 0.12 * ring(t, m(3800), 1.5) } }) }

  { const D = 3900, m = x => x / D


    P.clip("help-q-bounce", { tags: TQ, dur: D, cooldown: 0, principles: ["squash-stretch", "timing", "arcs", "overlapping", "follow-through", "exaggeration"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(480 + j), m(3380), m(3640), E.in, E.out), wh = sh(t, m(150), m(560 - j), m(3440 + j), m(3720), E.out, E.inOut), ws = sh(t, m(160), m(520 + j), m(3460), m(3760), E.inOut, E.smooth)
        const wl = sh(t, m(40), m(190), m(3720), m(3880), E.smooth, E.smooth)
        signQ(r, c, w); fixHook(r, c, wh - w); fixStem(r, c, ws - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const b1 = U.arc(cl(t, m(480 + j), m(760 + j)), 1), b2 = U.arc(cl(t, m(760 + j), m(940 + j)), 1), b3 = U.arc(cl(t, m(940 + j), m(1060 + j)), 1)
        dotXY(r, c, 0, -7 * b1 - 3 * b2 - 1.2 * b3 - 1.5 * U.arc(cl(t, m(2200 - j), m(2400 - j)), 1) - 4 * U.arc(cl(t, m(3380), m(3640)), 1))
        dotSq(r, c, -0.22 * U.pulse(t, m(460 + j), m(560 + j)) - 0.14 * U.pulse(t, m(740 + j), m(820 + j)) - 0.07 * U.pulse(t, m(920 + j), m(990 + j)) + 0.1 * U.pulse(t, m(540 + j), m(720 + j)) + 0.05 * U.pulse(t, m(800 + j), m(920 + j)) + 0.12 * U.pulse(t, m(3380), m(3600)))
        r.eye.y += 0.3 * U.hold(t, m(150), m(300), m(420), m(560)); r.eye.glow += 0.3 * U.hold(t, m(1300), m(1600), m(3200), m(3450))
        r.top.rot += 0.25 * am * s * ring(t, m(3760)) } }) }

  { const D = 3700, m = x => x / D


    P.clip("help-q-overshoot", { tags: TQ, dur: D, cooldown: 0, principles: ["follow-through", "exaggeration", "timing", "overlapping", "slow-in-out", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(560), m(3270), m(3560), E.inOut, E.smooth), wh = sh(t, m(200), m(820 + j), m(3150 + j), m(3450), E.elastic, E.inOut), wl = sh(t, m(80), m(230), m(3460), m(3660), E.smooth, E.smooth)
        signQ(r, c, w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        r.eye.y += -0.3 * U.hold(t, m(250), m(400), m(700), m(900)); r.eye.narrow += 0.25 * U.pulse(t, m(250), m(650))
        qBlink(r, U.pulse(t, m(1900 + 4 * j), m(2250 + 4 * j))); r.eye.glow += 0.3 * U.hold(t, m(1000), m(1300), m(2950), m(3200))
        r.orbit.spin += 0.18 * U.decay(cl(t, m(560), m(1300)), 2, 3); r.top.rot += 0.3 * am * s * ring(t, m(3520)); r.bottom.rot += -0.2 * am * s * ring(t, m(3540)) } }) }

  { const D = 3900, m = x => x / D


    P.clip("help-q-tilt", { tags: TQ, dur: D, cooldown: 0, principles: ["appeal", "staging", "slow-in-out", "pose-to-pose", "overlapping", "follow-through"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(200), m(620 + j), m(3300), m(3640), E.back, E.smooth, 0.5), ws = sh(t, m(260), m(700 + j), m(3320), m(3660), E.back, E.smooth, 0.5)
        const wh = sh(t, m(220), m(650 - j), m(3260 + j), m(3600), E.back, E.inOut, 0.5), wl = sh(t, m(100), m(250), m(3620), m(3820), E.smooth, E.smooth)
        signQ(r, c, w); fixStem(r, c, ws - w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const a = U.hold(t, m(1150 + j), m(1450 + j), m(2000 + j), m(2350 + j)), b = U.hold(t, m(2450), m(2700), m(2850), m(3100))
        r.tilt += 0.1 * s * a - 0.05 * s * b; r.eye.y += -0.2 * a; r.eye.x += 0.12 * s * a; r.eye.glow += 0.3 * U.hold(t, m(800), m(1100), m(3100), m(3400))
        r.top.rot += 0.25 * am * s * ring(t, m(3640)); r.sq += 0.04 * ring(t, m(3640), 1.5) } }) }

  { const D = 3800, m = x => x / D


    P.clip("help-q-nod", { tags: TQ, dur: D, cooldown: 0, principles: ["overlapping", "pose-to-pose", "appeal", "timing", "follow-through", "secondary-action"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const ws = sh(t, m(80), m(430), m(3390), m(3720), E.out, E.smooth), w = sh(t, m(200), m(600 + j), m(3330), m(3640), E.inOut, E.smooth)
        const wh = sh(t, m(300), m(760 + j), m(3250 + j), m(3560), E.back, E.inOut, 0.5), wl = sh(t, m(180), m(330), m(3560), m(3760), E.smooth, E.smooth)
        signQ(r, c, w); fixStem(r, c, ws - w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const nod = U.pulse(t, m(1450 + j), m(1680 + j)) + 0.75 * U.pulse(t, m(1720 + j), m(1950 + j)); hookAbout(r, c, -0.09 * nod, 0); r.top.rot += -0.04 * nod; r.eye.y += 0.12 * nod
        r.eye.glow += 0.3 * U.hold(t, m(900), m(1200), m(3100), m(3350)); r.eye.narrow += -0.2 * U.hold(t, m(2050), m(2250), m(3000), m(3250))
        r.top.rot += 0.3 * am * s * ring(t, m(3700)) } }) }

  { const D = 3500, m = x => x / D


    P.clip("help-q-blink", { tags: TQ, dur: D, cooldown: 0, principles: ["anticipation", "squash-stretch", "timing", "appeal", "follow-through"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(220), m(520 + j), m(2950), m(3230), E.back, E.smooth), wh = sh(t, m(240), m(560 - j), m(2920 + j), m(3200), E.back, E.inOut), wl = sh(t, m(120), m(270), m(3200), m(3380), E.smooth, E.smooth)
        const ws = sh(t, m(200), m(580 + j), m(2930 + j), m(3250), E.smooth, E.smooth)
        signQ(r, c, w); fixStem(r, c, ws - w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const ant = am * U.pulse(t, 0, m(260)); r.sq += -0.1 * ant + 0.08 * U.pulse(t, m(250), m(480)) - 0.06 * U.pulse(t, m(2880), m(3060)); r.y += 1.5 * ant; r.eye.narrow += 0.4 * ant
        qBlink(r, U.pulse(t, m(1250 + j), m(1380 + j)) + U.pulse(t, m(1420 + j), m(1550 + j)) + U.pulse(t, m(2350), m(2490))); r.eye.glow += 0.3 * U.hold(t, m(700), m(1000), m(2700), m(2950))
        r.top.rot += 0.3 * am * s * ring(t, m(3200)); r.sq += 0.05 * ring(t, m(3230), 1.5) } }) }

  { const D = 4000, m = x => x / D


    P.clip("help-q-roll", { tags: TQ, dur: D, cooldown: 0, principles: ["solid-drawing", "arcs", "overlapping", "timing", "slow-in-out", "secondary-action"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(750 + j), m(3420), m(3820), E.inOut, E.inOut), wh = sh(t, m(500), m(1000 + j), m(3300 + j), m(3640), E.out, E.inOut), wl = sh(t, m(160), m(320), m(3660), m(3880), E.smooth, E.smooth)
        signQ(r, c, w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const x = 11 * s * U.pulse(t, m(150), m(750 + j)) - 10 * s * U.pulse(t, m(3420), m(3820)); dotXY(r, c, x, 0); r.orbit.rot += x / 13; r.eye.spin += x / 13; hug(r, c, w * (1 - wh), x)
        r.orbit.rot += 0.06 * Math.sin(TAU * (t - m(1100)) / m(1500)) * U.hold(t, m(1100), m(1400), m(2900), m(3200))
        r.eye.x += 0.4 * toText(c) * U.hold(t, m(2100), m(2250), m(2600), m(2750)); r.eye.glow += 0.3 * U.hold(t, m(1100), m(1400), m(3100), m(3350))
        r.top.rot += 0.25 * am * s * ring(t, m(3800)) } }) }

  { const D = 4100, m = x => x / D


    P.clip("help-q-glance", { tags: TQ, dur: D, cooldown: 0, principles: ["staging", "anticipation", "pose-to-pose", "timing", "overlapping", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, tx = toText(c)
        const w = sh(t, m(550), m(1020 + j), m(3540), m(3880), E.back, E.smooth, 0.6), wh = sh(t, m(600), m(1080 - j), m(3480 + j), m(3800), E.back, E.inOut, 0.6), wl = sh(t, m(480), m(630), m(3820), m(4000), E.smooth, E.smooth)
        signQ(r, c, w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const look = U.hold(t, 0, m(100), m(350), m(500)); r.eye.gaze += -look; r.eye.x += 0.8 * tx * look; r.eye.narrow += 0.35 * look - 0.3 * U.pulse(t, m(450), m(800))
        r.eye.x += 0.45 * tx * (U.hold(t, m(1500 + j), m(1600 + j), m(1850 + j), m(1950 + j)) + U.hold(t, m(2650), m(2750), m(2950), m(3050))); r.eye.glow += 0.3 * U.hold(t, m(1100), m(1400), m(3300), m(3550))
        r.top.rot += 0.25 * am * s * ring(t, m(3850)) } }) }

  { const D = 3800, m = x => x / D


    P.clip("help-q-fall", { tags: TQ, dur: D, cooldown: 0, weight: 0.5, principles: ["anticipation", "squash-stretch", "timing", "arcs", "overlapping", "follow-through"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(260), m(620 + j), m(3300), m(3600), E.in, E.out), wh = sh(t, m(180), m(600), m(3240 + j), m(3560), E.out, E.inOut), ws = sh(t, m(240), m(640 + j), m(3280), m(3600), E.inOut, E.smooth)
        const wl = sh(t, m(60), m(210), m(3580), m(3780), E.smooth, E.smooth)
        signQ(r, c, w); fixHook(r, c, wh - w); fixStem(r, c, ws - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        r.y += -4 * U.hold(t, 0, m(250), m(300), m(650)); r.eye.y += 0.4 * U.hold(t, 0, m(150), m(400), m(600))
        dotSq(r, c, -0.24 * U.pulse(t, m(610 + j), m(780 + j)) + 0.12 * U.pulse(t, m(3300), m(3520)))
        r.eye.y += -0.35 * U.hold(t, m(900), m(1100), m(1600), m(1800)); r.eye.glow += 0.3 * U.hold(t, m(1700), m(2000), m(3100), m(3300))
        r.top.rot += 0.25 * am * s * ring(t, m(3580)); r.orbit.spin += 0.15 * ring(t, m(3560), 1.5) } }) }

  { const D = 4100, m = x => x / D


    P.clip("help-q-hookfirst", { tags: TQ, dur: D, cooldown: 0, principles: ["overlapping", "staging", "squash-stretch", "follow-through", "secondary-action", "slow-in-out"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const wh = sh(t, m(100), m(600), m(3500 + j), m(3920), E.inOut, E.inOut), wl = sh(t, m(0), m(140), m(3900), m(4060), E.smooth, E.smooth), ws = sh(t, m(450), m(850), m(3520), m(3820), E.inOut, E.smooth)
        const w = sh(t, m(520), m(940 + j), m(3420), m(3700), E.in, E.out)
        signQ(r, c, w); fixHook(r, c, wh - w); fixStem(r, c, ws - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        dotSq(r, c, -0.18 * U.pulse(t, m(930 + j), m(1080 + j)))
        const sway = Math.sin(TAU * (t - m(1100)) / m(1600)) * U.hold(t, m(1100), m(1400), m(3100), m(3400)); hookAbout(r, c, 0.05 * s * sway, 0); r.top.rot += 0.03 * s * sway; r.eye.x += 0.2 * s * sway
        r.eye.y += -0.3 * U.hold(t, m(150), m(300), m(550), m(750)); r.eye.glow += 0.3 * U.hold(t, m(1100), m(1400), m(3200), m(3450))
        r.top.rot += 0.2 * am * s * ring(t, m(3900)) } }) }

  { const D = 4400, m = x => x / D, W = [[100 / D, 0], [430 / D, 0.45, "inOut"], [800 / D, 0.45], [1180 / D, 1, "back"]]


    P.clip("help-q-ponder", { tags: TQ, dur: D, cooldown: 0, principles: ["timing", "pose-to-pose", "anticipation", "slow-in-out", "appeal", "staging"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = t < m(3720) ? U.keys(t - m(j), W) : 1 - E.sine(cl(t, m(3720), m(4200))), ws = t < m(3720) ? U.keys(t - m(100 + j), W) : 1 - E.sine(cl(t, m(3740), m(4240)))
        const wh = t < m(3700) ? U.keys(t - m(60 + j), W) : 1 - E.sine(cl(t, m(3700), m(4160))), wl = sh(t, m(20), m(170), m(4140), m(4380), E.smooth, E.smooth)
        signQ(r, c, w); fixStem(r, c, ws - w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const th = U.hold(t, m(450), m(600), m(800), m(1000)); r.eye.y += -0.45 * th; r.eye.x += 0.3 * s * th; r.eye.narrow += 0.2 * th
        const a = TAU * 0.75 * cl(t, m(1500), m(2700)), e = U.hold(t, m(1500), m(1700), m(2500), m(2700)); r.eye.x += 0.32 * s * Math.sin(a) * e; r.eye.y += -0.28 * Math.cos(a) * e
        hookAbout(r, c, 0.05 * s * U.hold(t, m(1600), m(1900), m(2400), m(2700)), 0); r.eye.glow += 0.3 * U.hold(t, m(2600), m(2900), m(3500), m(3800))
        r.top.rot += 0.18 * am * s * ring(t, m(4200), 1.5) } }) }

  { const D = 3900, m = x => x / D


    P.clip("help-q-periscope", { tags: TQ, dur: D, cooldown: 0, principles: ["staging", "timing", "slow-in-out", "secondary-action", "appeal", "overlapping"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, k = signK(c)
        const w = sh(t, m(100), m(520), m(3480), m(3800), E.inOut, E.smooth), wh = sh(t, m(180), m(620), m(3400 + j), m(3700), E.inOut, E.inOut), wl = sh(t, m(60), m(210), m(3700), m(3880), E.smooth, E.smooth)
        signQ(r, c, w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        r.lower.y += 14 * k * U.smooth(cl(t, m(120), m(400))) * (1 - E.back(cl(t, m(440), m(1000 + j)), 1.3)) + 8 * k * E.inOut(cl(t, m(3400 + j), m(3700))) * (1 - U.smooth(cl(t, m(3700), m(3880))))
        r.eye.y += -0.45 * U.hold(t, m(400), m(550), m(1200), m(1400))
        hookAbout(r, c, 0.05 * s * (U.hold(t, m(1700), m(1850), m(2050), m(2200)) - U.hold(t, m(2300), m(2450), m(2650), m(2800))), 0)
        r.eye.x += 0.25 * s * (U.hold(t, m(1700), m(1850), m(2050), m(2200)) - U.hold(t, m(2300), m(2450), m(2650), m(2800))); r.eye.glow += 0.3 * U.hold(t, m(1300), m(1600), m(3200), m(3450))
        r.top.rot += 0.25 * am * s * ring(t, m(3800)) } }) }

  { const D = 3700, m = x => x / D


    P.clip("help-q-hop", { tags: TQ, dur: D, cooldown: 0, weight: 0.5, principles: ["anticipation", "squash-stretch", "arcs", "timing", "follow-through", "exaggeration"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(220), m(600 + j), m(3200), m(3480), E.inOut, E.smooth), wh = sh(t, m(240), m(620 - j), m(3180 + j), m(3460), E.out, E.inOut), wl = sh(t, m(120), m(270), m(3460), m(3640), E.smooth, E.smooth)
        signQ(r, c, w); fixHook(r, c, wh - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const ant = am * U.pulse(t, 0, m(220)); r.sq += -0.1 * ant + 0.07 * U.pulse(t, m(230), m(480)) - 0.06 * U.pulse(t, m(600 + j), m(740 + j)); r.y += 2 * ant - 9 * U.arc(cl(t, m(200), m(620 + j)), 1) - 4 * U.arc(cl(t, m(3200), m(3520)), 1)
        dotSq(r, c, -0.2 * U.pulse(t, m(610 + j), m(760 + j)))
        hookAbout(r, c, -0.07 * U.pulse(t, m(2000), m(2250)), 0); r.eye.glow += 0.3 * U.hold(t, m(800), m(1100), m(3000), m(3250))
        r.top.rot += 0.3 * am * s * ring(t, m(3460)); r.sq += 0.05 * ring(t, m(3480), 1.5) } }) }

  { const D = 4300, m = x => x / D


    P.clip("help-q-breathe", { tags: TQ, dur: D, cooldown: 0, principles: ["slow-in-out", "overlapping", "timing", "appeal", "secondary-action"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(200), m(1100 + j), m(3660), m(4120), E.sine, E.sine), wh = sh(t, m(280), m(1180 + j), m(3620 + j), m(4060), E.sine, E.sine), ws = sh(t, m(360), m(1260 + j), m(3700), m(4160), E.sine, E.sine)
        const wl = sh(t, m(160), m(360), m(4080), m(4280), E.smooth, E.smooth)
        signQ(r, c, w); fixHook(r, c, wh - w); fixStem(r, c, ws - w); fixLine(r, c, wl - wh); awake(r, w); tuckFoot(r, w)
        const br = Math.sin(TAU * (t - m(1300)) / m(1400)) * U.hold(t, m(1300), m(1600), m(3300), m(3600)); r.scale += 0.03 * br; r.eye.glow += 0.25 * U.hold(t, m(1200), m(1500), m(3500), m(3800)) + 0.15 * br; r.eye.size += 0.04 * br
        r.scale += -0.035 * U.pulse(t, m(3660), m(4200)); r.top.rot += 0.15 * am * s * ring(t, m(4150), 1.5) } }) }


  { const D = 3500, m = x => x / D


    P.clip("help-bang-shoot", { tags: TB, dur: D, cooldown: 0, principles: ["timing", "squash-stretch", "overlapping", "exaggeration", "staging", "follow-through"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(100), m(420), m(3060), m(3330), E.in, E.out), ws = sh(t, m(380), m(620 + j), m(2950 + j), m(3190), E.back, E.inOut, 2.2)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        dotSqB(r, c, -0.2 * U.pulse(t, m(410), m(560))); r.top.len += 0.3 * U.pulse(t, m(400 + j), m(640 + j)); dotXYB(r, c, 0, 1.5 * U.pulse(t, m(420 + j), m(600 + j)))
        r.eye.y += 0.3 * U.pulse(t, m(100), m(420)); r.eye.x += 0.4 * toText(c) * U.hold(t, m(1300), m(1450), m(1750), m(1900)); r.eye.glow += 0.35 * U.hold(t, m(700), m(1000), m(2800), m(3050))
        r.top.rot += 0.3 * am * s * ring(t, m(3300)); r.orbit.spin += 0.12 * ring(t, m(3300), 1.5) } }) }

  { const D = 4200, m = x => x / D


    P.clip("help-bang-grow", { tags: TB, dur: D, cooldown: 0, principles: ["slow-in-out", "timing", "overlapping", "secondary-action", "arcs", "appeal"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(600), m(3780), m(4080), E.inOut, E.smooth), ws = sh(t, m(250), m(700), m(3720), m(4020), E.inOut, E.smooth), wn = sh(t, m(300), m(1350 + j), m(3650 + j), m(3980), E.sine, E.sine)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w); fixLen(r, c, wn - ws)
        const sprout = U.smooth(cl(t, m(150), m(400))) * (1 - wn) * (1 - U.smooth(cl(t, m(3900), m(4150)))); r.top.len += -0.5 * sprout
        const lean = U.smooth(cl(t, m(250), m(500))) * (1 - E.out(cl(t, m(600), m(1400 + j)))); r.top.bend += 0.45 * s * lean; r.top.rot += 0.14 * s * lean
        r.top.tip += 0.35 * U.pulse(t, m(1250 + j), m(1800 + j))
        const sw = Math.sin(TAU * (t - m(1500)) / m(1500)) * U.hold(t, m(1500), m(1800), m(3300), m(3600)); r.top.rot += 0.05 * s * sw; r.top.bend += 0.05 * s * Math.sin(TAU * (t - m(1700)) / m(1500)) * U.hold(t, m(1700), m(2000), m(3300), m(3600))
        r.eye.y += -0.3 * U.hold(t, m(700), m(900), m(1300), m(1500)); r.eye.glow += 0.3 * U.hold(t, m(1300), m(1600), m(3400), m(3700))
        r.top.rot += 0.2 * am * s * ring(t, m(4050), 1.5) } }) }

  { const D = 3700, m = x => x / D


    P.clip("help-bang-dropoff", { tags: TB, dur: D, cooldown: 0, principles: ["overlapping", "timing", "squash-stretch", "staging", "arcs", "follow-through"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const ws = sh(t, m(100), m(450), m(3420), m(3640), E.out, E.inOut), w = sh(t, m(450), m(760 + j), m(3300), m(3540), E.in, E.out)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        dotSqB(r, c, -0.22 * U.pulse(t, m(750 + j), m(900 + j)) + 0.1 * U.pulse(t, m(3300), m(3500))); dotXYB(r, c, 0, -3.5 * U.arc(cl(t, m(830 + j), m(1010 + j)), 1))
        r.eye.y += -0.3 * U.hold(t, m(100), m(250), m(400), m(600)) - 0.45 * U.hold(t, m(1000), m(1150), m(1550), m(1750)); r.eye.glow += 0.3 * U.hold(t, m(1500), m(1800), m(3100), m(3300))
        r.top.rot += 0.25 * am * s * ring(t, m(3620)); r.orbit.spin += 0.15 * ring(t, m(3500), 1.5) } }) }

  { const D = 3800, m = x => x / D, K = [[350 / D, 0], [620 / D, 1, "out"], [880 / D, -0.38, "inOut"], [1080 / D, 0.14, "inOut"], [1250 / D, 0, "inOut"]]


    P.clip("help-bang-tip", { tags: TB, dur: D, cooldown: 0, principles: ["follow-through", "arcs", "timing", "secondary-action", "appeal", "exaggeration"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(520 + j), m(3420), m(3700), E.inOut, E.smooth), ws = sh(t, m(180), m(560 - j), m(3380 + j), m(3660), E.out, E.inOut)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const tp = U.keys(t - m(j), K); r.top.rot += 0.55 * s * tp - 0.3 * s * U.pulse(t, m(3380 + j), m(3700)); dotXYB(r, c, -1.5 * s * tp, 0)
        r.eye.y += -0.4 * U.hold(t, m(500), m(620), m(950), m(1150)); r.eye.narrow += 0.3 * U.hold(t, m(500), m(620), m(850), m(1000)) - 0.2 * U.hold(t, m(1150), m(1350), m(1900), m(2200))
        r.eye.glow += 0.4 * U.hold(t, m(1150), m(1400), m(3100), m(3350)); r.orbit.spin += 0.12 * ring(t, m(3600), 1.5) } }) }

  { const D = 3700, m = x => x / D


    P.clip("help-bang-double", { tags: TB, dur: D, cooldown: 0, weight: 0.5, principles: ["squash-stretch", "timing", "arcs", "follow-through", "exaggeration", "secondary-action"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(100), m(450 + j), m(3330), m(3600), E.inOut, E.smooth), ws = sh(t, m(150), m(480 - j), m(3300 + j), m(3580), E.back, E.inOut, 0.8)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const a1 = cl(t, m(450 + j), m(720 + j)), a2 = cl(t, m(720 + j), m(900 + j)); dotXYB(r, c, 0, -5.5 * U.arc(a1, 1) - 2.5 * U.arc(a2, 1) - 1.2 * U.arc(cl(t, m(2100), m(2250)), 1) - 0.8 * U.arc(cl(t, m(2250), m(2380)), 1))
        dotSqB(r, c, -0.2 * U.pulse(t, m(430 + j), m(540 + j)) - 0.12 * U.pulse(t, m(700 + j), m(790 + j)) - 0.06 * U.pulse(t, m(890 + j), m(960 + j)) + 0.08 * U.pulse(t, m(500 + j), m(680 + j)))
        r.top.len += 0.08 * (U.pulse(t, m(440 + j), m(560 + j)) + U.pulse(t, m(710 + j), m(800 + j)) * 0.6)
        r.eye.glow += 0.35 * U.hold(t, m(800), m(1100), m(3100), m(3350)); r.eye.narrow += -0.2 * U.hold(t, m(2000), m(2100), m(2450), m(2600))
        r.top.rot += 0.3 * am * s * ring(t, m(3560)) } }) }

  { const D = 3900, m = x => x / D


    P.clip("help-bang-proud", { tags: TB, dur: D, cooldown: 0, weight: 0.5, principles: ["anticipation", "squash-stretch", "exaggeration", "appeal", "staging", "slow-in-out"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, tx = toText(c)
        const w = sh(t, m(250), m(650 + j), m(3360), m(3660), E.back, E.smooth, 0.8), ws = sh(t, m(280), m(700 - j), m(3330 + j), m(3640), E.back, E.inOut, 0.8)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const ant = am * U.pulse(t, 0, m(320)); r.sq += 0.06 * ant - 0.04 * U.pulse(t, m(3360), m(3700)); r.y += -1.5 * ant
        r.top.len += 0.35 * U.pulse(t, m(550), m(1000)) + 0.08 * U.hold(t, m(1100), m(1400), m(3000), m(3300)); r.eye.glow += 0.7 * U.pulse(t, m(500), m(1100)) + 0.45 * U.hold(t, m(900), m(1200), m(3150), m(3400))
        const back = U.hold(t, m(1400), m(1700), m(2700), m(3000)); r.tilt += -0.05 * tx * back; r.eye.narrow += -0.25 * back
        r.top.rot += 0.25 * am * s * ring(t, m(3620)) } }) }

  { const D = 3200, m = x => x / D

    P.clip("help-bang-small", { tags: TB, dur: D, cooldown: 0, principles: ["timing", "slow-in-out", "staging", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(100), m(400 + j), m(2740), m(2990), E.inOut, E.smooth), ws = sh(t, m(120), m(420 - j), m(2720 + j), m(2970), E.inOut, E.inOut)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w); r.scale += -0.07 * w
        bBlink(r, 0.9 * U.pulse(t, m(1500 + 4 * j), m(1650 + 4 * j))); r.eye.glow += 0.2 * U.hold(t, m(500), m(800), m(2500), m(2750))
        r.top.rot += 0.12 * am * s * ring(t, m(2990), 1.5) } }) }

  { const D = 3600, m = x => x / D


    P.clip("help-bang-spring", { tags: TB, dur: D, cooldown: 0, weight: 0.5, principles: ["anticipation", "follow-through", "exaggeration", "timing", "squash-stretch"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(450), m(3150), m(3420), E.out, E.smooth), ws = sh(t, m(180), m(780 + j), m(3050 + j), m(3320), E.elastic, E.backIn, 0, 1.2)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const ant = am * U.pulse(t, 0, m(220)); r.sq += -0.09 * ant; r.y += 1.5 * ant; r.eye.narrow += 0.3 * ant
        r.eye.narrow += -0.25 * U.hold(t, m(700), m(900), m(2800), m(3050)); r.eye.glow += 0.3 * U.hold(t, m(700), m(1000), m(2900), m(3150))
        r.top.rot += 0.3 * am * s * ring(t, m(3330)) } }) }

  { const D = 3500, m = x => x / D


    P.clip("help-bang-startle", { tags: TB, dur: D, cooldown: 0, weight: 0.5, principles: ["timing", "exaggeration", "squash-stretch", "anticipation", "arcs", "follow-through"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(120), m(420 + j), m(2950), m(3250), E.out, E.smooth), ws = sh(t, m(140), m(440 - j), m(2920 + j), m(3220), E.out, E.inOut)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const st = U.pulse(t, 0, m(300)); r.eye.narrow += -0.6 * st; r.eye.size += 0.2 * st
        r.y += -6 * U.arc(cl(t, m(80), m(440 + j)), 1); r.sq += 0.08 * U.pulse(t, m(80), m(300)) - 0.06 * U.pulse(t, m(430 + j), m(560 + j)) - 0.05 * U.pulse(t, m(3200), m(3450)); dotSqB(r, c, -0.2 * U.pulse(t, m(430 + j), m(580 + j)))
        r.eye.narrow += -0.3 * U.hold(t, m(500), m(700), m(1800), m(2100)); bBlink(r, U.pulse(t, m(1900), m(2050))); r.eye.glow += 0.3 * U.hold(t, m(2050), m(2300), m(2800), m(3050))
        r.top.rot += 0.3 * am * s * ring(t, m(3250)) } }) }

  { const D = 3700, m = x => x / D


    P.clip("help-bang-slam", { tags: TB, dur: D, cooldown: 0, weight: 0.5, principles: ["squash-stretch", "timing", "arcs", "exaggeration", "overlapping", "follow-through"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(100), m(330 + j), m(3300), m(3560), E.in, E.out), ws = sh(t, m(350), m(820 + j), m(3200 + j), m(3460), E.back, E.inOut, 0.9)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        dotSqB(r, c, -0.32 * U.pulse(t, m(320 + j), m(520 + j)))
        r.top.rot += 1.3 * s * U.smooth(cl(t, m(100), m(330))) * (1 - E.back(cl(t, m(350 + j), m(820 + j)), 0.9)) + 1.0 * s * E.inOut(cl(t, m(3200 + j), m(3460))) * (1 - U.smooth(cl(t, m(3460), m(3680))))
        r.eye.narrow += 0.35 * U.pulse(t, m(250), m(550)); r.eye.y += -0.35 * U.hold(t, m(500), m(650), m(900), m(1100)); r.eye.glow += 0.3 * U.hold(t, m(900), m(1200), m(3000), m(3250))
        r.top.rot += 0.08 * s * Math.sin(TAU * (t - m(1500)) / m(1400)) * U.hold(t, m(1500), m(1800), m(2600), m(2900)) } }) }

  { const D = 3800, m = x => x / D


    P.clip("help-bang-rise", { tags: TB, dur: D, cooldown: 0, principles: ["staging", "timing", "slow-in-out", "overlapping", "follow-through", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, k = signK(c)
        const w = sh(t, m(150), m(550 + j), m(3470), m(3740), E.inOut, E.smooth), ws = sh(t, m(200), m(500), m(3420), m(3660), E.inOut, E.smooth)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const low = U.smooth(cl(t, m(150), m(450))) * (1 - E.out(cl(t, m(560), m(1000 + j)))) + E.inOut(cl(t, m(3300), m(3520))) * (1 - U.smooth(cl(t, m(3520), m(3760))))
        r.top.y += 30 * k * low; r.top.len += -0.4 * low
        r.eye.y += -0.45 * U.hold(t, m(600), m(750), m(1150), m(1350)); r.eye.glow += 0.3 * U.hold(t, m(1000), m(1300), m(3100), m(3350))
        r.top.rot += 0.25 * am * s * ring(t, m(3700)) } }) }

  { const D = 4000, m = x => x / D


    P.clip("help-bang-sway", { tags: TB, dur: D, cooldown: 0, principles: ["secondary-action", "overlapping", "slow-in-out", "arcs", "follow-through", "appeal"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(600 + j), m(3380), m(3680), E.inOut, E.smooth), ws = sh(t, m(250), m(700 - j), m(3320 + j), m(3620), E.back, E.inOut, 0.5)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const e = U.hold(t, m(900), m(1300), m(2900), m(3250)), ph = TAU * (t - m(1000)) / m(1300); r.top.rot += 0.08 * s * Math.sin(ph) * e; r.orbit.rot += -0.05 * s * Math.sin(ph - 0.6) * e; r.eye.x += 0.15 * s * Math.sin(ph - 0.3) * e
        r.eye.glow += 0.3 * U.hold(t, m(800), m(1100), m(3150), m(3400)); r.top.rot += 0.35 * am * s * ring(t, m(3600)) } }) }

  { const D = 3500, m = x => x / D


    P.clip("help-bang-blink", { tags: TB, dur: D, cooldown: 0, principles: ["anticipation", "squash-stretch", "timing", "appeal", "follow-through"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(220), m(520 + j), m(2960), m(3240), E.back, E.smooth, 1.2), ws = sh(t, m(230), m(540 - j), m(2940 + j), m(3220), E.back, E.inOut, 1.2)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const ant = am * U.pulse(t, 0, m(250)); r.sq += -0.09 * ant + 0.06 * U.pulse(t, m(240), m(450)); r.eye.narrow += 0.4 * ant
        bBlink(r, U.pulse(t, m(1150 + j), m(1290 + j)) + U.pulse(t, m(1400 + j), m(1540 + j))); r.eye.glow += 0.35 * U.hold(t, m(700), m(1000), m(2750), m(3000))
        r.top.rot += 0.3 * am * s * ring(t, m(3220)); r.sq += 0.05 * ring(t, m(3240), 1.5) } }) }

  { const D = 3900, m = x => x / D, L = [[0, 0], [300 / D, 1, "out"], [450 / D, 1], [600 / D, 0, "inOut"]]


    P.clip("help-bang-look", { tags: TB, dur: D, cooldown: 0, principles: ["staging", "anticipation", "pose-to-pose", "overlapping", "timing", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, tx = toText(c)
        const w = sh(t, m(300), m(720 + j), m(3380), m(3660), E.inOut, E.smooth), ws = sh(t, m(330), m(760 - j), m(3340 + j), m(3640), E.back, E.inOut, 0.6)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const lk = U.keys(t, L); r.eye.gaze += -lk; r.eye.x += 0.7 * tx * lk; r.tilt += 0.05 * tx * U.pulse(t, m(250), m(900))
        r.eye.x += 0.45 * tx * (U.hold(t, m(1100 + j), m(1200 + j), m(1500 + j), m(1600 + j)) + U.hold(t, m(2200), m(2300), m(2600), m(2700))); r.eye.glow += 0.3 * U.hold(t, m(900), m(1200), m(3150), m(3400))
        r.top.rot += 0.25 * am * s * ring(t, m(3640)) } }) }

  { const D = 3700, m = x => x / D


    P.clip("help-bang-spark", { tags: TB, dur: D, cooldown: 0, principles: ["staging", "timing", "secondary-action", "appeal", "slow-in-out"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(600 + j), m(3250), m(3520), E.out, E.smooth), ws = sh(t, m(200), m(620 - j), m(3200 + j), m(3480), E.out, E.inOut)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        r.top.tip += 0.7 * U.pulse(t, m(550 + j), m(1000 + j)) + 0.35 * U.pulse(t, m(2100), m(2450)); r.eye.glow += 0.8 * U.pulse(t, m(560 + j), m(1000 + j)) + 0.3 * U.hold(t, m(900), m(1200), m(3000), m(3250)) + 0.25 * U.pulse(t, m(2100), m(2450))
        r.eye.y += -0.35 * U.hold(t, m(500), m(650), m(1000), m(1200)); r.top.rot += 0.2 * am * s * ring(t, m(3480)) } }) }

  { const D = 3800, m = x => x / D


    P.clip("help-bang-unfold", { tags: TB, dur: D, cooldown: 0, principles: ["arcs", "timing", "follow-through", "exaggeration", "overlapping"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(550 + j), m(3400), m(3680), E.inOut, E.smooth), ws = sh(t, m(200), m(650 - j), m(3300 + j), m(3600), E.inOut, E.inOut)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        r.top.bend += 0.95 * s * U.smooth(cl(t, m(150), m(350))) * (1 - E.back(cl(t, m(500 + j), m(900 + j)), 1.4)) + 0.8 * s * E.inOut(cl(t, m(3300 + j), m(3560))) * (1 - U.smooth(cl(t, m(3560), m(3760))))
        r.eye.y += -0.3 * U.hold(t, m(450), m(600), m(900), m(1100)); r.eye.glow += 0.3 * U.hold(t, m(900), m(1200), m(3100), m(3350)) } }) }

  { const D = 3600, m = x => x / D


    P.clip("help-bang-hop", { tags: TB, dur: D, cooldown: 0, weight: 0.5, principles: ["anticipation", "squash-stretch", "arcs", "timing", "follow-through"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(200), m(540 + j), m(3070), m(3340), E.inOut, E.smooth), ws = sh(t, m(220), m(560 - j), m(3050 + j), m(3320), E.back, E.inOut, 0.6)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const ant = am * U.pulse(t, 0, m(220)); r.sq += -0.1 * ant + 0.07 * U.pulse(t, m(200), m(400)) - 0.06 * U.pulse(t, m(550 + j), m(700 + j)); r.y += 2 * ant - 8 * U.arc(cl(t, m(180), m(560 + j)), 1) - 4 * U.arc(cl(t, m(3070), m(3380)), 1)
        dotSqB(r, c, -0.22 * U.pulse(t, m(550 + j), m(720 + j)))
        r.eye.x += 0.4 * toText(c) * U.hold(t, m(1600), m(1750), m(2050), m(2200)); r.eye.glow += 0.3 * U.hold(t, m(800), m(1100), m(2850), m(3100))
        r.top.rot += 0.3 * am * s * ring(t, m(3340)) } }) }

  { const D = 3900, m = x => x / D

    P.clip("help-bang-wave", { tags: TB, dur: D, cooldown: 0, principles: ["secondary-action", "timing", "appeal", "overlapping", "follow-through"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(600 + j), m(3340), m(3640), E.inOut, E.smooth), ws = sh(t, m(200), m(650 - j), m(3300 + j), m(3600), E.back, E.inOut, 0.6)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const e = U.hold(t, m(1200 + j), m(1300 + j), m(1900 + j), m(2050 + j)); r.top.bend += 0.1 * s * Math.sin(TAU * 2.5 * cl(t, m(1200 + j), m(2050 + j))) * e; r.top.rot += 0.04 * s * Math.sin(TAU * 2.5 * cl(t, m(1250 + j), m(2100 + j))) * e
        r.eye.glow += 0.35 * U.hold(t, m(800), m(1100), m(3100), m(3350)); r.eye.narrow += -0.2 * e; r.top.rot += 0.25 * am * s * ring(t, m(3600)) } }) }

  { const D = 4000, m = x => x / D


    P.clip("help-bang-lean", { tags: TB, dur: D, cooldown: 0, principles: ["staging", "slow-in-out", "pose-to-pose", "overlapping", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, tx = toText(c)
        const w = sh(t, m(200), m(680 + j), m(3420), m(3720), E.inOut, E.smooth), ws = sh(t, m(230), m(720 + j), m(3380 + j), m(3700), E.back, E.inOut, 0.5)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const ln = U.hold(t, m(1200 + j), m(1600 + j), m(2300 + j), m(2700 + j)); r.tilt += 0.09 * tx * ln; r.eye.x += 0.4 * tx * U.hold(t, m(1150 + j), m(1350 + j), m(2350 + j), m(2550 + j)); r.top.rot += -0.04 * tx * U.hold(t, m(1300 + j), m(1700 + j), m(2400 + j), m(2800 + j))
        r.eye.glow += 0.3 * U.hold(t, m(900), m(1200), m(3200), m(3450)); r.top.rot += 0.25 * am * s * ring(t, m(3700)) } }) }

  { const D = 3600, m = x => x / D


    P.clip("help-bang-pulse", { tags: TB, dur: D, cooldown: 0, principles: ["timing", "exaggeration", "secondary-action", "appeal", "slow-in-out"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(450 + j), m(2950), m(3250), E.back, E.smooth, 0.8), ws = sh(t, m(170), m(480 + j), m(2920 + j), m(3230), E.back, E.inOut, 0.8)
        signBang(r, c, w); awake(r, w); tuckFoot(r, w); fixStroke(r, c, ws - w)
        const b = U.pulse(t, m(1300 + j), m(1420 + j)) + 0.8 * U.pulse(t, m(1470 + j), m(1590 + j)) + 0.5 * U.pulse(t, m(2300), m(2420)); r.scale += 0.055 * b; r.eye.glow += 0.4 * b + 0.25 * U.hold(t, m(700), m(1000), m(2750), m(3000))
        r.top.rot += 0.25 * am * s * ring(t, m(3230)) } }) }



  { const D = 3900, m = x => x / D


    P.clip("help-dots-step", { tags: TD, dur: D, cooldown: 0, principles: ["overlapping", "arcs", "timing", "staging", "slow-in-out", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, k = signK(c), a = s > 0 ? 0 : 100, b = s > 0 ? 100 : 0
        const w = sh(t, m(100), m(420), m(3500), m(3820), E.inOut, E.inOut), w1 = sh(t, m(220), m(520), m(3440), m(3720), E.back, E.inOut)
        const w0 = sh(t, m(320 + a), m(660 + a + j), m(3280 + b + j), m(3540 + b), E.back, E.inOut), w2 = sh(t, m(320 + b), m(660 + b + j), m(3280 + a + j), m(3540 + a), E.back, E.inOut)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, w0 - w); fixC1(r, c, w1 - w); fixC2(r, c, w2 - w)
        r.core0.y += -2.5 * k * U.arc(cl(t, m(320 + a), m(660 + a + j)), 1); r.core2.y += -2.5 * k * U.arc(cl(t, m(320 + b), m(660 + b + j)), 1)
        r.eye.glow += (0.25 + 0.1 * Math.sin(TAU * (t - m(1000)) / m(1600))) * U.hold(t, m(800), m(1100), m(3100), m(3350)); r.sq += -0.04 * U.pulse(t, m(80), m(380)) } }) }

  { const D = 4000, m = x => x / D, R = [[0, 0], [0.55, -1, "out"], [0.8, 0.25, "inOut"], [1, 0, "inOut"]]


    P.clip("help-dots-roll", { tags: TD, dur: D, cooldown: 0, principles: ["solid-drawing", "arcs", "follow-through", "slow-in-out", "overlapping"],
      update(t, r, c, i) { const j = 40 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, k = signK(c)
        const w = sh(t, m(100), m(450), m(3560), m(3880), E.inOut, E.inOut), w1 = sh(t, m(180), m(500), m(3500), m(3800), E.inOut, E.inOut)
        const w0 = sh(t, m(200), m(800 + j), m(3380), m(3780), E.out, E.inOut), w2 = sh(t, m(220), m(820 + j), m(3360 + j), m(3760), E.out, E.inOut)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, w0 - w); fixC1(r, c, w1 - w); fixC2(r, c, w2 - w)
        r.core0.rot += 1.1 * U.keys(cl(t, m(200), m(800 + j)), R) - 1.1 * U.keys(cl(t, m(3380), m(3780)), R); r.core2.rot += -1.1 * U.keys(cl(t, m(220), m(820 + j)), R) + 1.1 * U.keys(cl(t, m(3360 + j), m(3760)), R)
        r.disc.sq += -0.08 * (bell(w0) + bell(w2)) * 0.5
        const rr = Math.sin(TAU * (t - m(1100)) / m(1700)) * U.hold(t, m(1100), m(1400), m(3000), m(3300)); r.cores.x += 1.2 * s * k * rr; r.cores.rot += 0.1 * s * rr
        r.eye.glow += 0.25 * U.hold(t, m(900), m(1200), m(3200), m(3450)) } }) }

  { const D = 3700, m = x => x / D


    P.clip("help-dots-pop", { tags: TD, dur: D, cooldown: 0, principles: ["timing", "exaggeration", "squash-stretch", "overlapping", "anticipation"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, a = s > 0 ? 0 : 160, b = s > 0 ? 160 : 0
        const w = sh(t, m(100), m(380), m(3380), m(3660), E.inOut, E.inOut), w1 = sh(t, m(250), m(480), m(3200), m(3460), E.back, E.backIn, 2, 1.5)
        const w0 = sh(t, m(330 + a), m(560 + a + j), m(3150 + j), m(3420), E.back, E.backIn, 2, 1.5), w2 = sh(t, m(330 + b), m(560 + b + j), m(3150 + j), m(3420), E.back, E.backIn, 2, 1.5)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, w0 - w); fixC1(r, c, w1 - w); fixC2(r, c, w2 - w)
        r.core1.scale += 0.35 * U.pulse(t, m(250), m(480)); r.core0.scale += 0.35 * U.pulse(t, m(330 + a), m(560 + a + j)); r.core2.scale += 0.35 * U.pulse(t, m(330 + b), m(560 + b + j))
        r.core0.scale += 0.06 * U.pulse(t, m(1900 + a), m(2100 + a)); r.core1.scale += 0.06 * U.pulse(t, m(1980), m(2180)); r.core2.scale += 0.06 * U.pulse(t, m(1900 + b), m(2100 + b))
        r.eye.glow += 0.3 * U.hold(t, m(700), m(1000), m(2950), m(3200)) } }) }

  { const D = 4000, m = x => x / D


    P.clip("help-dots-wave", { tags: TD, dur: D, cooldown: 0, principles: ["overlapping", "secondary-action", "slow-in-out", "timing", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, k = signK(c)
        const w = sh(t, m(120), m(520), m(3500), m(3820), E.inOut, E.inOut), w0 = sh(t, m(150), m(600 + j), m(3400 + j), m(3700), E.back, E.inOut, 0.6), w1 = sh(t, m(180), m(640 + j), m(3420 + j), m(3720), E.back, E.inOut, 0.6), w2 = sh(t, m(210), m(680 + j), m(3440 + j), m(3740), E.back, E.inOut, 0.6)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, w0 - w); fixC1(r, c, w1 - w); fixC2(r, c, w2 - w)
        const e = U.hold(t, m(900), m(1100), m(3000), m(3250)), ph = 1.5 * cl(t, m(1000), m(3000))
        for (let n = 0; n < 3; n++) { const q = s > 0 ? n : 2 - n, v = Math.sin(Math.PI * U.clamp(ph * 3 - q * 0.55, 0, 3)), sw = e * v * v, o = r[CK[n]]; o.scale += 0.07 * sw; o.y += -1.2 * k * sw }
        r.eye.glow += 0.3 * U.hold(t, m(800), m(1100), m(3200), m(3450)) } }) }

  { const D = 4200, m = x => x / D

    P.clip("help-dots-breathe", { tags: TD, dur: D, cooldown: 0, principles: ["slow-in-out", "timing", "secondary-action", "appeal", "overlapping"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5)
        const w = sh(t, m(200), m(1000 + j), m(3520), m(4050), E.sine, E.sine), w0 = sh(t, m(250), m(1050 + j), m(3480), m(4000), E.sine, E.sine), w1 = sh(t, m(300), m(1100 + j), m(3460), m(3980), E.sine, E.sine), w2 = sh(t, m(350), m(1150 + j), m(3440), m(3960), E.sine, E.sine)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, w0 - w); fixC1(r, c, w1 - w); fixC2(r, c, w2 - w)
        const br = Math.sin(TAU * (t - m(1300)) / m(1100)) * U.hold(t, m(1300), m(1500), m(3200), m(3440)); r.cores.scale += 0.06 * br; r.disc.scale += 0.025 * br; r.eye.glow += 0.3 * U.hold(t, m(1100), m(1400), m(3300), m(3600)) + 0.15 * br } }) }

  { const D = 4000, m = x => x / D


    P.clip("help-dots-lag", { tags: TD, dur: D, cooldown: 0, principles: ["timing", "overlapping", "follow-through", "exaggeration", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, k = signK(c)
        const w = sh(t, m(120), m(480), m(3560), m(3860), E.inOut, E.inOut), w1 = sh(t, m(150), m(480), m(3440), m(3700), E.back, E.inOut, 0.6), we = sh(t, m(180), m(520), m(3400), m(3680), E.back, E.inOut, 0.6), wl = sh(t, m(620 + j), m(980 + j), m(3540), m(3880), E.back, E.inOut, 1.5)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC1(r, c, w1 - w); if (s > 0) { fixC0(r, c, we - w); fixC2(r, c, wl - w) } else { fixC2(r, c, we - w); fixC0(r, c, wl - w) }
        const bump = U.pulse(t, m(940 + j), m(1140 + j)); r.core1.x += -1.5 * s * k * bump
        const p1 = U.pulse(t, m(1700), m(1900)) + U.pulse(t, m(2500), m(2700)), p2 = U.pulse(t, m(1820), m(2020)) + U.pulse(t, m(2620), m(2820))
        r.core1.scale += 0.06 * p1; r[CK[s > 0 ? 0 : 2]].scale += 0.06 * p1; r[CK[s > 0 ? 2 : 0]].scale += 0.06 * p2; r.eye.glow += 0.3 * U.hold(t, m(1000), m(1300), m(3200), m(3450)) } }) }

  { const D = 4100, m = x => x / D

    P.clip("help-dots-rock", { tags: TD, dur: D, cooldown: 0, principles: ["secondary-action", "overlapping", "slow-in-out", "arcs", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, k = signK(c)
        const w = sh(t, m(150), m(600 + j), m(3460), m(3840), E.inOut, E.inOut), wc = sh(t, m(180), m(650 + j), m(3400 + j), m(3800), E.back, E.inOut, 0.6)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, wc - w); fixC1(r, c, wc - w); fixC2(r, c, wc - w)
        const e = U.hold(t, m(900), m(1300), m(2900), m(3300)), ph = TAU * (t - m(900)) / m(1250); r.rot += 0.09 * s * Math.sin(ph) * e; r.cores.x += 1.2 * s * k * Math.sin(ph - 0.7) * e
        r.eye.glow += 0.3 * U.hold(t, m(900), m(1200), m(3200), m(3450)) } }) }

  { const D = 4000, m = x => x / D


    P.clip("help-dots-count", { tags: TD, dur: D, cooldown: 0, principles: ["timing", "staging", "overlapping", "exaggeration", "pose-to-pose"],
      update(t, r, c, i) { const j = 20 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(100), m(420), m(3560), m(3880), E.inOut, E.inOut), wc = sh(t, m(250), m(500), m(3700), m(3900), E.inOut, E.inOut)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, wc - w); fixC1(r, c, wc - w); fixC2(r, c, wc - w)
        const tiny = U.smooth(cl(t, m(80), m(300))) * (1 - U.smooth(cl(t, m(3720), m(3960))))
        for (let n = 0; n < 3; n++) { const q = s > 0 ? n : 2 - n, on = m(560 + 160 * q + j), off = m(3480 + 80 * (2 - q)), g = tiny * (1 - E.back(cl(t, on, on + m(260)), 1.6)) + E.inOut(cl(t, off, off + m(200))) * tiny; r[CK[n]].scale += -1.2 * U.clamp(g, -0.3, 1) }
        r.eye.glow += 0.25 * U.hold(t, m(1000), m(1300), m(3300), m(3500)) } }) }

  { const D = 3800, m = x => x / D

    P.clip("help-dots-blink", { tags: TD, dur: D, cooldown: 0, principles: ["timing", "appeal", "staging", "overlapping"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5)
        const w = sh(t, m(150), m(550 + j), m(3320), m(3640), E.inOut, E.inOut), w1 = sh(t, m(180), m(560 + j), m(3280 + j), m(3600), E.back, E.inOut, 0.7), wo = sh(t, m(200), m(600 + j), m(3260 + j), m(3580), E.back, E.inOut, 0.7)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, wo - w); fixC1(r, c, w1 - w); fixC2(r, c, wo - w)
        dBlink(r, U.pulse(t, m(1400 + 3 * j), m(1550 + 3 * j)) + U.pulse(t, m(2600), m(2750)), w); r.eye.glow += 0.3 * U.hold(t, m(800), m(1100), m(3050), m(3300)) } }) }

  { const D = 3900, m = x => x / D


    P.clip("help-dots-look", { tags: TD, dur: D, cooldown: 0, principles: ["staging", "pose-to-pose", "overlapping", "slow-in-out", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), tx = toText(c), k = signK(c)
        const w = sh(t, m(150), m(600 + j), m(3380), m(3700), E.inOut, E.inOut), wc = sh(t, m(180), m(650 + j), m(3300 + j), m(3660), E.back, E.inOut, 0.6)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, wc - w); fixC1(r, c, wc - w); fixC2(r, c, wc - w)
        const a = U.hold(t, m(1100 + j), m(1350 + j), m(1800 + j), m(2050 + j)), b = U.hold(t, m(2300), m(2500), m(2700), m(2900)), a2 = U.hold(t, m(1180 + j), m(1430 + j), m(1880 + j), m(2130 + j))
        r.cores.x += 2.2 * tx * k * a; r.cores.y += 0.8 * k * a - 0.8 * k * b; r.rot += 0.04 * tx * a2; r.eye.glow += 0.3 * U.hold(t, m(800), m(1100), m(3100), m(3350)) } }) }

  { const D = 3700, m = x => x / D


    P.clip("help-dots-hop", { tags: TD, dur: D, cooldown: 0, weight: 0.5, principles: ["anticipation", "squash-stretch", "arcs", "follow-through", "timing"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, k = signK(c)
        const w = sh(t, m(180), m(520 + j), m(3180), m(3480), E.inOut, E.inOut), wc = sh(t, m(200), m(540 + j), m(3150 + j), m(3450), E.back, E.inOut, 0.8)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, wc - w); fixC1(r, c, wc - w); fixC2(r, c, wc - w)
        const ant = am * U.pulse(t, 0, m(220)); r.sq += -0.09 * ant + 0.06 * U.pulse(t, m(200), m(400)) - 0.05 * U.pulse(t, m(530 + j), m(680 + j)); r.y += 1.5 * ant - 7 * U.arc(cl(t, m(180), m(540 + j)), 1) - 3 * U.arc(cl(t, m(3180), m(3480)), 1)
        r.disc.sq += -0.1 * U.pulse(t, m(530 + j), m(700 + j)); r.cores.y += 1.2 * k * U.decay(cl(t, m(530 + j), m(900 + j)), 2, 4)
        r.eye.glow += (0.1 + 0.3 * cl(t, m(1000), m(2800))) * U.hold(t, m(800), m(1000), m(2950), m(3200)) } }) }

  { const D = 4400, m = x => x / D


    P.clip("help-dots-slow", { tags: TD, dur: D, cooldown: 0, principles: ["slow-in-out", "timing", "anticipation", "overlapping", "straight-ahead"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, k = signK(c), sd = 7 + Math.floor(i.seed * 40)
        const w = sh(t, m(300), m(1350 + j), m(3840), m(4300), E.sine, E.sine), w0 = sh(t, m(350), m(1400 + j), m(3820), m(4260), E.sine, E.sine), w1 = sh(t, m(400), m(1450 + j), m(3800), m(4240), E.sine, E.sine), w2 = sh(t, m(450), m(1500 + j), m(3780), m(4220), E.sine, E.sine)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, w0 - w); fixC1(r, c, w1 - w); fixC2(r, c, w2 - w)
        const up = U.hold(t, 0, m(250), m(500), m(800)); r.eye.gaze += -up; r.eye.y += -0.5 * up; r.eye.x += 0.2 * s * up
        const e = U.hold(t, m(1600), m(1900), m(3300), m(3600)); r.cores.x += 0.8 * k * U.noise(t * 6, sd) * e; r.cores.y += 0.5 * k * U.noise(t * 5, sd + 3) * e
        r.eye.glow += (0.25 + 0.12 * Math.sin(TAU * (t - m(1600)) / m(2200))) * U.hold(t, m(1500), m(1800), m(3500), m(3800)) } }) }

  { const D = 4000, m = x => x / D

    P.clip("help-dots-light", { tags: TD, dur: D, cooldown: 0, principles: ["timing", "secondary-action", "overlapping", "staging", "appeal"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side
        const w = sh(t, m(150), m(600 + j), m(3400), m(3720), E.inOut, E.inOut), wc = sh(t, m(180), m(640 + j), m(3300 + j), m(3660), E.back, E.inOut, 0.6)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, wc - w); fixC1(r, c, wc - w); fixC2(r, c, wc - w)
        const e = U.hold(t, m(900), m(1100), m(2900), m(3150)), ph = 2 * cl(t, m(1000), m(3000))
        for (let n = 0; n < 3; n++) { const q = s > 0 ? n : 2 - n, v = Math.cos(TAU * (ph - q / 3)), lit = v > 0 ? v * v * v * v : 0, o = r[CK[n]]; o.alpha += -0.4 * (1 - lit) * e; o.scale += 0.05 * lit * e }
        r.eye.glow += 0.25 * U.hold(t, m(800), m(1100), m(3150), m(3400)) } }) }

  { const D = 3800, m = x => x / D


    P.clip("help-dots-squeeze", { tags: TD, dur: D, cooldown: 0, weight: 0.5, principles: ["squash-stretch", "anticipation", "exaggeration", "timing", "follow-through"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5)
        const w = sh(t, m(120), m(450 + j), m(3300), m(3640), E.inOut, E.inOut), wc = sh(t, m(380), m(650 + j), m(3250 + j), m(3440), E.back, E.in, 1.8)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, wc - w); fixC1(r, c, wc - w); fixC2(r, c, wc - w)
        r.sq += -0.1 * U.hold(t, m(100), m(300), m(400), m(600)) + 0.05 * U.pulse(t, m(3200), m(3450)); r.eye.narrow += 0.3 * U.hold(t, m(100), m(250), m(380), m(500))
        r.disc.sq += 0.04 * Math.sin(TAU * (t - m(1000)) / m(1800)) * U.hold(t, m(1000), m(1300), m(2900), m(3200)); r.eye.glow += 0.3 * U.hold(t, m(800), m(1100), m(3000), m(3250)) } }) }

  { const D = 3900, m = x => x / D


    P.clip("help-dots-nod", { tags: TD, dur: D, cooldown: 0, principles: ["pose-to-pose", "overlapping", "timing", "appeal", "squash-stretch"],
      update(t, r, c, i) { const j = 30 * (i.seed - 0.5), am = 0.8 + 0.4 * i.seed, s = i.side, k = signK(c)
        const w = sh(t, m(150), m(450 + j), m(3380), m(3700), E.back, E.inOut, 0.6), w1 = sh(t, m(220), m(600), m(3340), m(3640), E.inOut, E.inOut), wo = sh(t, m(250), m(650 + j), m(3300 + j), m(3600), E.inOut, E.inOut)
        signDots(r, c, w); awake(r, w); tuckDots(r, w); fixC0(r, c, wo - w); fixC1(r, c, w1 - w); fixC2(r, c, wo - w)
        const n1 = U.pulse(t, m(1300 + j), m(1550 + j)) + 0.8 * U.pulse(t, m(1600 + j), m(1850 + j)); r.y += 1.8 * n1
        for (let n = 0; n < 3; n++) { const q = s > 0 ? n : 2 - n; r[CK[n]].y += 0.8 * k * (U.pulse(t, m(1300 + 50 * q + j), m(1550 + 50 * q + j)) + 0.8 * U.pulse(t, m(1600 + 50 * q + j), m(1850 + 50 * q + j))) }
        r.eye.glow += 0.3 * U.hold(t, m(800), m(1100), m(3150), m(3400)) } }) }


  P.clip("help-calm-glow", { tags: TC, dur: 3600, cooldown: 0, calm: true, principles: ["slow-in-out", "timing", "staging", "appeal"],

    update(t, r, c, i) { const g = U.hold(t, 0, 0.25, 0.7, 0.97), p = U.hold(t, 0.1, 0.36, 0.64, 0.92); r.eye.glow += 0.7 * g; r.eye.narrow += -0.15 * g; r.top.tip += 0.75 * p } })
  P.clip("help-calm-pulse", { tags: TC, dur: 3400, cooldown: 0, calm: true, principles: ["timing", "slow-in-out", "secondary-action", "appeal"],

    update(t, r, c, i) { const a = U.pulse(t, 0.02, 0.4), b = U.pulse(t, 0.4, 0.82); r.eye.glow += 0.6 * a + 0.55 * b; r.eye.size += 0.06 * (a + b); r.top.tip += 0.7 * U.pulse(t, 0.4, 0.96) } })
  P.clip("help-calm-look", { tags: TC, dur: 3800, cooldown: 0, calm: true, principles: ["staging", "pose-to-pose", "slow-in-out", "appeal"],

    update(t, r, c, i) { const tx = toText(c), l = U.hold(t, 0.03, 0.15, 0.36, 0.47), g = U.hold(t, 0.4, 0.53, 0.76, 0.95), p = U.hold(t, 0.45, 0.6, 0.76, 0.92)
      r.eye.gaze += -U.hold(t, 0.02, 0.12, 0.8, 0.95); r.eye.x += 0.6 * tx * l; r.eye.y += 0.1 * l; r.eye.glow += 0.6 * g; r.top.tip += 0.6 * p; r.eye.lid += 0.85 * U.pulse(t, 0.79, 0.9) } })
  P.clip("help-calm-tip", { tags: TC, dur: 3200, cooldown: 0, calm: true, principles: ["staging", "timing", "slow-in-out", "secondary-action"],

    update(t, r, c, i) { const tx = toText(c), p = U.hold(t, 0.03, 0.22, 0.56, 0.88), g = U.hold(t, 0.19, 0.38, 0.72, 0.97); r.top.tip += 0.8 * p; r.top.root += 0.25 * tx * p; r.eye.glow += 0.55 * g; r.eye.narrow += -0.2 * g } })



  { const G = [[0, 0], [0.15, 1, "out"], [0.45, 1], [0.62, 0, "inOut"]]
    P.clip("help-notice-glance", { tags: TN, layer: "eye", dur: 750, cooldown: 0, principles: ["staging", "pose-to-pose", "timing", "appeal"],

      update(t, r, c, i) { const g = U.keys(t, G), h = U.hold(t, 0, 0.1, 0.8, 1); r.eye.gaze += -h; r.eye.x += 0.75 * toText(c) * g; r.eye.narrow += 0.3 * g - 0.25 * U.pulse(t, 0.55, 1); r.eye.glow += 0.3 * U.pulse(t, 0.5, 1) } }) }
  P.clip("help-notice-perk", { tags: TN, dur: 650, cooldown: 0, principles: ["anticipation", "follow-through", "secondary-action", "timing"],

    update(t, r, c, i) { const p = U.pulse(t, 0.05, 0.8); r.eye.lid += -U.hold(t, 0, 0.1, 0.85, 1); r.top.len += 0.3 * p; r.top.rot += 0.12 * i.side * U.decay(cl(t, 0.1, 1), 1.5, 3); r.eye.narrow += -0.3 * p; r.eye.size += 0.08 * p; r.y += -1.5 * p; r.sq += 0.03 * U.pulse(t, 0.05, 0.5) } })
  P.clip("help-notice-widen", { tags: TN, layer: "eye", dur: 550, cooldown: 0, principles: ["exaggeration", "timing", "appeal"],

    update(t, r, c, i) { const p = U.pulse(t, 0, 0.65); r.eye.narrow += -0.55 * p; r.eye.size += 0.15 * p; r.eye.glow += 0.4 * U.pulse(t, 0.2, 1) } })
  { const G = [[0, 0], [0.12, 1, "out"], [0.3, 1], [0.42, 0, "inOut"], [0.58, 0], [0.66, 0.6, "out"], [0.76, 0.6], [0.88, 0, "inOut"]]
    P.clip("help-notice-double", { tags: TN, layer: "eye", dur: 900, cooldown: 0, principles: ["pose-to-pose", "timing", "staging"],

      update(t, r, c, i) { const h = U.hold(t, 0, 0.08, 0.88, 1); r.eye.gaze += -h; r.eye.x += 0.7 * toText(c) * U.keys(t, G); r.eye.narrow += 0.2 * U.pulse(t, 0.05, 0.4); r.eye.glow += 0.25 * U.pulse(t, 0.4, 1) } }) }
  P.clip("help-notice-lean", { tags: TN, dur: 800, cooldown: 0, principles: ["overlapping", "staging", "slow-in-out", "follow-through"],

    update(t, r, c, i) { const tx = toText(c), e = U.pulse(t, 0, 0.6), b = U.pulse(t, 0.08, 0.7), h = U.hold(t, 0, 0.1, 0.85, 1); r.eye.gaze += -h; r.eye.lid += -h; r.eye.x += 0.6 * tx * e; r.tilt += 0.06 * tx * b; r.top.rot += -0.08 * tx * U.pulse(t, 0.15, 0.85); r.eye.glow += 0.25 * U.pulse(t, 0.55, 1) } })
  P.clip("help-notice-blink", { tags: TN, layer: "eye", dur: 600, cooldown: 0, principles: ["timing", "appeal", "staging"],

    update(t, r, c, i) { const h = U.hold(t, 0, 0.1, 0.85, 1); r.eye.gaze += -h; r.eye.lid += U.pulse(t, 0.05, 0.32); r.eye.narrow += -0.35 * U.pulse(t, 0.3, 1); r.eye.glow += 0.3 * U.pulse(t, 0.3, 1) } })
  P.clip("help-notice-tip", { tags: TN, dur: 750, cooldown: 0, principles: ["secondary-action", "staging", "timing", "appeal"],

    update(t, r, c, i) { const h = U.hold(t, 0, 0.1, 0.85, 1); r.eye.lid += -h; r.top.tip += 0.45 * U.pulse(t, 0.12, 0.85); r.top.len += 0.2 * U.pulse(t, 0.05, 0.8); r.eye.gaze += -h; r.eye.y += -0.5 * U.pulse(t, 0.05, 0.55); r.eye.glow += 0.25 * U.pulse(t, 0.45, 1) } })
  P.clip("help-notice-hop", { tags: TN, dur: 700, cooldown: 0, principles: ["anticipation", "squash-stretch", "arcs", "timing"],

    update(t, r, c, i) { const h = U.hold(t, 0, 0.15, 0.85, 1); r.eye.lid += -h; r.sq += -0.05 * U.pulse(t, 0, 0.22) + 0.04 * U.pulse(t, 0.2, 0.5) - 0.03 * U.pulse(t, 0.68, 0.9); r.y += -2.5 * U.arc(cl(t, 0.2, 0.7), 1); r.eye.gaze += -h; r.eye.glow += 0.25 * U.pulse(t, 0.3, 1) } })



  P.clip("help-ignored-nod", { tags: TI, dur: 900, cooldown: 0, principles: ["pose-to-pose", "slow-in-out", "appeal", "timing"],

    update(t, r, c, i) { const n = U.pulse(t, 0.1, 0.55), h = U.hold(t, 0, 0.08, 0.4, 0.75); r.eye.gaze += -h; r.y += 1.5 * n; r.sq += -0.03 * n; r.eye.y += 0.25 * n; r.top.rot += 0.06 * i.side * U.decay(cl(t, 0.4, 1), 1.5, 4) } })
  P.clip("help-ignored-settle", { tags: TI, dur: 1000, cooldown: 0, principles: ["slow-in-out", "follow-through", "appeal"],

    update(t, r, c, i) { const s = U.pulse(t, 0.05, 0.75), h = U.hold(t, 0, 0.05, 0.3, 0.6); r.eye.gaze += -h; r.sq += -0.04 * s; r.y += 1 * s; r.eye.glow += 0.3 * (1 - U.smooth(cl(t, 0.05, 0.8))) * U.smooth(cl(t, 0, 0.05)); r.poles.rot += 0.05 * i.side * U.decay(cl(t, 0.3, 1), 1.5, 4) } })
  P.clip("help-ignored-shrug", { tags: TI, dur: 1000, cooldown: 0, principles: ["pose-to-pose", "secondary-action", "appeal", "timing"],

    update(t, r, c, i) { const p = U.pulse(t, 0.1, 0.6), h = U.hold(t, 0, 0.08, 0.35, 0.65); r.eye.gaze += -h; r.top.rot += 0.15 * i.side * p; r.bottom.rot += 0.15 * i.side * p; r.y += -1 * p + 0.6 * U.pulse(t, 0.6, 0.9); r.eye.lidTilt += 0.12 * i.side * p; r.eye.narrow += -0.1 * p } })
  P.clip("help-ignored-blink", { tags: TI, layer: "eye", dur: 800, cooldown: 0, principles: ["timing", "slow-in-out", "appeal"],

    update(t, r, c, i) { const h = U.hold(t, 0, 0.08, 0.3, 0.7); r.eye.gaze += -0.6 * h; r.eye.lid += 0.75 * U.pulse(t, 0.15, 0.65); r.eye.glow += 0.2 * U.pulse(t, 0, 0.6) } })
  P.clip("help-ignored-turn", { tags: TI, dur: 900, cooldown: 0, principles: ["overlapping", "staging", "slow-in-out", "follow-through"],

    update(t, r, c, i) { const tx = toText(c), e = U.hold(t, 0, 0.12, 0.45, 0.8), b = U.pulse(t, 0.15, 0.75); r.eye.gaze += -e; r.eye.x += 0.45 * tx * e; r.x += 1.2 * tx * b; r.tilt += 0.03 * tx * b; r.top.rot += -0.08 * tx * U.pulse(t, 0.3, 0.95) } })
  P.clip("help-ignored-hum", { tags: TI, dur: 1200, cooldown: 0, principles: ["secondary-action", "straight-ahead", "appeal", "timing"],

    update(t, r, c, i) { const e = U.env(t, 0.15, 0.3), h = U.hold(t, 0, 0.06, 0.25, 0.5); r.eye.gaze += -h; r.top.rot += 0.1 * i.side * Math.sin(TAU * 2 * t) * e; r.orbit.spin += 0.06 * Math.sin(TAU * 2 * t + 1) * e; r.eye.glow += 0.2 * e; r.eye.narrow += 0.12 * e } })
  P.clip("help-ignored-glow", { tags: TI, layer: "eye", dur: 700, cooldown: 0, principles: ["slow-in-out", "timing", "appeal"],

    update(t, r, c, i) { const h = U.hold(t, 0, 0.1, 0.3, 0.75); r.eye.gaze += -h; r.eye.glow += 0.35 * U.hold(t, 0, 0.1, 0.25, 0.95); r.eye.narrow += 0.15 * U.pulse(t, 0.1, 0.9) } })
  P.clip("help-ignored-breath", { tags: TI, dur: 1100, cooldown: 0, principles: ["squash-stretch", "slow-in-out", "timing", "appeal"],

    update(t, r, c, i) { const h = U.hold(t, 0, 0.08, 0.35, 0.7); r.eye.gaze += -h; r.sq += 0.03 * U.pulse(t, 0.05, 0.45) - 0.035 * U.pulse(t, 0.45, 0.95); r.y += -0.8 * U.pulse(t, 0.05, 0.45) + 1 * U.pulse(t, 0.45, 0.95) } })
})()
} catch (e) { console.warn("companion pack help_sign", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }
