# Промпты для Figma Make - Spectrum International School
## Платформа электронного документооборота

---

## 📋 Содержание

1. [Основной промпт для полной платформы](#main-prompt)
2. [Промпт для CEO Dashboard](#ceo-dashboard)
3. [Промпт для IT Support System](#it-support)
4. [Промпт для Mobile Version](#mobile-version)
5. [Чек-лист качества промпта](#checklist)

---

## <a id="main-prompt"></a>1. Основной промпт для полной платформы

### 🎯 Версия на английском (рекомендуется для Figma Make):

```
Design a comprehensive internal document workflow management web application for Spectrum International School staff. The platform should serve as a high-fidelity interactive prototype for an internal corporate system that automates work processes through requests and approvals.

CONTEXT & USERS:
- Primary users: School employees of all technical skill levels (teachers, administrators, CEO, department heads)
- Target platform: Web application optimized for mobile devices (Kaspi-style responsive design)
- Design philosophy: Minimalist interface inspired by Apple's design principles
- Color scheme: Facebook-style light theme (#F0F2F5 background, white cards with soft shadows)

CORE FUNCTIONALITY - 13 REQUEST TYPES:
The system manages 13 types of requests with full approval workflows:
1. Guest invitation requests
2. Room/cabinet booking
3. Facility management (AHO)
4. HR requests (vacation, certificates, time off)
5. Accounting requests (advance payment, salary certificate, goods/services payment)
6. Civil contract (GPC)
7. Office supplies
8. IT support (NEW: with problem checklist)

KEY INTERFACE SECTIONS:

1. HOME PAGE (Dashboard):
- Welcome banner with gradient (blue #4F46E5 to lighter blue)
- Quick stats cards: Total requests, Pending, Approved (with colored icons)
- Quick action buttons: Create New Request, View Notifications
- Recent activity feed showing latest 3 notifications with icons and timestamps
- Bottom navigation bar for mobile

2. CEO STATISTICS PAGE (Special for ceo@spectrum.edu.kz):
- Prominent purple gradient button on home: "📊 Statistics & Reports"
- When clicked, opens full dashboard with:
  * Period switchers (Day/Week/Month/Year) with active state styling
  * Overall statistics cards: Total requests, In Progress, Completed
  * 4 department cards with mini bar charts:
    - AHO (blue #3B82F6): Facility management, Room requests, Supplies
    - Accounting (green #10B981): Advance, Salary cert, Payments
    - HR (orange #F59E0B): Vacation, Contracts, Time off
    - IT (purple #8B5CF6): IT support requests
  * Each card shows: Total/In Progress/Completed with color-coded numbers
  * Large pie chart showing status distribution (Completed/In Progress/Rejected)
  * Circular progress indicator with percentage of completed requests
  * Legend with colored dots matching chart colors
  * Info panel explaining real-time data updates

3. NEW REQUEST PAGE:
- Grid of request type cards (3 columns on desktop, 2 on mobile)
- Each card has: Icon, Title, Description, Color-coded background
- Icons for each type (Users, DoorOpen, Wrench, UserCheck, Wallet, FileSignature, Monitor, etc.)
- Hover effect with shadow elevation
- Back button in header

4. IT SUPPORT FORM (Detailed):
- Header with back button, laptop icon, and "IT Support Request" title
- Auto-filled requester information section (Name, Position, Department, Phone, Date)
- Interactive problem checklist with 8 options (can select multiple):
  * 💻 Computer problem
  * 🖨️ Printer
  * 🖥️ Monitor
  * 🖊️ Cartridge replacement
  * 🌐 Internet issue
  * ⌨️ Mouse/Keyboard
  * 📞 Phone
  * 📋 Other
- Each checkbox item: border becomes purple when selected, background changes to purple-50
- Large text area for detailed problem description with placeholder
- Date and time picker for visit (when user will be in office)
- Room number input field
- Blue info panel: "⏳ Processing time: 2 hours to 2 business days"
- Two buttons: Cancel (gray) and Submit (purple gradient)

5. MY REQUESTS PAGE:
- Filter tabs: All, Pending, Approved, Rejected, Completed (colored indicators)
- Request cards showing:
  * Request type with icon
  * Status badge (colored: yellow for pending, green for approved, red for rejected)
  * Date and time
  * Approver position
  * Arrow icon for details
- Pull to refresh functionality

6. REQUEST DETAIL PAGE:
- Full request information display
- Timeline-style approval workflow visualization:
  * Vertical line with dots connecting stages
  * Color-coded stages: gray (future), yellow (current), green (approved), red (rejected)
  * Each stage shows: Icon, Position name, Person name, Timestamp, Comments
  * Visual graph showing complete approval route
- Action buttons for approvers (Approve/Reject/Complete)
- Comment section for each approval step
- File attachments if any

7. PROFILE PAGE:
- User avatar placeholder (circular)
- Editable fields: Name, Position, Department, Phone, Office number
- Language switcher: 🇷🇺 Русский | 🇰🇿 Қазақша | 🇬🇧 English
- Change password section
- Logout button (red)

DESIGN SPECIFICATIONS:

Visual Style (Apple-inspired):
- Abundant white space and breathing room
- Soft shadows for depth (shadow-md, shadow-lg)
- Rounded corners everywhere (rounded-xl, rounded-2xl)
- Clean sans-serif typography (system fonts)
- Smooth transitions and hover effects
- Glass-morphism effects on overlays
- Gradient accents for key actions

Color System:
- Background: #F0F2F5 (Facebook gray)
- Cards: White (#FFFFFF)
- Primary accent: Blue (#3B82F6, #2563EB)
- CEO Dashboard accent: Purple gradient (#8B5CF6 to #7C3AED)
- Success: Green (#10B981)
- Warning: Orange/Yellow (#F59E0B)
- Danger: Red (#EF4444)
- Text: Gray scale (#111827 to #6B7280)

Typography:
- Headings: text-xl to text-2xl, font-semibold
- Body: text-sm to text-base
- Labels: text-xs to text-sm, text-gray-600
- Mobile: slightly smaller (text-xs for labels, text-sm for body)

Spacing:
- Section gaps: space-y-4 md:space-y-6
- Card padding: p-4 md:p-6
- Element gaps: gap-2 md:gap-3

Components to Include:
- Navigation header with logo "Spectrum IS", notifications bell (with badge), user avatar
- Bottom navigation (mobile): Home, New Request, My Requests, Profile (icons with labels)
- Modal overlays for confirmations and notifications
- Loading states and skeleton screens
- Empty states with illustrations
- Toast notifications (Sonner-style)
- Dropdown menus with smooth animations
- Date/time pickers with calendar UI
- Progress bars and circular indicators
- Badge components for status
- Icon buttons with tooltips
- Tab navigation with underline indicator
- Collapsible sections with chevron icons

INTERACTIVE BEHAVIORS:

1. Navigation:
- Clicking logo returns to home
- Bottom nav highlights active section
- Back buttons maintain history
- Smooth page transitions

2. Forms:
- Real-time validation with error messages
- Required field indicators (red asterisk)
- Success confirmation modals
- Auto-fill known user data
- File upload with preview

3. Statistics (CEO):
- Period filter updates all charts instantly
- Hover over chart bars shows tooltips with numbers
- Pie chart segments are clickable to filter
- Smooth animations when data changes

4. Request Cards:
- Clickable to view details
- Status badge changes color dynamically
- Swipe actions on mobile (archive, delete)
- Badge count on tabs

5. Notifications:
- Real-time badge count on bell icon
- Mark as read on click
- Slide-in panel from right
- Grouped by date
- Click to navigate to related request

RESPONSIVE DESIGN:

Mobile (< 768px):
- Single column layouts
- Bottom navigation bar
- Larger touch targets (min 44px)
- Simplified charts (vertical bars instead of complex graphs)
- Collapsible sections to save space
- Full-screen modals
- Sticky headers

Desktop (≥ 768px):
- Multi-column grids (2-3 columns)
- Side panel for navigation (optional)
- Hover states and tooltips
- Larger charts with more detail
- Modal dialogs (not full screen)
- Fixed header with shadow on scroll

ACCESSIBILITY:
- High contrast text (WCAG AA compliant)
- Focus indicators on all interactive elements
- Screen reader labels (sr-only text)
- Keyboard navigation support
- Touch-friendly sizing
- Loading indicators for async actions

BRANDING:
- School logo placement in header
- "Spectrum International School" text with school colors
- Professional but friendly tone in all copy
- Kazakhstani cultural sensitivity in iconography
- Multilingual support visible throughout

TECHNICAL NOTES:
- This is a frontend-only prototype using mock data
- No real backend or authentication (use localStorage for demo)
- Include 10 test accounts with different roles
- Pre-populate with sample requests showing various statuses
- Demonstrate complete approval workflows end-to-end

Create a fully interactive prototype where users can:
✅ Log in with test accounts
✅ View role-specific dashboards (CEO sees statistics button)
✅ Create new requests by filling forms
✅ View request lists with working filters
✅ Click requests to see detailed approval timeline
✅ Approve/reject requests if they have permission
✅ Receive notifications that update in real-time
✅ Switch languages and see UI update
✅ Navigate between all sections smoothly

The prototype should feel like a production-ready application with Apple-level polish, Facebook-style comfort, and Kaspi-level mobile optimization.
```

---

## <a id="ceo-dashboard"></a>2. Промпт для CEO Dashboard (отдельный фокус)

### Для создания только статистического дашборда:

```
Design an executive statistics dashboard for a CEO of Spectrum International School's document workflow system.

LAYOUT:
- Full-width purple gradient header (#8B5CF6 to #7C3AED) with BarChart3 icon and title "Statistics & Reports"
- Period selector buttons below header: Day | Week | Month | Year (active state: purple solid, inactive: gray)
- Three summary KPI cards in row: Total Requests, In Progress, Completed (with icons and large numbers)

DEPARTMENT ANALYTICS (4 cards in 2x2 grid):
Each department card contains:
- Department name with colored dot indicator
- Mini bar chart (using Recharts library style):
  * X-axis: department name
  * Y-axis: request count
  * Three bars: Total (gray), In Progress (orange), Completed (green)
  * Grid lines and tooltips
- Bottom stats row with 3 colored boxes showing numbers:
  * Total (gray background)
  * In Progress (orange background)
  * Completed (green background)

Department colors:
- AHO: Blue #3B82F6
- Accounting: Green #10B981
- HR: Orange #F59E0B
- IT: Purple #8B5CF6

OVERALL STATISTICS SECTION:
- Left side: Pie chart showing status distribution
  * Completed (green slice)
  * In Progress (orange slice)
  * Rejected (red slice)
  * Each slice shows percentage label
- Right side: Circular progress indicator
  * Large percentage number in center (e.g., "78%")
  * Green circular progress bar around it
  * Small TrendingUp icon below number
  * Legend below with colored dots and counts

Bottom info panel: Blue background with information icon explaining real-time updates

INTERACTIVITY:
- Period buttons change all data when clicked
- Charts animate smoothly on data change
- Hover tooltips on all chart elements
- Responsive: stacks to single column on mobile

STYLE: Apple-inspired minimalism with Facebook color scheme, white cards with soft shadows on #F0F2F5 background.
```

---

## <a id="it-support"></a>3. Промпт для IT Support System (отдельный фокус)

### Для создания только формы IT-поддержки:

```
Design an IT support request form for Spectrum International School staff.

HEADER:
- Back arrow button on left
- Laptop icon (purple) + "IT Support Request" title
- Clean white background with shadow

FORM SECTIONS (white cards with spacing):

1. REQUESTER INFO (read-only, gray background):
- Grid layout: Name, Position, Department, Phone
- Submit date field
- All auto-filled, disabled inputs

2. PROBLEM CHECKLIST:
Title: "Select problem(s) (multiple choice allowed)" with AlertCircle icon
Grid of 8 checkbox cards (2 columns):
- Each card: Checkbox + Emoji icon + Label text
- Default state: White bg, gray border
- Selected state: Purple border, purple-50 background, purple text
Options:
💻 Computer problem
🖨️ Printer
🖥️ Monitor
🖊️ Cartridge replacement
🌐 Internet issue
⌨️ Mouse/Keyboard
📞 Phone
📋 Other

3. DESCRIPTION:
- FileText icon + "Problem Description" heading
- Large textarea (5 rows) with placeholder "Describe the problem in detail..."
- Helper text below: "The more detail you provide, the faster we can help"

4. VISIT SCHEDULE:
- Calendar icon + "When will you be in your office?" heading
- Two inputs side by side:
  * Date picker (left) with calendar icon
  * Time picker (right) with clock icon
- Minimum date: today

5. ROOM NUMBER:
- MapPin icon + "Office Number" heading
- Text input with placeholder "e.g., 205"

INFO PANEL:
- Blue background (#DBEAFE border #3B82F6)
- Clock icon + "Processing time" heading
- Text: "Request processed within 2 hours to 2 business days depending on complexity"

BUTTONS (full width on mobile, side by side on desktop):
- Cancel: Gray background, gray text
- Submit: Purple gradient (from-purple-600 to-purple-500), white text, shadow

VALIDATION:
- Show red border on empty required fields when submit attempted
- Alert if no checkbox selected
- Alert if description empty
- Alert if date/time not set

RESPONSIVE:
- Single column on mobile
- Form sections stack vertically
- Checkboxes: 1 column on small mobile, 2 on larger screens
- Buttons: stacked on small mobile, row on tablet+

STYLE: Minimalist Apple aesthetic, lots of white space, soft shadows, smooth transitions.
```

---

## <a id="mobile-version"></a>4. Промпт для Mobile Version (приоритет мобильной версии)

### Для создания mobile-first версии:

```
Design a mobile-first version of Spectrum International School's document workflow app, optimized for smartphones (375px - 428px width).

MOBILE-SPECIFIC REQUIREMENTS:

NAVIGATION:
- Fixed bottom tab bar (68px height) with 4 tabs:
  * Home (house icon)
  * New (plus circle icon)
  * Requests (file-text icon with badge)
  * Profile (user icon)
- Active tab: Blue text and icon
- Inactive tabs: Gray
- Safe area padding for notched phones

HOME SCREEN:
- Blue gradient banner (full width, rounded-2xl corners)
- 3 stat cards in single row (tight spacing)
- 2x1 quick action buttons (Create + Notifications)
- Notification feed (3 items max, "View all" link)
- CEO button (if CEO role): Full-width purple card

REQUEST CARDS:
- Full width with 16px side margins
- Large touch targets (min 44px height)
- Swipe-left reveals actions (Archive, Delete)
- Status badge top-right corner
- Tap anywhere to open details

FORMS:
- Single column layout
- Large input fields (48px height)
- Bottom sheet for pickers and selects
- Sticky submit button at bottom
- Keyboard-aware scroll

CHARTS (Mobile-optimized):
- Vertical bar charts (easier to read)
- Simplified pie charts (larger slices)
- Horizontal scroll for wide charts
- Tap to show data tooltips
- No hover states (use tap)

GESTURES:
- Pull to refresh on lists
- Swipe back to previous screen
- Long press for context menu
- Pinch to zoom on charts (optional)

PERFORMANCE:
- Lazy load images
- Skeleton screens while loading
- Smooth 60fps animations
- Optimistic UI updates

SAFE AREAS:
- Top padding for status bar
- Bottom padding for home indicator (iPhone)
- Rounded screen corners (modern Android)

TYPOGRAPHY (Mobile):
- Headers: 20px - 24px
- Body: 14px - 16px
- Labels: 12px - 13px
- Line height: 1.5 minimum for readability

THUMB ZONES:
- Primary actions in bottom third
- Secondary actions in middle
- Info/read-only in top third

MODALS:
- Slide up from bottom (full screen)
- Handle bar at top for drag-to-close
- Or fade-in center (small confirmations)

Make it feel like a native iOS/Android app with web technologies - smooth, fast, and thumb-friendly.
```

---

## <a id="checklist"></a>5. Чек-лист качества промпта

### ✅ Проверка перед отправкой в Figma Make:

#### 1. КОНТЕКСТ (Context)
- [ ] Описано назначение приложения
- [ ] Указана целевая аудитория
- [ ] Объяснены бизнес-цели
- [ ] Определен масштаб проекта (MVP/Full)

#### 2. ФУНКЦИОНАЛЬНОСТЬ (Functionality)
- [ ] Перечислены все основные экраны
- [ ] Описаны ключевые пользовательские сценарии
- [ ] Указаны интерактивные элементы
- [ ] Определены состояния элементов (hover, active, disabled)

#### 3. ПЛАТФОРМА (Platform)
- [ ] Указано целевое устройство (desktop/mobile/both)
- [ ] Определены брейкпоинты для responsive
- [ ] Учтены особенности платформы (touch/mouse)
- [ ] Указаны технические ограничения

#### 4. СТИЛЬ (Style)
- [ ] Определен дизайн-стиль (Apple, Material, etc.)
- [ ] Указана цветовая палитра с hex-кодами
- [ ] Описана типографика (размеры, веса)
- [ ] Определены spacing и sizing
- [ ] Упомянуты shadows, borders, radiuses

#### 5. КОМПОНЕНТЫ (Components)
- [ ] Перечислены все UI-компоненты
- [ ] Описаны карточки, кнопки, формы
- [ ] Указаны навигационные элементы
- [ ] Определены data visualization элементы
- [ ] Описаны модальные окна и оверлеи

#### 6. ДОПОЛНИТЕЛЬНО (Optional but Recommended)
- [ ] Примеры реальных данных (mock data)
- [ ] Accessibility требования
- [ ] Анимации и transitions
- [ ] Error states и edge cases
- [ ] Loading states
- [ ] Empty states

---

## 📊 Сравнение качества промптов

### ❌ Плохой промпт:
```
Make an IT support form for a school
```
**Проблемы:** Нет контекста, стиля, деталей о полях формы, нет указаний по дизайну.

---

### ⚠️ Средний промпт:
```
Create an IT support request form with fields for name, problem description, 
and submit button. Use blue colors and make it mobile-friendly.
```
**Проблемы:** Минимальный контекст, нет деталей о стиле, не описаны все элементы.

---

### ✅ Отличный промпт:
```
Design an IT support request form for Spectrum International School staff.
Include: auto-filled requester info (name, position, phone), interactive 
problem checklist with 8 emoji-labeled options (computer, printer, internet, 
etc.), large description textarea, date/time picker for office visit, room 
number field, and blue info panel about processing time. Use Apple-inspired 
minimalist design with purple accent color (#8B5CF6), white cards on #F0F2F5 
background, soft shadows, and rounded corners. Make it mobile-responsive with 
large touch targets. Selected checkboxes should highlight in purple. Include 
Cancel (gray) and Submit (purple gradient) buttons at bottom.
```
**Преимущества:** Полный контекст, детальное описание всех элементов, точная цветовая схема, responsive требования, интерактивность.

---

## 🎯 Советы по оптимизации промпта

### 1. Используйте визуальный язык
❌ "Make a nice button"
✅ "Purple gradient button (from #8B5CF6 to #7C3AED) with white text, rounded-xl corners, shadow-lg, and hover:shadow-xl effect"

### 2. Ссылайтесь на известные паттерны
❌ "Add some charts"
✅ "Interactive bar chart similar to Recharts library: X-axis with department names, Y-axis with request counts, three grouped bars per department (Total/In Progress/Completed), CartesianGrid with strokeDasharray, hover tooltips"

### 3. Описывайте состояния
❌ "Add tabs"
✅ "Tab navigation with 5 options (All, Pending, Approved, Rejected, Completed). Active tab: blue underline and blue text. Inactive: gray text. Smooth sliding underline animation on change."

### 4. Используйте конкретные цвета
❌ "Use blue and purple colors"
✅ "Primary blue: #3B82F6, CEO dashboard purple gradient: from-purple-600 (#8B5CF6) to-purple-500 (#7C3AED), background: #F0F2F5"

### 5. Определяйте размеры и spacing
❌ "Make it spacious"
✅ "Card padding: p-4 md:p-6 (16px mobile, 24px desktop), section gaps: space-y-4 md:space-y-6, rounded corners: rounded-xl (12px)"

### 6. Укажите примеры данных
❌ "Show some requests"
✅ "Display 3 request cards: 1) 'Guest Invitation' - status: approved, date: Dec 10, approver: CEO; 2) 'Room Booking' - status: pending, date: Dec 12, approver: Deputy Director; 3) 'IT Support' - status: completed, date: Dec 13, approver: IT Specialist"

---

## 🔧 Инструменты для улучшения промпта

### Структура SCOPED:
- **S**ituation: Контекст и пользователи
- **C**omponents: Элементы интерфейса
- **O**bjectives: Цели и задачи
- **P**latform: Устройства и технологии
- **E**xperience: UX-паттерны и флоу
- **D**esign: Визуальный стиль

### Формула качественного промпта:
```
[Тип интерфейса] для [целевая аудитория] с целью [бизнес-задача].
Включает [список экранов/компонентов]. 
В стиле [дизайн-система] с [цветовая палитра].
Для платформы [desktop/mobile/both] с [особенности взаимодействия].
Интерактивность: [описание поведения].
```

---

## 📚 Дополнительные ресурсы

### Референсы для стиля Apple:
- Apple Human Interface Guidelines
- iOS Design Principles: Clarity, Deference, Depth
- SF Pro font characteristics
- iOS spacing system (8pt grid)

### Референсы для Kaspi-style mobile:
- Bottom navigation patterns
- Card-based layouts
- Quick actions accessibility
- Thumb-friendly zones

### Референсы для Facebook color scheme:
- Background: #F0F2F5
- Card: #FFFFFF
- Divider: #E4E6EB
- Text: #050505, #65676B

---

## 🎨 Цветовые палитры для разных разделов

### Главная страница:
```css
--gradient-welcome: linear-gradient(to right, #4F46E5, #60A5FA);
--card-background: #FFFFFF;
--text-primary: #111827;
--text-secondary: #6B7280;
```

### CEO Dashboard:
```css
--gradient-header: linear-gradient(to right, #8B5CF6, #7C3AED);
--chart-aho: #3B82F6;
--chart-accounting: #10B981;
--chart-hr: #F59E0B;
--chart-it: #8B5CF6;
--status-completed: #10B981;
--status-progress: #F59E0B;
--status-rejected: #EF4444;
```

### IT Support:
```css
--accent-primary: #8B5CF6;
--accent-light: #F3E8FF;
--border-default: #E5E7EB;
--border-active: #8B5CF6;
--info-bg: #DBEAFE;
--info-border: #3B82F6;
```

---

**Дата создания:** 14 декабря 2025  
**Версия:** 1.0  
**Для проекта:** Spectrum International School - Electronic Document Management Platform
