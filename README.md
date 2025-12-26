# Shree Durvankur Greens - Plant Nursery Website

A complete, professional React frontend website for a plant nursery, built as an internship evaluation project.

## 🌱 Project Overview

This website demonstrates **design thinking** and **frontend development skills** through a clean, functional plant nursery interface. It includes a unique **Plant Care Advisor** feature that helps users find suitable plants based on their specific situation.

## ✨ Key Features

### 1. **Plant Care Advisor** (Main Unique Feature)
- Interactive 3-question flow
- Asks about: location (light), watering frequency, and purpose
- Provides personalized plant recommendations
- **Logic-based matching** (no AI/API calls)
- Clear explanation of why each plant matches

### 2. Complete Website Sections
- **Home Page**: Clean hero section, category preview, advisor preview
- **Plant Catalog**: Grid view with filtering by Indoor/Outdoor/Easy Care
- **Plant Details**: Individual plant pages with care information
- **Navigation**: Simple state-based routing (no external router needed)

### 3. Design Approach
- Earthy color palette (greens, beiges, browns)
- Professional yet approachable
- No marketing fluff or fake testimonials
- Practical, human tone in copy
- Mobile responsive

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx           # Navigation header
│   ├── Hero.jsx            # Homepage hero section
│   ├── Categories.jsx      # Plant category filter
│   ├── PlantGrid.jsx       # Plant listing grid
│   ├── PlantCard.jsx       # Individual plant card
│   ├── PlantDetail.jsx     # Detailed plant view
│   ├── PlantCareAdvisor.jsx # ⭐ Main unique feature
│   └── Footer.jsx          # Site footer
├── data/
│   └── plants.js           # Plant data & recommendation logic
├── App.jsx                 # Main app component with routing
├── App.css                 # Complete styling
└── main.jsx                # Entry point
```

## 🧠 Plant Care Advisor Logic

The advisor uses a **simple scoring system**:

1. **Filter by Light Requirements** (+3 points)
   - Matches user's location (indoor/partial/full sun)
   
2. **Filter by Watering** (+2 points)
   - Matches user's watering frequency ability
   
3. **Filter by Purpose** (+1 point)
   - Matches user's goal (decor/air purification/low maintenance)

4. **Rank & Display**
   - Shows top 2-3 plants with highest scores
   - Explains why each plant matches

**Example:**
```javascript
// User Answers:
// Location: indoor
// Watering: rarely  
// Purpose: low-maintenance

// Snake Plant Score:
// - Works indoors: +3
// - Needs rare watering: +2
// - Low maintenance: +1
// Total: 6 points ✓ Top recommendation
```

## 🎨 Design System

### Colors
- **Primary Green**: `#2d6a4f` - CTA buttons, prices
- **Light Green**: `#52b788` - Accents, badges
- **Beige/Brown**: `#f5f1ed` / `#a67c52` - Backgrounds, warm tones
- **Text**: `#2d3436` (dark) / `#636e72` (medium)

### Typography
- Font: **Inter** (clean, modern, readable)
- Headings: 600 weight
- Body: 400 weight

### Spacing
- Natural, comfortable spacing
- Not pixel-perfect but visually balanced

## 🗣️ Explaining This to Seniors

### Key Points to Mention:

1. **Design Thinking**
   - "I focused on solving a real user problem: people don't know which plant to buy"
   - "The advisor simplifies decision-making with just 3 questions"
   
2. **Technical Approach**
   - "Used React with component-based architecture"
   - "State management with hooks, no external router needed"
   - "The recommendation logic is transparent - I can explain exactly why each plant scores"

3. **User Experience**
   - "Kept language practical, not marketing-heavy"
   - "Visual hierarchy guides users naturally"
   - "Mobile responsive for all screen sizes"

4. **Code Quality**
   - "Components are modular and reusable"
   - "Clear comments explain the logic"
   - "Separated data from presentation"

### The Logic Flow (For Interview):
```
User Input → Match Attributes → Score Plants → Sort → Display Top 3

Each plant has:
{
  lightNeeds: ['indoor', 'partial'],
  waterFrequency: 'rarely',
  benefits: ['low-maintenance', 'decor']
}

We compare these to user answers and add points for matches.
Simple, explainable, no black box.
```

## 📝 Plant Data

12 realistic plants included:
- Snake Plant
- Money Plant  
- Areca Palm
- ZZ Plant
- Aloe Vera
- Jade Plant
- Spider Plant
- Peace Lily
- Rubber Plant
- Basil
- Cactus Mix
- Monstera

Each with real care information, pricing, and attributes.

## 🎯 What Makes This Demo-Ready

✅ Complete (not missing sections)  
✅ Professional design  
✅ Functional features  
✅ Explainable logic  
✅ Clean code with comments  
✅ Responsive layout  
✅ Real-looking content (not Lorem ipsum)  
✅ Shows design thinking  

## 🔧 Technologies

- **React 18** - UI framework
- **Vite** - Build tool
- **CSS3** - Styling (no framework needed)
- **JavaScript** - Logic

## 📸 Logo

The website uses the Shree Durvankur Greens logo (provided by user).

---

**Built for internship evaluation - demonstrates design thinking and frontend skills.**
