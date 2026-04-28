import React, { useState } from 'react';
import { Calculator, Download, Camera, UploadCloud, Loader2, ScanLine, Star, MapPin, Search } from 'lucide-react';

// Custom iOS-style Premium Glass Toggle
const GlassToggle = ({ checked, onChange, label, sublabel, accent }) => (
  <div 
    className="flex items-center justify-between p-5 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors cursor-pointer" 
    onClick={() => onChange(!checked)}
  >
    <div>
      <p className="font-semibold text-white tracking-wide">{label}</p>
      {sublabel && <p className="text-xs text-neutral-500 mt-1">{sublabel}</p>}
    </div>
    <div className={`w-12 h-6 rounded-full p-1 shadow-inner transition-colors duration-300 ease-in-out ${checked ? accent : 'bg-white/5'}`}>
      <div className={`bg-white w-4 h-4 rounded-full shadow-lg transform transition-transform duration-300 ease-in-out ${checked ? 'translate-x-6' : 'translate-x-0'}`}/>
    </div>
  </div>
);

const QuotingEngine = () => {
  // ---- Core States ----
  const [category, setCategory] = useState('Glass');
  const [glassType, setGlassType] = useState('Mirror');
  const [woodType, setWoodType] = useState('Sofa');
  const [width, setWidth] = useState(1000); 
  const [height, setHeight] = useState(1000); 
  const [quantity, setQuantity] = useState(1); 

  // ---- Glass States ----
  const [holes, setHoles] = useState(0);
  const [beveling, setBeveling] = useState(false);
  const [grinding, setGrinding] = useState(false);
  const [led, setLed] = useState(false);
  const [thickness, setThickness] = useState(4);
  const [toughened, setToughened] = useState(false);
  const [lacqueredColor, setLacqueredColor] = useState('Black');
  const [designPattern, setDesignPattern] = useState('Cloud');

  // ---- Wood States ----
  const [seaterCount, setSeaterCount] = useState(3);
  const [upholstery, setUpholstery] = useState('Suede');
  const [sofaWood, setSofaWood] = useState('Sheesham');
  const [doorType, setDoorType] = useState('Hinged');
  const [wardrobeFinish, setWardrobeFinish] = useState('Laminate');
  const [softClose, setSoftClose] = useState(true);
  const [cabinetType, setCabinetType] = useState('Base');
  const [kitchenFinish, setKitchenFinish] = useState('Matte PVC');
  const [golaProfile, setGolaProfile] = useState(false);
  const [bedSize, setBedSize] = useState('Queen');
  const [storageType, setStorageType] = useState('Box');
  const [headboardCushion, setHeadboardCushion] = useState(true);
  const [tableWood, setTableWood] = useState('Mango');
  const [legType, setLegType] = useState('Metal');
  const [tablePolish, setTablePolish] = useState('Matte');

  // ---- AI Finder States ----
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [detectedKeyword, setDetectedKeyword] = useState(null);
  const [nearbyShops, setNearbyShops] = useState([]);

  // Math Conversion 
  const areaSqFt = ((width * height) / 92903.04); 
  const perimeterRft = (((Number(width) + Number(height)) * 2) / 304.8);

  const calculateTotal = () => {
    if (category === 'AI Finder') return { baseCost: 0, processingCost: 0, grandTotal: 0 };
    
    let base = 0;
    let extras = 0;

    if (category === 'Glass') {
      if (glassType === 'Mirror') {
        let mirrorRate = 105;
        if (thickness === 5) mirrorRate = 120;
        if (thickness === 6) mirrorRate = 135;
        base = areaSqFt * mirrorRate; 
        if (beveling) extras += perimeterRft * 25;
        if (grinding) extras += areaSqFt * 15;
        if (led) extras += perimeterRft * 35;
        extras += holes * 50;
      }
      else if (glassType === 'Transparent') {
        let rate = 65 + ((thickness - 4) * 15);
        if (toughened && thickness >= 5) rate += 70;
        base = areaSqFt * rate;
      }
      else if (glassType === 'Lacquered') {
        let rate = (lacqueredColor === 'Black' || lacqueredColor === 'White') ? 45 : 65;
        base = areaSqFt * rate;
        if (grinding) extras += areaSqFt * 15;
        extras += holes * 50;
      }
      else if (glassType === 'Design') {
        const rates = { 'Cloud': 95, 'Fluted': 100, 'Waterfall': 105, 'Stained': 110, 'Box': 115 };
        base = areaSqFt * rates[designPattern];
      }
      else if (glassType === 'Safety') {
        let rate = 150 + ((thickness - 4) * 15);
        base = areaSqFt * rate;
      }
    } 
    else if (category === 'Wood') {
      if (woodType === 'Sofa') {
        base = seaterCount * 10000;
        if (upholstery === 'Velvet') extras += seaterCount * 2000;
        if (upholstery === 'Leather') extras += seaterCount * 6000;
        if (sofaWood === 'Teak') extras += 3000;
      }
      else if (woodType === 'Wardrobe') {
        base = areaSqFt * 1200;
        if (doorType === 'Sliding') extras += areaSqFt * 300;
        if (wardrobeFinish === 'Acrylic') extras += areaSqFt * 350;
        if (wardrobeFinish === 'Veneer') extras += areaSqFt * 600;
        if (softClose) extras += 2000;
      }
      else if (woodType === 'Kitchen') {
        base = areaSqFt * (cabinetType === 'Base' ? 1500 : 1300);
        if (kitchenFinish === 'Acrylic') extras += areaSqFt * 400;
        if (golaProfile) extras += areaSqFt * 250;
      }
      else if (woodType === 'Bed') {
        const bedBase = { 'Single': 12000, 'Double': 18000, 'Queen': 22000, 'King': 28000 };
        base = bedBase[bedSize];
        if (storageType === 'Box') extras += 4000;
        if (storageType === 'Hydraulic') extras += 8000;
        if (headboardCushion) extras += 3500;
      }
      else if (woodType === 'Table') {
        base = areaSqFt * (tableWood === 'Mango' ? 800 : 1500);
        if (legType === 'Metal') extras += 2500;
        if (tablePolish === 'PU Gloss') extras += areaSqFt * 250;
      }
    }

    return { 
      baseCost: base * quantity, 
      processingCost: extras * quantity, 
      grandTotal: (base + extras) * quantity 
    };
  };

  const { baseCost, processingCost, grandTotal } = calculateTotal();

  // ---- AI Finder Logic ----
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result);
        setDetectedKeyword(null);
        setNearbyShops([]);
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateVisionScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      const objects = ["Custom L-Shape Velvet Sofa", "Fluted Glass Partition", "Premium Teak Dining Table", "Frameless LED Mirror"];
      setDetectedKeyword(objects[Math.floor(Math.random() * objects.length)]);
      setNearbyShops([
        { name: "Saint-Gobain Glass India", rating: 4.9, reviews: 4521, distance: "18.5 km", address: "Regional Industrial Estate", website: "https://in.saint-gobain-glass.com/" },
        { name: "WoodenStreet Experience Centre", rating: 4.7, reviews: 1892, distance: "12.0 km", address: "Central Mall Road", website: "https://www.woodenstreet.com/" },
        { name: "Pepperfry Studio", rating: 4.8, reviews: 3125, distance: "8.4 km", address: "Phase 2 Retail Park", website: "https://www.pepperfry.com/" }
      ]);
    }, 2500);
  };

  const getAccentColor = () => {
    if (category === 'Glass') return 'bg-rose-500';
    if (category === 'Wood') return 'bg-emerald-500';
    return 'bg-indigo-500';
  };
  const accentHover = category === 'Glass' ? 'hover:border-rose-500/50' : category === 'Wood' ? 'hover:border-emerald-500/50' : 'hover:border-indigo-500/50';

  const handleGeneratePDF = () => {
    alert("Export feature coming soon!");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-200 font-sans p-4 md:p-8 relative overflow-hidden flex justify-center">
      {/* Premium Ambient Background Orbs */}
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-rose-600/10 blur-[150px] pointer-events-none mix-blend-screen" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="fixed top-[40%] left-[50%] -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-emerald-600/5 blur-[150px] pointer-events-none" />

      <div className="max-w-[1400px] w-full flex flex-col xl:flex-row gap-10 relative z-10">
        
        {/* Left Interactive Panel */}
        <div className="flex-1 space-y-12 pb-24">
          
          <header className="space-y-4 pt-6">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter bg-gradient-to-br from-white via-neutral-200 to-neutral-600 bg-clip-text text-transparent">
              Make My Furniture
            </h2>
            <p className="text-neutral-400 text-lg md:text-xl font-light tracking-wide max-w-2xl">
              Precision architectural quoting and intelligent manufacturing discovery.
            </p>
          </header>

          {/* Premium iOS Segmented Control */}
          <div className="flex p-1.5 bg-white/[0.02] backdrop-blur-3xl rounded-3xl border border-white/5 shadow-2xl relative">
            {['Glass', 'Wood', 'AI Finder'].map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`flex-1 py-4 text-sm font-bold tracking-widest uppercase rounded-2xl transition-all duration-500 ${
                  category === cat 
                    ? `bg-white/[0.08] text-white shadow-lg ring-1 ring-white/10` 
                    : 'text-neutral-500 hover:text-neutral-300 hover:bg-white/[0.02]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Universal Dimensions Grid */}
          {(category !== 'AI Finder' && !(category === 'Wood' && (woodType === 'Sofa' || woodType === 'Bed'))) && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative group">
                <label className="absolute -top-3 left-4 px-2 bg-[#050505] text-xs uppercase tracking-widest font-bold text-neutral-500 z-10 transition-colors group-focus-within:text-white">Width / Length</label>
                <div className="relative flex items-center">
                   <input type="number" value={width} onChange={e => setWidth(e.target.value)} className={`w-full bg-transparent border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:bg-white/[0.02] ${accentHover} transition-all font-mono text-xl placeholder-neutral-700 shadow-inner`} />
                   <span className="absolute right-6 text-neutral-600 font-mono text-base">mm</span>
                </div>
              </div>
              <div className="relative group">
                <label className="absolute -top-3 left-4 px-2 bg-[#050505] text-xs uppercase tracking-widest font-bold text-neutral-500 z-10 transition-colors group-focus-within:text-white">Height / Depth</label>
                <div className="relative flex items-center">
                   <input type="number" value={height} onChange={e => setHeight(e.target.value)} className={`w-full bg-transparent border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:bg-white/[0.02] ${accentHover} transition-all font-mono text-xl placeholder-neutral-700 shadow-inner`} />
                   <span className="absolute right-6 text-neutral-600 font-mono text-base">mm</span>
                </div>
              </div>
              <div className="relative group">
                <label className="absolute -top-3 left-4 px-2 bg-[#050505] text-xs uppercase tracking-widest font-bold text-neutral-500 z-10 transition-colors group-focus-within:text-white">Quantity</label>
                <div className="relative flex items-center">
                   <input type="number" min="1" value={quantity} onChange={e => setQuantity(Number(e.target.value) || 1)} className={`w-full bg-transparent border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:bg-white/[0.02] ${accentHover} transition-all font-mono text-xl placeholder-neutral-700 shadow-inner`} />
                   <span className="absolute right-6 text-neutral-600 font-mono text-base">units</span>
                </div>
              </div>
            </div>
          )}

          {/* Conditional Quantity for items omitting dimensions */}
          {(category === 'Wood' && (woodType === 'Sofa' || woodType === 'Bed')) && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-2 hidden md:block" />
              <div className="relative group">
                <label className="absolute -top-3 left-4 px-2 bg-[#050505] text-xs uppercase tracking-widest font-bold text-neutral-500 z-10 transition-colors group-focus-within:text-white">Item Quantity</label>
                <div className="relative flex items-center">
                   <input type="number" min="1" value={quantity} onChange={e => setQuantity(Number(e.target.value) || 1)} className={`w-full bg-transparent border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:bg-white/[0.02] ${accentHover} transition-all font-mono text-xl placeholder-neutral-700 shadow-inner`} />
                   <span className="absolute right-6 text-neutral-600 font-mono text-base">units</span>
                </div>
              </div>
            </div>
          )}

          {/* ----- GLASS SECTION ----- */}
          {category === 'Glass' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {['Mirror', 'Transparent', 'Lacquered', 'Design', 'Safety'].map(type => (
                  <button
                    key={type} onClick={() => setGlassType(type)}
                    className={`group relative py-5 rounded-3xl overflow-hidden transition-all duration-300 border ${
                      glassType === type ? 'border-rose-500/50 shadow-2xl shadow-rose-500/10' : 'border-white/5 hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className={`absolute inset-0 opacity-20 transition-opacity duration-300 ${glassType === type ? 'bg-gradient-to-tr from-rose-500 to-orange-500' : 'bg-transparent group-hover:bg-white/5'}`} />
                    <span className={`relative z-10 font-bold tracking-wide text-sm ${glassType === type ? 'text-white' : 'text-neutral-400'}`}>{type}</span>
                  </button>
                ))}
              </div>

              <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 shadow-2xl backdrop-blur-xl">
                {glassType === 'Mirror' && (
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Thickness Grade</label>
                      <select value={thickness} onChange={e => setThickness(Number(e.target.value))} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-rose-500/50 transition-colors font-medium">
                        <option value={4}>4 mm Specification (₹105/sqft)</option>
                        <option value={5}>5 mm Specification (₹120/sqft)</option>
                        <option value={6}>6 mm Specification (₹135/sqft)</option>
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Hardware Holes</label>
                      <input type="number" min="0" value={holes} onChange={e => setHoles(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none hover:border-rose-500/50 transition-colors font-mono" />
                    </div>
                    <div className="md:col-span-2 grid md:grid-cols-3 gap-6 pt-4">
                      <GlassToggle checked={beveling} onChange={setBeveling} label="Edge Beveling" sublabel="₹25 /rft" accent={getAccentColor()} />
                      <GlassToggle checked={grinding} onChange={setGrinding} label="Machine Grinding" sublabel="₹15 /sqft" accent={getAccentColor()} />
                      <GlassToggle checked={led} onChange={setLed} label="LED Backlighting" sublabel="₹35 /rft outline" accent={getAccentColor()} />
                    </div>
                  </div>
                )}

                {glassType === 'Transparent' && (
                  <div className="grid md:grid-cols-2 gap-8 items-end">
                    <div className="space-y-3">
                       <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Thickness Grade</label>
                       <select value={thickness} onChange={e => { setThickness(Number(e.target.value)); if(Number(e.target.value) < 5) setToughened(false); }} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-rose-500/50 transition-colors font-medium">
                         {[4,5,6,8,10,12,15].map(t => <option key={t} value={t}>{t} mm Structural Glass</option>)}
                       </select>
                    </div>
                    <div className={thickness < 5 ? 'opacity-40 pointer-events-none grayscale' : ''}>
                       <GlassToggle checked={toughened} onChange={setToughened} label="Heat Toughened" sublabel={`₹70 /sqft ${thickness < 5 ? '(Min 5mm req)' : ''}`} accent={getAccentColor()}/>
                    </div>
                  </div>
                )}

                {glassType === 'Lacquered' && (
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                       <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Color Variant</label>
                       <select value={lacqueredColor} onChange={e => setLacqueredColor(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-rose-500/50 transition-colors font-medium">
                         <option value="Black">Midnight Black (₹45/sqft)</option>
                         <option value="White">Pure White (₹45/sqft)</option>
                         <option value="Red">Crimson Red (₹65/sqft)</option>
                         <option value="Blue">Ocean Blue (₹65/sqft)</option>
                         <option value="Custom">Custom Pantone (₹65/sqft)</option>
                       </select>
                    </div>
                    <div className="space-y-3">
                       <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Hardware Holes</label>
                       <input type="number" min="0" value={holes} onChange={e => setHoles(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none hover:border-rose-500/50 transition-colors font-mono" />
                    </div>
                    <div className="md:col-span-2">
                       <GlassToggle checked={grinding} onChange={setGrinding} label="Machine Grinding Profile" sublabel="₹15 /sqft" accent={getAccentColor()}/>
                    </div>
                  </div>
                )}

                {glassType === 'Design' && (
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {['Cloud', 'Fluted', 'Waterfall', 'Stained', 'Box'].map(design => (
                      <div key={design} onClick={() => setDesignPattern(design)} className={`group cursor-pointer rounded-3xl border-2 overflow-hidden transition-all duration-500 ${designPattern === design ? 'border-rose-500 shadow-2xl shadow-rose-500/30 scale-100' : 'border-neutral-800 hover:border-neutral-600 scale-[0.98]'}`}>
                        <div className="h-32 bg-[#0a0a0a] relative overflow-hidden">
                          <img src={`/images/${design.toLowerCase()}.png`} alt={design} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-110" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          <div className="absolute bottom-3 left-0 w-full text-center">
                            <span className="text-sm font-bold text-white tracking-widest uppercase">{design}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {glassType === 'Safety' && (
                  <div className="grid md:grid-cols-2 gap-10 items-center">
                    <div className="space-y-3">
                      <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Combined Thickness Layer</label>
                      <select value={thickness} onChange={e => setThickness(Number(e.target.value))} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-rose-500/50 transition-colors font-medium">
                        {[4,5,6,8,10,12].map(t => <option key={t} value={t}>{t} mm Laminated</option>)}
                      </select>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-6 overflow-hidden relative shadow-inner">
                      <img src="/images/safety.png" alt="Safety net" className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-screen" />
                      <div className="relative z-10 space-y-2">
                        <span className="inline-block px-3 py-1 bg-rose-500/20 text-rose-400 font-bold text-xs uppercase tracking-widest rounded-full border border-rose-500/30">Steel-Net Core</span>
                        <p className="text-sm text-neutral-400 leading-relaxed font-light">Tensioned wire-mesh core sandwiched between dual high-durability aesthetic layers for bullet-grade resistance.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ----- WOOD SECTION ----- */}
          {category === 'Wood' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {['Sofa', 'Wardrobe', 'Kitchen', 'Bed', 'Table'].map(type => (
                  <button key={type} onClick={() => setWoodType(type)} className={`group relative py-5 rounded-3xl overflow-hidden transition-all duration-300 border ${woodType === type ? 'border-emerald-500/50 shadow-2xl shadow-emerald-500/10' : 'border-white/5 hover:bg-white/[0.02]'}`}>
                    <div className={`absolute inset-0 opacity-20 transition-opacity duration-300 ${woodType === type ? 'bg-gradient-to-tr from-emerald-500 to-teal-500' : 'bg-transparent group-hover:bg-white/5'}`} />
                    <span className={`relative z-10 font-bold tracking-wide text-sm ${woodType === type ? 'text-white' : 'text-neutral-400'}`}>{type}</span>
                  </button>
                ))}
              </div>

              <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 shadow-2xl backdrop-blur-xl">
                {woodType === 'Sofa' && (
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-3"><label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Seater Count</label><input type="number" min="1" max="10" value={seaterCount} onChange={e => setSeaterCount(Number(e.target.value) || 1)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none hover:border-emerald-500/50 transition-colors font-mono" /></div>
                    <div className="space-y-3"><label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Upholstery</label><select value={upholstery} onChange={e => setUpholstery(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-emerald-500/50 transition-colors"><option value="Suede">Suede Cloth</option><option value="Velvet">Premium Velvet</option><option value="Leather">Pure Leather</option></select></div>
                    <div className="space-y-3"><label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Frame Core</label><select value={sofaWood} onChange={e => setSofaWood(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-emerald-500/50 transition-colors"><option value="Sheesham">Sheesham Wood</option><option value="Teak">Solid Teak Wood</option></select></div>
                  </div>
                )}
                {woodType === 'Wardrobe' && (
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3"><label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Door Mechanism</label><select value={doorType} onChange={e => setDoorType(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-emerald-500/50 transition-colors"><option value="Hinged">Standard Hinged</option><option value="Sliding">Sliding Channel</option></select></div>
                    <div className="space-y-3"><label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Outer Finish</label><select value={wardrobeFinish} onChange={e => setWardrobeFinish(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-emerald-500/50 transition-colors"><option value="Laminate">Heavy Laminate</option><option value="Acrylic">Gloss Acrylic</option><option value="Veneer">Premium Veneer</option></select></div>
                    <div className="md:col-span-2 pt-2"><GlassToggle checked={softClose} onChange={setSoftClose} label="Soft-Close Hydraulic Hinges" sublabel="Premium hardware packet" accent={getAccentColor()}/></div>
                  </div>
                )}
                {woodType === 'Kitchen' && (
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3"><label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Cabinet Structure</label><select value={cabinetType} onChange={e => setCabinetType(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-emerald-500/50 transition-colors"><option value="Base">Lower Base Array</option><option value="Wall">Upper Wall Array</option></select></div>
                    <div className="space-y-3"><label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Shutter Material</label><select value={kitchenFinish} onChange={e => setKitchenFinish(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-emerald-500/50 transition-colors"><option value="Matte PVC">Matte PVC Focus</option><option value="Acrylic">Glass-Mirror Acrylic</option></select></div>
                    <div className="md:col-span-2 pt-2"><GlassToggle checked={golaProfile} onChange={setGolaProfile} label="Handle-less Gola Architecture" sublabel="Invisible aluminum tracking" accent={getAccentColor()}/></div>
                  </div>
                )}
                {woodType === 'Bed' && (
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3"><label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Frame Layout</label><select value={bedSize} onChange={e => setBedSize(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-emerald-500/50 transition-colors"><option value="Single">Single Frame</option><option value="Double">Double Frame</option><option value="Queen">Queen Frame</option><option value="King">King Master</option></select></div>
                    <div className="space-y-3"><label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Storage Void</label><select value={storageType} onChange={e => setStorageType(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-emerald-500/50 transition-colors"><option value="None">No Cavity</option><option value="Box">Manual Box</option><option value="Hydraulic">Pneumatic Lift</option></select></div>
                    <div className="md:col-span-2 pt-2"><GlassToggle checked={headboardCushion} onChange={setHeadboardCushion} label="Tufted Velvet Headboard" sublabel="Backrest padding feature" accent={getAccentColor()}/></div>
                  </div>
                )}
                {woodType === 'Table' && (
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3"><label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Top Surface</label><select value={tableWood} onChange={e => setTableWood(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-emerald-500/50 transition-colors"><option value="Mango">Mango Bark</option><option value="Teak">Heartwood Teak</option></select></div>
                    <div className="space-y-3"><label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Structural Legs</label><select value={legType} onChange={e => setLegType(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none appearance-none hover:border-emerald-500/50 transition-colors"><option value="Wood">Matching Timber Columns</option><option value="Metal">Matte Steel Framework</option></select></div>
                    <div className="md:col-span-2 pt-2"><GlassToggle checked={tablePolish === 'PU Gloss'} onChange={(c) => setTablePolish(c ? 'PU Gloss' : 'Matte')} label="Polyurethane Gloss Sheen" sublabel="High reflection coating" accent={getAccentColor()}/></div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ----- AI FINDER ----- */}
          {category === 'AI Finder' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="rounded-3xl bg-white/[0.02] border border-indigo-500/20 shadow-2xl backdrop-blur-xl p-10 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px]" />
                
                <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex flex-col items-center justify-center border border-indigo-500/30 mb-6 shadow-inner text-indigo-400">
                   <ScanLine size={32} />
                </div>
                <h3 className="text-3xl font-black text-white tracking-tight mb-4">Intelligent AI Matcher</h3>
                <p className="text-neutral-400 text-center max-w-lg leading-relaxed mb-10 font-light">
                  Upload an architectural reference. Our vision engine will deconstruct the design and autonomously match you with the highest-rated fabricator network.
                </p>

                {!uploadedImage ? (
                  <label className="w-full max-w-2xl border-2 border-dashed border-white/10 bg-[#0a0a0a] hover:bg-white/[0.02] hover:border-indigo-500/50 transition-all duration-500 rounded-3xl p-16 flex flex-col items-center justify-center cursor-pointer group shadow-2xl">
                    <UploadCloud size={56} className="text-neutral-600 group-hover:text-indigo-400 mb-6 transition-colors duration-500 group-hover:scale-110 transform" />
                    <span className="text-white font-bold text-lg tracking-wide">Drop your blueprint or photo</span>
                    <span className="text-neutral-500 text-sm mt-2 font-medium tracking-wide border px-3 py-1 border-white/10 rounded-full">JPG, PNG, WEBP</span>
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                  </label>
                ) : (
                  <div className="w-full max-w-2xl space-y-8">
                    <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0a0a0a] h-80 flex justify-center items-center shadow-2xl">
                      <img src={uploadedImage} alt="Reference" className="w-full h-full object-cover opacity-60" />
                      {isScanning && (
                         <div className="absolute inset-0 bg-[#050505]/80 flex flex-col items-center justify-center backdrop-blur-md z-10 transition-all">
                            <div className="relative">
                               <Loader2 className="animate-spin text-indigo-500" size={56} />
                               <ScanLine className="absolute inset-0 m-auto text-white opacity-50 pulse" size={24} />
                            </div>
                            <span className="text-indigo-300 font-bold tracking-widest uppercase text-sm mt-6 animate-pulse">Deconstructing Geometry...</span>
                         </div>
                      )}
                    </div>

                    {!detectedKeyword && !isScanning && (
                       <div className="flex justify-center gap-6">
                         <button onClick={() => setUploadedImage(null)} className="px-8 py-4 rounded-2xl border border-white/10 text-neutral-400 hover:text-white hover:bg-white/5 transition-all font-bold tracking-wider uppercase text-sm">Discard</button>
                         <button onClick={simulateVisionScan} className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold tracking-wider uppercase text-sm flex items-center gap-3 shadow-lg shadow-indigo-600/20 transition-all hover:scale-105 active:scale-95">
                           <Search size={18} /> Initialize Scan
                         </button>
                       </div>
                    )}
                  </div>
                )}
              </div>

              {detectedKeyword && (
                <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Detected Keyword Card */}
                    <div className="flex-1 p-6 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-3xl flex items-center gap-6 shadow-inner relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[40px] pointer-events-none" />
                       <div className="h-16 w-16 bg-black/50 rounded-2xl border border-white/10 flex items-center justify-center text-indigo-400 shrink-0">
                         <Camera size={28} />
                       </div>
                       <div>
                         <p className="text-xs text-indigo-300 uppercase tracking-widest font-bold mb-1">Identified Topology</p>
                         <p className="text-2xl font-black text-white tracking-tight">{detectedKeyword}</p>
                       </div>
                    </div>
                    {/* Sync Card */}
                    <div className="w-full md:w-64 p-6 bg-emerald-500/5 border border-emerald-500/20 rounded-3xl flex flex-col justify-center items-start shadow-inner">
                       <div className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs uppercase tracking-widest font-bold border border-emerald-500/30 flex items-center gap-2 mb-3">
                         <MapPin size={12} /> Sync Active
                       </div>
                       <p className="text-sm text-neutral-400 font-medium">Location Triangulated</p>
                    </div>
                  </div>

                  <div className="pt-4">
                     <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-6 pl-2">Top-Tier Recommendation Network</h4>
                     <div className="grid gap-4">
                       {nearbyShops.map((shop, i) => (
                         <div key={i} className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-white/[0.02] border border-white/5 rounded-3xl hover:bg-white/[0.04] hover:border-indigo-500/40 transition-all duration-500 shadow-xl cursor-pointer relative overflow-hidden">
                           <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                           <div className="mb-6 md:mb-0">
                             <a href={shop.website} target="_blank" rel="noopener noreferrer" className="font-black text-2xl tracking-tight text-white group-hover:text-indigo-400 transition-colors inline-block mb-3">
                               {shop.name}
                             </a>
                             <div className="flex flex-wrap items-center gap-4">
                                <span className="flex items-center text-amber-400 text-sm font-black bg-amber-400/10 px-3 py-1 rounded-lg border border-amber-400/20">
                                  <Star size={14} className="mr-1.5 fill-amber-400" /> {shop.rating}
                                </span>
                                <span className="text-sm text-neutral-400 font-medium tracking-wide">({shop.reviews} Index Audits)</span>
                                <span className="text-xs text-neutral-600 font-bold uppercase">•</span>
                                <span className="text-sm text-indigo-300 font-bold tracking-wide">{shop.distance} Radius</span>
                             </div>
                             <p className="text-sm text-neutral-500 mt-4 flex items-center gap-2 font-medium tracking-wide"><MapPin size={14}/> {shop.address}</p>
                           </div>
                           <button className="px-8 py-4 bg-indigo-600 group-hover:bg-indigo-500 text-white rounded-2xl font-bold tracking-widest uppercase text-xs transition-all shadow-lg active:scale-95 shrink-0 border border-indigo-500/50">
                             Initiate Lead
                           </button>
                         </div>
                       ))}
                     </div>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* ----- RIGHT SIDEBAR RECEIPT ----- */}
        <div className="w-full xl:w-[460px] shrink-0 mb-12">
          {category === 'AI Finder' ? (
             <div className="sticky top-10 rounded-[2.5rem] backdrop-blur-3xl bg-white/[0.02] border border-white/5 p-10 shadow-2xl flex flex-col relative overflow-hidden">
               <div className="mt-8 p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-3xl">
                 <p className="text-indigo-400 text-xs uppercase tracking-widest font-bold mb-3 flex items-center gap-2"><ScanLine size={14}/> Lead Provision Engine</p>
                 <p className="text-neutral-400 text-sm leading-relaxed font-light">Invoking the lead function automatically routes an encrypted SMS/Email to the vendor's dashboard containing the precise mathematical breakdown of the visual matched entity.</p>
               </div>
             </div>
          ) : (
            <div className="sticky top-10 rounded-[2.5rem] backdrop-blur-3xl bg-white/[0.02] border border-white/5 p-10 shadow-2xl flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[80px] pointer-events-none" />
              
              <div className="flex items-center justify-between mb-10 relative z-10">
                 <div>
                    <h3 className="text-3xl font-black text-white tracking-tighter">Quote Ticket</h3>
                    <p className="text-neutral-500 text-sm mt-1 font-bold tracking-wider uppercase">Live Sync Enabled</p>
                 </div>
                 <div className="h-16 w-16 rounded-3xl bg-gradient-to-br from-emerald-400/20 to-teal-500/20 flex items-center justify-center border border-emerald-500/30 shadow-inner">
                    <Calculator className="text-emerald-400 w-6 h-6" />
                 </div>
              </div>

              <div className="space-y-6 relative z-10">
                <div className="p-6 rounded-3xl bg-black/40 border border-white/5 shadow-inner">
                  <div className="flex justify-between items-center text-sm mb-4">
                    <span className="text-neutral-500 font-bold uppercase tracking-widest text-xs">Total Surface Area</span>
                    <span className="font-mono font-bold text-white tracking-widest">{!(category === 'Wood' && (woodType === 'Sofa' || woodType === 'Bed')) ? (areaSqFt * quantity).toFixed(2) : 'N/A '} SQ.FT</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-neutral-500 font-bold uppercase tracking-widest text-xs">Linear Perimeter</span>
                    <span className="font-mono font-bold text-white tracking-widest">{!(category === 'Wood' && (woodType === 'Sofa' || woodType === 'Bed')) ? (perimeterRft * quantity).toFixed(2) : 'N/A '} R.FT</span>
                  </div>
                </div>

                <div className="space-y-4 pt-4 pb-8 border-b border-white/5">
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-400 tracking-wide font-medium">{category === 'Wood' && (woodType === 'Sofa' || woodType === 'Bed') ? 'Chassis Base' : 'Raw Core Material'}</span>
                    <span className="font-mono text-neutral-300">₹{baseCost.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-400 tracking-wide font-medium">{category === 'Wood' ? 'Fittings & Upgrades' : 'Bore & Polish Duty'}</span>
                    <span className="font-mono text-neutral-300">₹{processingCost.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                  </div>
                </div>

                <div className="pt-2 pb-8">
                   <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest block mb-1">Final Authorization Amount</span>
                   <span className="text-5xl font-black text-white tracking-tighter block bg-clip-text text-transparent bg-gradient-to-br from-white to-neutral-500">₹{grandTotal.toLocaleString()}</span>
                </div>

                <button onClick={handleGeneratePDF} className="w-full relative group overflow-hidden rounded-2xl p-[1px]">
                  <span className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative flex items-center justify-center gap-3 px-8 py-5 bg-[#050505] group-hover:bg-opacity-0 rounded-2xl transition-all duration-500">
                    <Download size={20} className="text-emerald-400 group-hover:text-white transition-colors" />
                    <span className="font-bold tracking-widest uppercase text-emerald-400 group-hover:text-white transition-colors text-sm">Export Financial Summary</span>
                  </div>
                </button>

              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuotingEngine;
