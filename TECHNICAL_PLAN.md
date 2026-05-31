# Fairway AI – Premium Golf GPS & AI Caddie App
## Complete Technical Plan

---

## 1. TECHNICAL ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│  React Native + Expo (iOS / Android / Web)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │ Expo Router  │  │   Zustand    │  │   React Query        │  │
│  │  (Routing)   │  │   (State)    │  │  (Data Fetching)     │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │  react-native│  │ expo-blur    │  │  Victory Native /    │  │
│  │  -svg (Maps) │  │ (Glass UI)   │  │  react-native-gifted │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │ HTTPS/WSS
┌─────────────────────────────────────────────────────────────────┐
│                        BACKEND LAYER                            │
│                         Supabase                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │  Supabase    │  │  Supabase    │  │  Supabase Edge       │  │
│  │  Auth        │  │  Realtime    │  │  Functions           │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │ SQL
┌─────────────────────────────────────────────────────────────────┐
│                       DATABASE LAYER                            │
│                       PostgreSQL (Supabase)                     │
│  users │ courses │ holes │ rounds │ shots │ clubs │ handicaps   │
└─────────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────────┐
│                      EXTERNAL SERVICES                          │
│  Mapbox (Maps) │ Stripe (Payments) │ PostHog (Analytics)       │
│  OpenAI (AI Caddie) │ Cloudflare R2 (Media Storage)            │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. DATABASE SCHEMA

### users
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  handicap_index DECIMAL(4,1),
  home_course_id UUID REFERENCES courses(id),
  subscription_tier TEXT DEFAULT 'free', -- 'free' | 'premium' | 'elite'
  stripe_customer_id TEXT,
  posthog_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### user_clubs
```sql
CREATE TABLE user_clubs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  club_name TEXT NOT NULL,   -- '7 Iron', 'Driver', 'PW', etc.
  club_type TEXT NOT NULL,   -- 'driver' | 'wood' | 'hybrid' | 'iron' | 'wedge' | 'putter'
  avg_distance_yards INTEGER,
  loft_degrees DECIMAL(4,1),
  sort_order INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### courses
```sql
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  city TEXT,
  state TEXT,
  country TEXT DEFAULT 'USA',
  latitude DECIMAL(10,7),
  longitude DECIMAL(10,7),
  course_rating DECIMAL(4,1),
  slope_rating INTEGER,
  par INTEGER DEFAULT 72,
  yardage_total INTEGER,
  hole_count INTEGER DEFAULT 18,
  image_url TEXT,
  thumbnail_url TEXT,
  is_public BOOLEAN DEFAULT true,
  green_fee_range TEXT,
  phone TEXT,
  website TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### holes
```sql
CREATE TABLE holes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  hole_number INTEGER NOT NULL,
  par INTEGER NOT NULL,
  handicap_stroke INTEGER,
  yardage_black INTEGER,
  yardage_blue INTEGER,
  yardage_white INTEGER,
  yardage_red INTEGER,
  -- GeoJSON for Mapbox rendering
  tee_box_geojson JSONB,
  fairway_geojson JSONB,
  green_geojson JSONB,
  bunkers_geojson JSONB,
  water_geojson JSONB,
  trees_geojson JSONB,
  -- SVG path data for custom renderer (Phase 1-2)
  svg_fairway_path TEXT,
  svg_green_path TEXT,
  svg_bunkers_data JSONB,
  svg_water_data JSONB,
  orientation_degrees INTEGER DEFAULT 0,
  length_yards INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(course_id, hole_number)
);
```

### rounds
```sql
CREATE TABLE rounds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id),
  tee_color TEXT DEFAULT 'white',
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  status TEXT DEFAULT 'in_progress', -- 'in_progress' | 'completed' | 'abandoned'
  total_score INTEGER,
  total_putts INTEGER,
  fairways_hit INTEGER,
  greens_in_regulation INTEGER,
  penalties INTEGER,
  differential DECIMAL(4,1),
  weather_conditions JSONB,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### hole_scores
```sql
CREATE TABLE hole_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  round_id UUID REFERENCES rounds(id) ON DELETE CASCADE,
  hole_id UUID REFERENCES holes(id),
  hole_number INTEGER NOT NULL,
  score INTEGER,
  putts INTEGER,
  fairway_hit BOOLEAN,
  gir BOOLEAN,
  penalties INTEGER DEFAULT 0,
  up_and_down BOOLEAN,
  sand_save BOOLEAN,
  drive_distance INTEGER,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### shots
```sql
CREATE TABLE shots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hole_score_id UUID REFERENCES hole_scores(id) ON DELETE CASCADE,
  round_id UUID REFERENCES rounds(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  club_id UUID REFERENCES user_clubs(id),
  shot_number INTEGER NOT NULL,
  latitude_start DECIMAL(10,7),
  longitude_start DECIMAL(10,7),
  latitude_end DECIMAL(10,7),
  longitude_end DECIMAL(10,7),
  distance_yards INTEGER,
  carry_yards INTEGER,
  shot_type TEXT, -- 'drive' | 'approach' | 'chip' | 'putt' | 'bunker'
  result TEXT,    -- 'fairway' | 'rough' | 'bunker' | 'green' | 'water' | 'ob'
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### handicap_history
```sql
CREATE TABLE handicap_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  handicap_index DECIMAL(4,1),
  differential DECIMAL(4,1),
  round_id UUID REFERENCES rounds(id),
  calculated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### saved_courses
```sql
CREATE TABLE saved_courses (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  saved_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, course_id)
);
```

---

## 3. FOLDER STRUCTURE

```
/workspace/
├── app/                          # Expo Router pages
│   ├── _layout.tsx               # Root layout (providers, theme)
│   ├── index.tsx                 # Auth redirect gate
│   ├── (auth)/                   # Auth stack (no tab bar)
│   │   ├── _layout.tsx
│   │   ├── welcome.tsx           # Welcome / splash
│   │   ├── login.tsx             # Login screen
│   │   ├── signup.tsx            # Account creation
│   │   ├── handicap-setup.tsx    # Initial handicap entry
│   │   └── club-setup.tsx        # Club distances setup
│   ├── (tabs)/                   # Main app (with tab bar)
│   │   ├── _layout.tsx           # Tab navigator
│   │   ├── index.tsx             # Home dashboard
│   │   ├── search.tsx            # Course search
│   │   ├── rounds.tsx            # Round history
│   │   └── profile.tsx           # Player profile
│   ├── course/
│   │   └── [id].tsx              # Course details
│   └── round/
│       ├── [id]/
│       │   ├── _layout.tsx
│       │   ├── hole/
│       │   │   └── [num].tsx     # GPS hole view
│       │   ├── scorecard.tsx     # Live scorecard
│       │   └── summary.tsx       # Post-round summary
├── src/
│   ├── components/
│   │   ├── ui/                   # Primitive design system
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── GlassCard.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── StatTile.tsx
│   │   │   ├── Divider.tsx
│   │   │   ├── Avatar.tsx
│   │   │   └── ProgressRing.tsx
│   │   ├── golf/                 # Golf domain components
│   │   │   ├── HoleMap.tsx       # SVG golf hole renderer
│   │   │   ├── FairwayLayer.tsx  # Fairway SVG path
│   │   │   ├── HazardLayer.tsx   # Bunkers/water SVG
│   │   │   ├── YardageMarkers.tsx
│   │   │   ├── ClubRecommendCard.tsx
│   │   │   ├── ScoreInput.tsx
│   │   │   ├── HoleScoreRow.tsx
│   │   │   └── CourseCard.tsx
│   │   ├── charts/
│   │   │   ├── ScoreHistoryChart.tsx
│   │   │   ├── HandicapTrendChart.tsx
│   │   │   ├── ClubDistanceChart.tsx
│   │   │   └── StatDonut.tsx
│   │   └── layout/
│   │       ├── ScreenHeader.tsx
│   │       ├── TabBar.tsx
│   │       └── SafeArea.tsx
│   ├── store/
│   │   ├── authStore.ts          # Auth state
│   │   ├── roundStore.ts         # Active round state
│   │   ├── courseStore.ts        # Course browsing
│   │   └── userStore.ts          # User profile + clubs
│   ├── hooks/
│   │   ├── useTheme.ts           # Theme hook
│   │   ├── useRound.ts           # Round actions
│   │   ├── useCourse.ts          # Course data
│   │   └── useHandicap.ts        # Handicap calc
│   ├── services/
│   │   ├── supabase.ts           # Supabase client (Phase 2)
│   │   ├── courseService.ts      # Course API calls
│   │   └── roundService.ts       # Round API calls
│   ├── mock/
│   │   ├── courses.ts            # Mock course data
│   │   ├── holes.ts              # Mock hole layouts
│   │   ├── rounds.ts             # Mock round history
│   │   ├── user.ts               # Mock user profile
│   │   └── clubs.ts              # Mock club set
│   ├── theme/
│   │   ├── colors.ts             # Color tokens
│   │   ├── typography.ts         # Font scale
│   │   ├── spacing.ts            # Spacing scale
│   │   ├── shadows.ts            # Shadow tokens
│   │   └── index.ts              # Theme exports
│   ├── types/
│   │   ├── course.ts
│   │   ├── round.ts
│   │   ├── user.ts
│   │   └── navigation.ts
│   └── utils/
│       ├── scoreUtils.ts         # Score formatting
│       ├── yardageUtils.ts       # Yardage calcs
│       └── handicapUtils.ts      # Handicap math
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── TECHNICAL_PLAN.md             # This document
├── app.json
├── package.json
├── tsconfig.json
└── babel.config.js
```

---

## 4. UI FLOW DIAGRAM

```
                    ┌─────────────┐
                    │   Splash    │
                    └──────┬──────┘
                           │
              ┌────────────▼────────────┐
              │       Welcome           │
              └──┬──────────────────┬───┘
                 │                  │
          ┌──────▼─────┐     ┌──────▼──────┐
          │   Log In   │     │  Sign Up    │
          └──────┬─────┘     └──────┬──────┘
                 │                  │
                 │           ┌──────▼──────────┐
                 │           │ Handicap Setup  │
                 │           └──────┬──────────┘
                 │                  │
                 │           ┌──────▼──────────┐
                 │           │  Club Setup     │
                 │           └──────┬──────────┘
                 │                  │
                 └─────────┬────────┘
                           │
              ┌────────────▼────────────────────────────┐
              │              MAIN TABS                  │
              │  [Home] [Search] [Rounds] [Profile]     │
              └─────┬──────┬───────┬──────┬────────────┘
                    │      │       │      │
             ┌──────▼┐  ┌──▼──┐  ┌▼───┐ ┌▼────────┐
             │ Home  │  │ Srch│  │Rnds│ │ Profile │
             │ Dash  │  │     │  │    │ │         │
             └──┬────┘  └──┬──┘  └┬───┘ └────────-┘
                │          │      │
         ┌──────▼─┐  ┌─────▼──┐  ┌▼──────────┐
         │Quick   │  │Course  │  │Round      │
         │Start   │  │Details │  │Summary    │
         └──┬─────┘  └────┬───┘  └───────────┘
            │             │
            └──────┬───────┘
                   │
          ┌────────▼────────┐
          │   GPS Hole View  │
          │  ┌─────────────┐ │
          │  │  Hole Map   │ │
          │  │  SVG Canvas │ │
          │  └─────────────┘ │
          │  Club Rec Card   │
          │  Yardage display │
          └──────┬───────────┘
                 │
          ┌──────▼──────────┐
          │   Scorecard     │
          │   Live Scoring  │
          └──────┬──────────┘
                 │
          ┌──────▼──────────┐
          │  Round Summary  │
          │  AI Insights    │
          └─────────────────┘
```

---

## 5. COMPONENT HIERARCHY

```
App Root (_layout.tsx)
├── ThemeProvider
├── QueryClientProvider
│   └── AuthGate (index.tsx)
│       ├── AuthStack (auth/_layout.tsx)
│       │   ├── WelcomeScreen
│       │   ├── LoginScreen
│       │   ├── SignupScreen
│       │   ├── HandicapSetupScreen
│       │   └── ClubSetupScreen
│       └── MainTabs (tabs/_layout.tsx)
│           ├── HomeTab
│           │   └── HomeScreen
│           │       ├── ScreenHeader
│           │       ├── HandicapCard (GlassCard)
│           │       ├── QuickStartButton
│           │       ├── RecentRoundsList
│           │       │   └── RoundCard[]
│           │       ├── FavoriteCoursesRow
│           │       │   └── CourseCard[]
│           │       └── StatsOverviewGrid
│           │           └── StatTile[]
│           ├── SearchTab
│           │   └── SearchScreen
│           │       ├── SearchBar
│           │       ├── NearbyCoursesSection
│           │       │   └── CourseCard[]
│           │       ├── SavedCoursesSection
│           │       └── RecentCoursesSection
│           ├── RoundsTab
│           │   └── RoundsScreen
│           │       ├── HandicapTrendChart
│           │       └── RoundHistoryList
│           │           └── RoundCard[]
│           └── ProfileTab
│               └── ProfileScreen
│                   ├── Avatar + Stats Header
│                   ├── ClubDistancesSection
│                   ├── HistoricalStatsSection
│                   └── SettingsSection
│
├── CourseDetailsScreen (course/[id].tsx)
│   ├── HeroImage
│   ├── CourseInfoCard
│   ├── HoleListPreview
│   │   └── HoleRow[]
│   └── StartRoundButton
│
└── RoundStack (round/[id]/_layout.tsx)
    ├── GPSHoleView (hole/[num].tsx)
    │   ├── HoleMap (SVG Canvas)
    │   │   ├── BackgroundGradient
    │   │   ├── FairwayLayer
    │   │   ├── HazardLayer (bunkers/water)
    │   │   ├── TreeLayer
    │   │   ├── GreenLayer
    │   │   ├── TeeBoxLayer
    │   │   └── YardageMarkers
    │   ├── HoleInfoBar (hole #, par, yardage)
    │   ├── ClubRecommendCard (GlassCard)
    │   └── HoleNavigationBar (prev/next)
    ├── ScorecardScreen
    │   ├── ScorecardHeader
    │   └── HoleScoreRow[] (scrollable)
    │       ├── ScoreInput
    │       ├── PuttInput
    │       └── StatToggles
    └── RoundSummaryScreen
        ├── ScoreHeader (total / vs par)
        ├── ScoreHistoryChart
        ├── StatGrid (putts, FH, GIR)
        ├── AInsightsCard (GlassCard)
        └── ShareButton
```

---

## 6. PHASE ROADMAP

### Phase 1 – UI Prototype (Current)
**Goal:** Complete visual experience with mock data
- All 8 screen groups built
- Custom SVG golf hole map renderer
- Zustand stores with mock data
- Dark / light mode theme system
- Glassmorphism UI components
- Full navigation wiring

### Phase 2 – Supabase Integration
**Goal:** Real auth + persistent storage
- Supabase client setup
- Email/OAuth authentication
- User profile CRUD
- Club distances persistence
- Course data seeded in DB
- React Query + Supabase hooks

### Phase 3 – GPS & Live Mapping
**Goal:** Real GPS yardages and Mapbox rendering
- expo-location for device GPS
- Mapbox GL for course tiles + overlays
- GeoJSON hole data pipeline
- Live yardage calculations (haversine)
- Pin position updates
- Auto-hole advancement

### Phase 4 – Score Tracking & Stats Engine
**Goal:** Full round tracking with cloud persistence
- Round creation / management
- Real-time scorecard sync (Supabase Realtime)
- Handicap differential calculation (WHS)
- Stats engine: GIR, FH, putts, scoring avg
- Round history charts (Victory Native)

### Phase 5 – Shot Tracking & Club Analysis
**Goal:** Shot-level GPS tracking
- Shot recording with GPS coords
- Club usage tracking per shot
- Per-club distance stats
- Dispersion maps (SVG heatmaps)
- Strokes Gained calculations

### Phase 6 – AI Caddie Engine
**Goal:** Intelligent golf strategy
- OpenAI GPT-4o integration via Supabase Edge Functions
- Pre-shot club recommendation model
- Wind / distance / lie adjustments
- Course management strategy cards
- Post-round AI analysis narrative

### Phase 7 – Monetization & Production
**Goal:** Revenue-ready production release
- Stripe subscription tiers (Free / Premium / Elite)
- Paywall enforcement
- PostHog event analytics + funnels
- App Store / Google Play submission
- Performance monitoring (Sentry)
- CDN media optimization

---

## 7. DESIGN SYSTEM

### Color Tokens (Light / Dark)

| Token              | Light        | Dark         |
|--------------------|--------------|--------------|
| background.primary | #FAFAF8      | #0D1117      |
| background.surface | #FFFFFF      | #161B22      |
| background.elevated| #F4F4F2      | #21262D      |
| brand.primary      | #1A6B3C      | #34D399      |
| brand.secondary    | #0EA5E9      | #38BDF8      |
| brand.accent       | #F59E0B      | #FBBF24      |
| text.primary       | #0F172A      | #F8FAFC      |
| text.secondary     | #64748B      | #94A3B8      |
| text.tertiary      | #94A3B8      | #475569      |
| border.default     | #E2E8F0      | #30363D      |
| golf.fairway       | #4CAF7D      | #2D6A4F      |
| golf.green         | #2E7D52      | #40916C      |
| golf.bunker        | #F4D03F      | #D4AC0D      |
| golf.water         | #1565C0      | #1976D2      |
| golf.rough         | #388E3C      | #2E7D32      |
| score.eagle        | #F59E0B      | #FBBF24      |
| score.birdie       | #EF4444      | #F87171      |
| score.par          | #6B7280      | #9CA3AF      |
| score.bogey        | #3B82F6      | #60A5FA      |
| score.double       | #7C3AED      | #A78BFA      |

### Typography Scale
| Name       | Size | Weight | Line Height |
|------------|------|--------|-------------|
| displayXL  | 40px | 800    | 48px        |
| displayL   | 32px | 700    | 40px        |
| displayM   | 24px | 700    | 32px        |
| headingL   | 20px | 600    | 28px        |
| headingM   | 18px | 600    | 26px        |
| headingS   | 16px | 600    | 24px        |
| bodyL      | 16px | 400    | 24px        |
| bodyM      | 14px | 400    | 22px        |
| bodyS      | 13px | 400    | 20px        |
| captionL   | 12px | 500    | 18px        |
| captionM   | 11px | 400    | 16px        |
| label      | 10px | 600    | 14px        |

### Spacing Scale (8pt grid)
2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96

### Border Radius
xs: 4, sm: 8, md: 12, lg: 16, xl: 24, full: 9999

---

## App Name: **Fairway AI**
## Brand: Premium golf intelligence for every player
