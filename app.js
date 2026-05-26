/* ==========================================================================
   FITFREE — DYNAMIC APPLICATION SYSTEM (2026 PREMIUM ENGINE)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================
     1. THEME CONTROLLER & PERSISTENCE
     ========================================== */
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const currentTheme = localStorage.getItem('theme') || 'dark';
  
  // Set initial theme
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  themeToggleBtn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Play light particle flash or color shift on canvas if active
    if (window.particleSystem) {
      window.particleSystem.updateColors(newTheme);
    }
  });

  /* ==========================================
     2. MOBILE MENU CONTROLLER
     ========================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close menu when clicking nav links
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // Shrink navbar on scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  /* ==========================================
     3. FLOATING SILVER PARTICLES BACKGROUND (CANVAS)
     ========================================== */
  class ParticleBackground {
    constructor() {
      this.canvas = document.getElementById('bg-canvas');
      this.ctx = this.canvas.getContext('2d');
      this.particles = [];
      this.theme = localStorage.getItem('theme') || 'dark';
      this.particleColor = this.theme === 'dark' ? 'rgba(255, 255, 255,' : 'rgba(0, 0, 0,';
      
      this.init();
      this.animate();
      
      window.addEventListener('resize', () => this.resize());
    }
    
    init() {
      this.resize();
      const count = Math.min(Math.floor((this.width * this.height) / 18000), 120);
      
      this.particles = [];
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          radius: Math.random() * 2 + 0.5,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          alpha: Math.random() * 0.4 + 0.1
        });
      }
    }
    
    resize() {
      this.width = this.canvas.width = window.innerWidth;
      this.height = this.canvas.height = window.innerHeight;
    }
    
    updateColors(theme) {
      this.theme = theme;
      this.particleColor = theme === 'dark' ? 'rgba(255, 255, 255,' : 'rgba(0, 0, 0,';
    }
    
    animate() {
      this.ctx.clearRect(0, 0, this.width, this.height);
      
      this.particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        
        // Boundaries
        if (p.x < 0) p.x = this.width;
        if (p.x > this.width) p.x = 0;
        if (p.y < 0) p.y = this.height;
        if (p.y > this.height) p.y = 0;
        
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = `${this.particleColor}${p.alpha})`;
        this.ctx.fill();
      });
      
      requestAnimationFrame(() => this.animate());
    }
  }
  
  window.particleSystem = new ParticleBackground();

  /* ==========================================
     4. INTERACTIVE MEDICAL CALCULATORS ENGINE
     ========================================== */
  
  // Custom unit state mapping
  const units = {
    bmi: 'metric',
    bmr: 'metric',
    bf: 'metric',
    iw: 'metric'
  };

  const sexes = {
    bmr: 'male',
    bf: 'male',
    iw: 'male'
  };

  // Helper utility to attach toggle listeners
  function setupToggle(toggleId, stateObject, stateKey, onToggleCallback) {
    const container = document.getElementById(toggleId);
    if (!container) return;
    
    const options = container.querySelectorAll('.toggle-option');
    options.forEach(option => {
      option.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('active'));
        option.classList.add('active');
        
        const value = option.dataset.unit || option.dataset.val;
        stateObject[stateKey] = value;
        
        if (onToggleCallback) {
          onToggleCallback(value);
        }
      });
    });
  }

  // A. BMI Units Switch Handler
  setupToggle('bmi-unit-toggle', units, 'bmi', (val) => {
    const wUnit = document.getElementById('bmi-weight-unit');
    const hUnit = document.getElementById('bmi-height-unit');
    const wInput = document.getElementById('bmi-weight');
    const hInput = document.getElementById('bmi-height');
    
    if (val === 'metric') {
      wUnit.textContent = 'kg';
      hUnit.textContent = 'cm';
      wInput.placeholder = 'e.g. 70';
    } else {
      wUnit.textContent = 'lbs';
      hUnit.textContent = 'in';
      wInput.placeholder = 'e.g. 154';
    }
  });

  // B. BMR Switch Handlers
  setupToggle('bmr-sex-toggle', sexes, 'bmr');
  setupToggle('bmr-unit-toggle', units, 'bmr', (val) => {
    const wUnit = document.getElementById('bmr-weight-unit');
    const hUnit = document.getElementById('bmr-height-unit');
    if (val === 'metric') {
      wUnit.textContent = 'kg';
      hUnit.textContent = 'cm';
    } else {
      wUnit.textContent = 'lbs';
      hUnit.textContent = 'in';
    }
  });

  // C. Body Fat Switch Handlers
  setupToggle('bf-sex-toggle', sexes, 'bf', (val) => {
    const hipGroup = document.getElementById('bf-hip-group');
    const hipInput = document.getElementById('bf-hip');
    
    if (val === 'female') {
      hipGroup.style.display = 'flex';
      hipInput.required = true;
    } else {
      hipGroup.style.display = 'none';
      hipInput.required = false;
      hipInput.value = '';
    }
  });

  setupToggle('bf-unit-toggle', units, 'bf', (val) => {
    const hUnit = document.getElementById('bf-height-unit');
    const nUnit = document.getElementById('bf-neck-unit');
    const wUnit = document.getElementById('bf-waist-unit');
    const hpUnit = document.getElementById('bf-hip-unit');
    
    const label = val === 'metric' ? 'cm' : 'in';
    hUnit.textContent = label;
    nUnit.textContent = label;
    wUnit.textContent = label;
    if (hpUnit) hpUnit.textContent = label;
  });

  // D. Ideal Weight Switch Handlers
  setupToggle('iw-sex-toggle', sexes, 'iw');
  setupToggle('iw-unit-toggle', units, 'iw', (val) => {
    const hUnit = document.getElementById('iw-height-unit');
    hUnit.textContent = val === 'metric' ? 'cm' : 'in';
  });

  // --- CALCULATOR COMPUTATIONS ---

  // 1. BMI Calculation
  document.getElementById('bmi-form').addEventListener('submit', () => {
    const weight = parseFloat(document.getElementById('bmi-weight').value);
    const height = parseFloat(document.getElementById('bmi-height').value);
    
    let bmi = 0;
    if (units.bmi === 'metric') {
      bmi = weight / Math.pow(height / 100, 2);
    } else {
      bmi = (weight * 703) / Math.pow(height, 2);
    }
    
    const resultBox = document.getElementById('bmi-result');
    const valText = document.getElementById('bmi-val');
    const lblText = document.getElementById('bmi-lbl');
    const descText = document.getElementById('bmi-desc');
    
    bmi = parseFloat(bmi.toFixed(1));
    valText.textContent = bmi;
    
    // Clear dynamic border classes
    resultBox.classList.remove('border-underweight', 'border-normal', 'border-overweight', 'border-obese');
    
    if (bmi < 18.5) {
      lblText.textContent = 'Underweight';
      descText.textContent = 'Your BMI is low. Consider consulting a health professional on caloric enrichment.';
      resultBox.classList.add('border-underweight');
    } else if (bmi >= 18.5 && bmi < 25) {
      lblText.textContent = 'Normal Weight';
      descText.textContent = 'Excellent! You are within a healthy, low-risk body weight distribution.';
      resultBox.classList.add('border-normal');
    } else if (bmi >= 25 && bmi < 30) {
      lblText.textContent = 'Overweight';
      descText.textContent = 'Your BMI is slightly elevated. A balanced calorie cut could benefit physiological markers.';
      resultBox.classList.add('border-overweight');
    } else {
      lblText.textContent = 'Obese';
      descText.textContent = 'A highly elevated weight-to-height ratio. Recommend clinical assessment and macro balance.';
      resultBox.classList.add('border-obese');
    }
    
    resultBox.classList.add('show');
  });

  // 2. BMR Calculation (Mifflin-St Jeor)
  document.getElementById('bmr-form').addEventListener('submit', () => {
    const age = parseFloat(document.getElementById('bmr-age').value);
    let weight = parseFloat(document.getElementById('bmr-weight').value);
    let height = parseFloat(document.getElementById('bmr-height').value);
    
    if (units.bmr === 'imperial') {
      weight = weight * 0.45359237; // lbs to kg
      height = height * 2.54;        // in to cm
    }
    
    let bmr = 0;
    if (sexes.bmr === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    bmr = Math.round(bmr);
    
    const resultBox = document.getElementById('bmr-result');
    document.getElementById('bmr-val').textContent = bmr.toLocaleString();
    
    resultBox.classList.add('show');
  });

  // 3. TDEE Calculation
  document.getElementById('tdee-form').addEventListener('submit', () => {
    const bmr = parseFloat(document.getElementById('tdee-bmr').value);
    const multiplier = parseFloat(document.getElementById('tdee-activity').value);
    
    const tdee = Math.round(bmr * multiplier);
    
    const resultBox = document.getElementById('tdee-result');
    document.getElementById('tdee-val').textContent = tdee.toLocaleString();
    
    resultBox.classList.add('show');
  });

  // 4. Body Fat Estimation (US Navy Method)
  document.getElementById('bf-form').addEventListener('submit', () => {
    let height = parseFloat(document.getElementById('bf-height').value);
    let neck = parseFloat(document.getElementById('bf-neck').value);
    let waist = parseFloat(document.getElementById('bf-waist').value);
    
    if (units.bf === 'imperial') {
      height = height * 2.54;
      neck = neck * 2.54;
      waist = waist * 2.54;
    }
    
    let bf = 0;
    const resultBox = document.getElementById('bf-result');
    const valText = document.getElementById('bf-val');
    const lblText = document.getElementById('bf-lbl');
    const descText = document.getElementById('bf-desc');
    
    resultBox.classList.remove('border-underweight', 'border-normal', 'border-overweight', 'border-obese');
    
    if (sexes.bf === 'male') {
      if (waist <= neck) {
        alert('Waist measurement must be greater than neck circumference.');
        return;
      }
      bf = 86.010 * Math.log10(waist - neck) - 70.041 * Math.log10(height) + 36.76;
    } else {
      let hip = parseFloat(document.getElementById('bf-hip').value);
      if (units.bf === 'imperial') hip = hip * 2.54;
      
      if ((waist + hip) <= neck) {
        alert('Waist + Hip measurement must be greater than neck circumference.');
        return;
      }
      bf = 163.205 * Math.log10(waist + hip - neck) - 97.684 * Math.log10(height) - 78.387;
    }
    
    bf = parseFloat(bf.toFixed(1));
    
    if (isNaN(bf) || bf < 2 || bf > 60) {
      valText.textContent = '--%';
      lblText.textContent = 'Calculation Error';
      descText.textContent = 'Check measurements. Values could not resolve to anatomical logic.';
      resultBox.classList.add('border-underweight');
    } else {
      valText.textContent = `${bf}%`;
      
      // Determine health categories for Body Fat
      if (sexes.bf === 'male') {
        if (bf < 6) {
          lblText.textContent = 'Essential Fat / Low';
          resultBox.classList.add('border-underweight');
        } else if (bf >= 6 && bf < 18) {
          lblText.textContent = 'Athletic / Fitness Range';
          resultBox.classList.add('border-normal');
        } else if (bf >= 18 && bf < 25) {
          lblText.textContent = 'Average Health Range';
          resultBox.classList.add('border-overweight');
        } else {
          lblText.textContent = 'High Body Fat';
          resultBox.classList.add('border-obese');
        }
      } else {
        if (bf < 14) {
          lblText.textContent = 'Essential Fat / Low';
          resultBox.classList.add('border-underweight');
        } else if (bf >= 14 && bf < 25) {
          lblText.textContent = 'Athletic / Fitness Range';
          resultBox.classList.add('border-normal');
        } else if (bf >= 25 && bf < 32) {
          lblText.textContent = 'Average Health Range';
          resultBox.classList.add('border-overweight');
        } else {
          lblText.textContent = 'High Body Fat';
          resultBox.classList.add('border-obese');
        }
      }
      descText.textContent = 'Computed using Navy Circumference standards.';
    }
    
    resultBox.classList.add('show');
  });

  // 5. Ideal Weight Range & Devine Formula
  document.getElementById('iw-form').addEventListener('submit', () => {
    let height = parseFloat(document.getElementById('iw-height').value);
    let heightCm = height;
    
    if (units.iw === 'imperial') {
      heightCm = height * 2.54;
    }
    
    const heightIn = heightCm / 2.54;
    const heightM = heightCm / 100;
    
    // Healthy BMI basis weight range
    let minHealthyKg = 18.5 * Math.pow(heightM, 2);
    let maxHealthyKg = 24.9 * Math.pow(heightM, 2);
    
    // Devine Formula (requires height > 60 inches)
    let devineKg = 0;
    if (heightIn > 60) {
      const inchesOver60 = heightIn - 60;
      if (sexes.iw === 'male') {
        devineKg = 50.0 + 2.3 * inchesOver60;
      } else {
        devineKg = 45.5 + 2.3 * inchesOver60;
      }
    } else {
      // Scale down linearly for shorter stature
      devineKg = sexes.iw === 'male' ? 50.0 - 1.5 * (60 - heightIn) : 45.5 - 1.5 * (60 - heightIn);
    }
    
    // Output formatted details
    let label = '';
    let desc = '';
    
    if (units.iw === 'metric') {
      label = `${Math.round(minHealthyKg)} - ${Math.round(maxHealthyKg)} kg`;
      desc = `Based on a healthy BMI range. Devine Formula suggests an ideal weight of ${Math.round(devineKg)} kg.`;
    } else {
      const minLbs = minHealthyKg * 2.20462;
      const maxLbs = maxHealthyKg * 2.20462;
      const devineLbs = devineKg * 2.20462;
      label = `${Math.round(minLbs)} - ${Math.round(maxLbs)} lbs`;
      desc = `Based on a healthy BMI range. Devine Formula suggests an ideal weight of ${Math.round(devineLbs)} lbs.`;
    }
    
    const resultBox = document.getElementById('iw-result');
    document.getElementById('iw-val').textContent = label;
    document.getElementById('iw-desc').textContent = desc;
    
    resultBox.classList.add('show');
  });

  // 6. Macro Split Calculation
  document.getElementById('macro-form').addEventListener('submit', () => {
    const calories = parseFloat(document.getElementById('macro-calories').value);
    const goal = document.getElementById('macro-goal').value;
    
    let pPct = 0.3, cPct = 0.4, fPct = 0.3;
    let desc = '';
    
    if (goal === 'lose') {
      pPct = 0.40; cPct = 0.30; fPct = 0.30;
      desc = 'Targeted high-protein macros to preserve lean tissue while burning fat.';
    } else if (goal === 'maintain') {
      pPct = 0.30; cPct = 0.40; fPct = 0.30;
      desc = 'Balanced macronutrient distribution supporting moderate activity and steady state.';
    } else {
      pPct = 0.30; cPct = 0.50; fPct = 0.20;
      desc = 'Carbohydrate-dense split to supply glycogen stores for muscular hypertrophy.';
    }
    
    const pGrams = Math.round((calories * pPct) / 4);
    const cGrams = Math.round((calories * cPct) / 4);
    const fGrams = Math.round((calories * fPct) / 9);
    
    const resultBox = document.getElementById('macro-result');
    document.getElementById('macro-p').textContent = `${pGrams}g`;
    document.getElementById('macro-c').textContent = `${cGrams}g`;
    document.getElementById('macro-f').textContent = `${fGrams}g`;
    document.getElementById('macro-desc').textContent = desc;
    
    resultBox.classList.add('show');
  });

  /* ==========================================
     5. LOCALSTORAGE CALORIE & MEAL TRACKER
     ========================================== */
  
  // App tracker initial structure
  let trackerState = {
    goal: 2000,
    meals: {
      breakfast: [],
      lunch: [],
      dinner: [],
      snacks: []
    }
  };

  // Synchronize dynamic circle outline metrics
  const progressCircle = document.getElementById('progress-circle');
  
  function updateProgressRing(consumed, goal) {
    if (!progressCircle) return;
    
    const radius = progressCircle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;
    
    // Set explicit dasharray in case CSS hasn't set it yet
    progressCircle.style.strokeDasharray = `${circumference}`;
    
    const ratio = consumed / goal;
    const offset = circumference - Math.min(ratio, 1.0) * circumference;
    
    progressCircle.style.strokeDashoffset = offset;
  }

  // Load tracker state from localStorage
  function loadTracker() {
    const rawData = localStorage.getItem('fitfree_tracker_state');
    if (rawData) {
      try {
        trackerState = JSON.parse(rawData);
        // Fallback checks for safe structure
        if (!trackerState.meals) trackerState.meals = { breakfast: [], lunch: [], dinner: [], snacks: [] };
        if (!trackerState.goal) trackerState.goal = 2000;
      } catch (e) {
        console.error('Failed to parse trackerState, resetting data', e);
      }
    }
    
    // Setup Goal setter input value
    document.getElementById('daily-kcal-goal').value = trackerState.goal;
    
    renderTracker();
  }

  // Save current state
  function saveTracker() {
    localStorage.setItem('fitfree_tracker_state', JSON.stringify(trackerState));
    renderTracker();
  }

  // Render and Sum Data
  function renderTracker() {
    const meals = ['breakfast', 'lunch', 'dinner', 'snacks'];
    let grandTotalKcal = 0;
    let totalP = 0;
    let totalC = 0;
    let totalF = 0;
    
    meals.forEach(category => {
      const listEl = document.getElementById(`${category}-list`);
      const kcalBadge = document.getElementById(`${category}-kcal`);
      const items = trackerState.meals[category] || [];
      
      listEl.innerHTML = '';
      let categoryKcal = 0;
      
      if (items.length === 0) {
        listEl.innerHTML = `<li class="empty-meal-msg">No ${category} items logged yet.</li>`;
        kcalBadge.textContent = '0';
      } else {
        items.forEach(item => {
          categoryKcal += item.kcal;
          grandTotalKcal += item.kcal;
          
          const pVal = item.p || 0;
          const cVal = item.c || 0;
          const fVal = item.f || 0;
          
          totalP += pVal;
          totalC += cVal;
          totalF += fVal;
          
          const li = document.createElement('li');
          li.className = 'food-item';
          li.dataset.id = item.id;
          
          // Generate macro description string if values entered
          const hasMacros = pVal > 0 || cVal > 0 || fVal > 0;
          const macroDescStr = hasMacros ? `P: ${pVal}g | C: ${cVal}g | F: ${fVal}g` : 'Macros not logged';
          
          li.innerHTML = `
            <div class="food-info">
              <span class="food-name">${item.name}</span>
              <span class="food-macros-desc">${macroDescStr}</span>
            </div>
            <div class="food-item-actions">
              <span class="food-calories">${item.kcal} kcal</span>
              <button class="delete-food-btn" aria-label="Delete food entry">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          `;
          
          // Delete button listener
          li.querySelector('.delete-food-btn').addEventListener('click', () => {
            removeFoodItem(item.id, category, li);
          });
          
          listEl.appendChild(li);
        });
        
        kcalBadge.textContent = categoryKcal;
      }
    });
    
    // Update Consumed Text
    document.getElementById('progress-val').textContent = grandTotalKcal.toLocaleString();
    
    // Goal comparison status text
    const goalStatusText = document.getElementById('goal-status-text');
    const remaining = trackerState.goal - grandTotalKcal;
    
    if (remaining >= 0) {
      goalStatusText.textContent = `Goal: ${trackerState.goal.toLocaleString()} kcal / ${remaining.toLocaleString()} remaining`;
    } else {
      goalStatusText.textContent = `Goal: ${trackerState.goal.toLocaleString()} kcal / Over limit by ${Math.abs(remaining).toLocaleString()}`;
    }
    
    // Progress Circle
    updateProgressRing(grandTotalKcal, trackerState.goal);
    
    // Macros Display
    document.getElementById('tracker-p').textContent = `${totalP}g`;
    document.getElementById('tracker-c').textContent = `${totalC}g`;
    document.getElementById('tracker-f').textContent = `${totalF}g`;
    
    // Macro Bars percentage calculations (assuming standard max limits to set bar width)
    const maxBarP = 200; // Reference maximum grams for styling width
    const maxBarC = 300;
    const maxBarF = 100;
    
    document.getElementById('tracker-p-bar').style.width = `${Math.min((totalP / maxBarP) * 100, 100)}%`;
    document.getElementById('tracker-c-bar').style.width = `${Math.min((totalC / maxBarC) * 100, 100)}%`;
    document.getElementById('tracker-f-bar').style.width = `${Math.min((totalF / maxBarF) * 100, 100)}%`;
  }

  // Add Item Logic
  function addFoodItem(name, kcal, category, p = 0, c = 0, f = 0) {
    const newItem = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      name: name.trim(),
      kcal: parseInt(kcal),
      p: parseInt(p) || 0,
      c: parseInt(c) || 0,
      f: parseInt(f) || 0
    };
    
    if (!trackerState.meals[category]) {
      trackerState.meals[category] = [];
    }
    
    trackerState.meals[category].push(newItem);
    saveTracker();
  }

  // Delete Item Logic
  function removeFoodItem(id, category, listElement) {
    listElement.classList.add('removing');
    
    // Wait for transition to complete before rendering
    setTimeout(() => {
      trackerState.meals[category] = trackerState.meals[category].filter(item => item.id !== id);
      saveTracker();
    }, 280);
  }

  // Calorie Tracker Form Submits
  document.getElementById('add-food-form').addEventListener('submit', () => {
    const name = document.getElementById('food-name').value;
    const kcal = document.getElementById('food-kcal').value;
    const category = document.getElementById('food-meal').value;
    const p = document.getElementById('food-protein').value;
    const c = document.getElementById('food-carbs').value;
    const f = document.getElementById('food-fat').value;
    
    addFoodItem(name, kcal, category, p, c, f);
    
    // Reset Form
    document.getElementById('food-name').value = '';
    document.getElementById('food-kcal').value = '';
    document.getElementById('food-protein').value = '';
    document.getElementById('food-carbs').value = '';
    document.getElementById('food-fat').value = '';
  });

  // Daily Goal setting submit
  document.getElementById('goal-setter-form').addEventListener('submit', () => {
    const newGoalVal = parseInt(document.getElementById('daily-kcal-goal').value);
    if (newGoalVal > 0) {
      trackerState.goal = newGoalVal;
      saveTracker();
    }
  });

  // Quick Add Button Click handler
  document.querySelectorAll('.quick-food-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      const kcal = parseInt(btn.dataset.kcal);
      const p = parseInt(btn.dataset.p) || 0;
      const c = parseInt(btn.dataset.c) || 0;
      const f = parseInt(btn.dataset.f) || 0;
      
      // Smart Auto Allocation based on name/keywords
      let category = 'snacks';
      const nameLower = name.toLowerCase();
      
      if (nameLower.includes('egg') || nameLower.includes('oat')) {
        category = 'breakfast';
      } else if (nameLower.includes('chicken') || nameLower.includes('rice')) {
        category = 'lunch';
      }
      
      addFoodItem(name, kcal, category, p, c, f);
      
      // Floating small indicator toast (Premium polish)
      const toast = document.createElement('div');
      toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        padding: 0.8rem 1.5rem;
        border-radius: 12px;
        backdrop-filter: blur(15px);
        z-index: 2000;
        font-weight: 600;
        box-shadow: var(--glass-shadow);
        animation: slide-in 0.3s var(--transition-ease);
      `;
      toast.textContent = `Quick-Added: ${name} to ${category.toUpperCase()}`;
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.4s ease';
        setTimeout(() => toast.remove(), 400);
      }, 2500);
    });
  });

  // Init tracker values
  loadTracker();

  /* ==========================================
     6. SCROLL REVEAL (INTERSECTION OBSERVER)
     ========================================== */
  const scrollElements = document.querySelectorAll('.scroll-reveal');
  
  const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  scrollElements.forEach(el => {
    elementObserver.observe(el);
  });

});
