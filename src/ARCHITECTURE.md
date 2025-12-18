# 🏗️ Архитектура платформы Spectrum International School

## Визуальная схема компонентов и потоков данных

---

## 📐 Общая архитектура

```
┌─────────────────────────────────────────────────────────┐
│                    SPECTRUM PLATFORM                     │
│                  (React + TypeScript)                    │
└─────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Frontend   │    │   Context    │    │    Utils     │
│  Components  │◄───┤   Providers  │───►│   Services   │
└──────────────┘    └──────────────┘    └──────────────┘
        │                   │                   │
        │                   │                   │
        ▼                   ▼                   ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│     UI       │    │  LocalStorage│    │   MockData   │
│   Library    │    │   (State)    │    │  (Backend)   │
└──────────────┘    └──────────────┘    └──────────────┘
```

---

## 🎯 Компонентная структура

```
App.tsx (Root)
│
├── LanguageProvider (Context)
│   │
│   ├── Header
│   │   ├── Logo
│   │   ├── NotificationBell (+ Badge)
│   │   └── UserAvatar
│   │
│   ├── Main Content Area
│   │   │
│   │   ├── [Route: home]
│   │   │   └── HomePage
│   │   │       ├── WelcomeBanner
│   │   │       ├── CEOStatisticsButton (if CEO)
│   │   │       ├── QuickStats (3 cards)
│   │   │       ├── QuickActions (2 buttons)
│   │   │       └── RecentActivity (3 notifications)
│   │   │
│   │   ├── [Route: dashboard] (CEO only)
│   │   │   └── CEODashboard
│   │   │       ├── PeriodSwitcher (Day/Week/Month/Year)
│   │   │       ├── OverallStats (3 KPI cards)
│   │   │       ├── DepartmentCards (4 cards)
│   │   │       │   ├── АХО (Blue)
│   │   │       │   ├── Бухгалтерия (Green)
│   │   │       │   ├── HR (Orange)
│   │   │       │   └── IT (Purple)
│   │   │       ├── PieChart (Status distribution)
│   │   │       └── ProgressCircle (Completion rate)
│   │   │
│   │   ├── [Route: new]
│   │   │   └── NewRequestPage
│   │   │       └── RequestTypeGrid (13 types)
│   │   │
│   │   ├── [Route: my-requests]
│   │   │   └── MyRequestsPage
│   │   │       ├── FilterTabs (5 statuses)
│   │   │       └── RequestCards (list)
│   │   │
│   │   ├── [Route: profile]
│   │   │   └── ProfilePage
│   │   │       ├── UserInfo (editable)
│   │   │       ├── LanguageSwitcher
│   │   │       └── PasswordChange
│   │   │
│   │   └── [Route: admin] (CEO only)
│   │       └── SuperAdminPage
│   │           └── UserManagement
│   │
│   ├── Form Modals (when selectedForm)
│   │   ├── InviteGuestForm
│   │   ├── RoomRequestForm
│   │   ├── MaintenanceForm
│   │   ├── HRLeaveForm
│   │   ├── SalaryReferenceForm
│   │   ├── AdvanceForm
│   │   ├── PurchaseForm
│   │   ├── ServiceForm
│   │   ├── ContractForm
│   │   ├── TimeOffForm
│   │   ├── SuppliesForm
│   │   └── ITSupportForm ★
│   │
│   ├── Detail Modal (when selectedRequest)
│   │   └── RequestDetailPage
│   │       ├── RequestInfo
│   │       ├── RequestDetails
│   │       ├── ApprovalTimeline
│   │       ├── RouteGraph
│   │       └── ActionButtons
│   │
│   └── Navigation (Bottom)
│       ├── Home Tab
│       ├── New Tab
│       ├── Requests Tab (+ badge)
│       └── Profile Tab
│
└── Notification Panel (slide-in)
    └── NotificationList
        └── NotificationItem (clickable)
```

---

## 🔄 Потоки данных

### 1. Аутентификация
```
User Input
    │
    ▼
LoginPage
    │
    ├─► testAccounts (check)
    │       │
    │       ├─ Match ✅
    │       │   └─► setUserData() → setIsLoggedIn(true)
    │       │
    │       └─ No match ❌
    │           └─► localStorage (check)
    │                   │
    │                   ├─ Match ✅
    │                   │   └─► setUserData() → setIsLoggedIn(true)
    │                   │
    │                   └─ No match ❌
    │                       └─► Show error
    │
    ▼
App (isLoggedIn = true)
    │
    └─► Render HomePage
```

### 2. Создание заявки
```
User
    │
    ▼
HomePage → Click "Create Request"
    │
    ▼
NewRequestPage → Select type (e.g., "IT Support")
    │
    ▼
ITSupportForm
    │
    ├─► Auto-fill user data (from userData)
    │
    ├─► User fills form
    │   ├─ Select problems (checkboxes)
    │   ├─ Write description
    │   ├─ Set date/time
    │   └─ Enter room number
    │
    ├─► Validate
    │   ├─ At least 1 problem? ✅
    │   ├─ Description filled? ✅
    │   ├─ Date/time set? ✅
    │   └─ Room number? ✅
    │
    ▼
handleSubmitRequest()
    │
    ├─► Get first approver
    │   └─ getFirstApprover("IT Поддержка")
    │       └─► Returns: IT Специалист
    │
    ├─► Create new Request object
    │   ├─ id: timestamp
    │   ├─ type: "IT Поддержка"
    │   ├─ status: "pending"
    │   ├─ details: form data
    │   └─ approvalHistory: [submitted, received]
    │
    ├─► Add to requests array
    │   └─ setRequests([newRequest, ...requests])
    │
    ├─► Create notification
    │   └─ setAllNotifications([newNotification, ...])
    │
    └─► Navigate to MyRequestsPage
```

### 3. CEO просматривает статистику
```
CEO User
    │
    ▼
HomePage → See "📊 Статистика и отчёты" button
    │
    ▼
Click button
    │
    ▼
handleViewStatistics()
    │
    └─► setCurrentPage('dashboard')
    │
    ▼
CEODashboard renders
    │
    ├─► Get requests from props
    │
    ├─► Filter by period (useMemo)
    │   ├─ period = 'month'
    │   └─► filteredRequests
    │
    ├─► Calculate department stats (useMemo)
    │   ├─ АХО: filter by types ['АХО', 'Запросить кабинет', 'Канцтовары']
    │   ├─ Бухгалтерия: filter by types ['Аванс', 'Справка о зарплате', 'Оплата за товар']
    │   ├─ HR: filter by types ['Отпуск', 'Договор ГПХ', 'Отгул']
    │   └─ IT: filter by types ['IT-поддержка']
    │       │
    │       └─► For each department:
    │           ├─ total: count all
    │           ├─ inProgress: count pending + approved
    │           └─ completed: count completed
    │
    ├─► Calculate overall stats (useMemo)
    │   ├─ completed: count
    │   ├─ rejected: count
    │   └─ inProgress: count
    │       │
    │       └─► [
    │           { name: 'Завершено', value: X, color: green },
    │           { name: 'В работе', value: Y, color: orange },
    │           { name: 'Отклонено', value: Z, color: red }
    │         ]
    │
    └─► Render charts
        ├─ Bar charts (4 departments)
        ├─ Pie chart (overall)
        └─ Progress circle
    │
    ▼
User changes period
    │
    ▼
setPeriod('week')
    │
    └─► useMemo recalculates
        │
        └─► Charts re-render with new data
```

### 4. Обработка заявки (Approver)
```
Approver (e.g., IT Specialist)
    │
    ▼
MyRequestsPage → See incoming requests
    │
    ▼
Click on request
    │
    ▼
RequestDetailPage
    │
    ├─► Show request info
    │
    ├─► Show approval timeline
    │   └─ Visual graph with current stage highlighted
    │
    └─► Show action buttons (if has permission)
        ├─ Approve
        ├─ Reject
        └─ Complete
    │
    ▼
User clicks "Complete" + adds comment
    │
    ▼
handleRequestAction(requestId, 'completed', comment)
    │
    ├─► Find request in array
    │
    ├─► Create new approval step
    │   ├─ timestamp: now
    │   ├─ action: 'completed'
    │   ├─ performedBy: IT Специалист
    │   └─ comment: "Проблема решена..."
    │
    ├─► Check if there's next approver
    │   └─ getNextApprover(requestType, currentPosition)
    │       │
    │       ├─ If exists → status: 'pending'
    │       │   └─► Add "received" step for next approver
    │       │
    │       └─ If not exists → status: 'completed'
    │
    ├─► Update request in array
    │   └─ setRequests(requests.map(r => 
    │       r.id === requestId ? updatedRequest : r
    │     ))
    │
    └─► Create notification for initiator
        └─ setAllNotifications([
            {
              type: 'completed',
              title: 'Заявка "IT Поддержка" выполнена',
              description: 'IT Специалист выполнил вашу заявку',
              requestId: requestId
            },
            ...
          ])
    │
    ▼
Request updated → User receives notification
```

### 5. Уведомления
```
Notification created
    │
    ▼
allNotifications array updated
    │
    ├─► Header bell badge updates
    │   └─ Count unread: allNotifications.filter(n => !n.read).length
    │
    ├─► HomePage recent activity updates
    │   └─ Show latest 3 notifications
    │
    └─► Notification panel available
        └─ Click bell → panel slides in from right
    │
    ▼
User clicks notification
    │
    ├─► Mark as read
    │   └─ setAllNotifications(allNotifications.map(n => 
    │       n.id === clickedId ? {...n, read: true} : n
    │     ))
    │
    └─► Navigate to related request
        ├─ Find request by requestId
        └─ setSelectedRequest(request) → Open details
```

---

## 🗂️ State Management

### App-level State (in App.tsx)
```typescript
// User & Auth
const [isLoggedIn, setIsLoggedIn] = useState(false)
const [userData, setUserData] = useState<UserData | null>(null)

// Navigation
const [currentPage, setCurrentPage] = useState('home')
const [selectedForm, setSelectedForm] = useState<string | null>(null)
const [selectedRequest, setSelectedRequest] = useState<Request | null>(null)

// Data
const [requests, setRequests] = useState<Request[]>(mockRequests)
const [allNotifications, setAllNotifications] = useState<Notification[]>([...])

// UI
const [showNotificationPanel, setShowNotificationPanel] = useState(false)
const [requestFilter, setRequestFilter] = useState('all')
```

### Context State (LanguageContext)
```typescript
const [language, setLanguage] = useState('ru')
const translations = {
  ru: {...},
  kz: {...},
  en: {...}
}
```

### Local Component State
```typescript
// CEODashboard
const [period, setPeriod] = useState<Period>('month')

// ITSupportForm
const [selectedProblems, setSelectedProblems] = useState<string[]>([])
const [description, setDescription] = useState('')
const [visitDate, setVisitDate] = useState('')
const [visitTime, setVisitTime] = useState('')
const [roomNumber, setRoomNumber] = useState('')

// MyRequestsPage
const [activeFilter, setActiveFilter] = useState('all')
```

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                      User Actions                        │
└─────────────────┬───────────────────────────────────────┘
                  │
     ┌────────────┼────────────┐
     │            │            │
     ▼            ▼            ▼
┌─────────┐  ┌─────────┐  ┌─────────┐
│  Login  │  │ Create  │  │ Approve │
│         │  │ Request │  │ Request │
└────┬────┘  └────┬────┘  └────┬────┘
     │            │            │
     ▼            ▼            ▼
┌──────────────────────────────────┐
│         State Updates             │
│  (useState, setters)             │
└──────────────┬───────────────────┘
               │
     ┌─────────┼─────────┐
     │         │         │
     ▼         ▼         ▼
┌─────────┐ ┌─────┐ ┌──────────┐
│userData │ │reqs │ │notifs    │
└────┬────┘ └──┬──┘ └────┬─────┘
     │         │         │
     └─────────┼─────────┘
               │
               ▼
┌──────────────────────────────────┐
│       Component Re-renders        │
└──────────────┬───────────────────┘
               │
     ┌─────────┼─────────┐
     │         │         │
     ▼         ▼         ▼
┌─────────┐ ┌─────┐ ┌──────────┐
│HomePage │ │CEODb│ │ReqDetail │
└─────────┘ └─────┘ └──────────┘
               │
               ▼
┌──────────────────────────────────┐
│         UI Updates                │
│  (visible to user)               │
└──────────────────────────────────┘
```

---

## 🎨 Styling Architecture

```
globals.css (CSS Variables)
    │
    ├─► :root
    │   ├─ --spectrum-bg: #F0F2F5
    │   ├─ --spectrum-card: #FFFFFF
    │   ├─ --spectrum-primary: #3B82F6
    │   ├─ --spectrum-ceo: #8B5CF6
    │   └─ ... (all colors)
    │
    ├─► Tailwind @theme
    │   └─ Maps CSS vars to Tailwind classes
    │
    └─► Components
        │
        ├─► Use Tailwind utility classes
        │   ├─ bg-[#F0F2F5] → Background
        │   ├─ rounded-xl → Border radius
        │   ├─ shadow-lg → Box shadow
        │   └─ space-y-4 → Spacing
        │
        └─► Responsive modifiers
            ├─ md: → Tablet+
            ├─ lg: → Desktop+
            └─ hover: → Hover states
```

---

## 🔐 Permission System

```
User Role
    │
    ├─► CEO (ceo@spectrum.edu.kz)
    │   ├─ Can view: Statistics Dashboard
    │   ├─ Can create: All request types
    │   ├─ Can approve: All requests
    │   └─ Can access: Admin panel
    │
    ├─► IT Specialist (it@spectrum.edu.kz)
    │   ├─ Can view: IT support requests
    │   ├─ Can approve: IT support requests
    │   └─ Receives: IT-related notifications
    │
    ├─► HR Manager (hr.int@spectrum.edu.kz)
    │   ├─ Can view: HR requests
    │   ├─ Can approve: Vacation, time-off
    │   └─ Can complete: Vacation paperwork
    │
    ├─► Accountant (accountant@spectrum.edu.kz)
    │   ├─ Can view: Financial requests
    │   ├─ Can approve: Advance, salary certs
    │   └─ Can mark: Payments as completed
    │
    └─► Regular Employee (all others)
        ├─ Can create: All request types
        ├─ Can view: Own requests only
        └─ Cannot approve: Any requests
```

### Permission Check Flow
```
Action attempted
    │
    ▼
Check user role (userData.position)
    │
    ├─► Match required role? ✅
    │   └─► Allow action
    │       └─► Show action buttons
    │
    └─► No match ❌
        └─► Hide action buttons
            └─► Show read-only view
```

---

## 🌐 Internationalization (i18n)

```
LanguageContext
    │
    ├─► State: language ('ru' | 'kz' | 'en')
    │
    ├─► Translations object
    │   ├─ ru: { home: {...}, requests: {...}, ... }
    │   ├─ kz: { home: {...}, requests: {...}, ... }
    │   └─ en: { home: {...}, requests: {...}, ... }
    │
    └─► t() function
        │
        └─► Usage: t('home.welcome')
            │
            ├─ language = 'ru' → "Добро пожаловать!"
            ├─ language = 'kz' → "Қош келдіңіз!"
            └─ language = 'en' → "Welcome!"
```

### Translation Keys Structure
```
translations = {
  home: {
    welcome: "...",
    description: "...",
    quickActions: "...",
    totalRequests: "...",
  },
  requests: {
    create: "...",
    myRequests: "...",
    status: {
      pending: "...",
      approved: "...",
      rejected: "...",
      completed: "..."
    }
  },
  common: {
    submit: "...",
    cancel: "...",
    back: "...",
  }
}
```

---

## 📱 Responsive Behavior

```
Screen Size Detection
    │
    ├─► < 768px (Mobile)
    │   │
    │   ├─► Layout: Single column
    │   ├─► Navigation: Bottom tabs (4)
    │   ├─► Cards: Full width
    │   ├─► Modals: Full screen
    │   ├─► Charts: Simplified
    │   └─► Spacing: Smaller (p-4, gap-2)
    │
    └─► ≥ 768px (Desktop)
        │
        ├─► Layout: Multi-column grid
        ├─► Navigation: Could be side panel
        ├─► Cards: Fixed width
        ├─► Modals: Center dialog
        ├─► Charts: Full detail
        └─► Spacing: Larger (p-6, gap-4)
```

### Tailwind Responsive Classes
```tsx
// Example from HomePage
<div className="space-y-4 md:space-y-6">
  {/* Mobile: 16px gap, Desktop: 24px gap */}
</div>

<div className="p-4 md:p-6">
  {/* Mobile: 16px padding, Desktop: 24px padding */}
</div>

<div className="text-sm md:text-base">
  {/* Mobile: 14px text, Desktop: 16px text */}
</div>

<div className="grid grid-cols-1 md:grid-cols-2">
  {/* Mobile: 1 column, Desktop: 2 columns */}
</div>
```

---

## 🔔 Notification System

```
Notification Creation
    │
    ├─► On request submit
    │   └─► Type: 'pending'
    │       Title: "Заявка на [type] на рассмотрении"
    │       Description: "Передана: [approver]"
    │
    ├─► On request approve
    │   └─► Type: 'approved'
    │       Title: "Заявка [type] одобрена"
    │       Description: "[approver] одобрил заявку"
    │
    ├─► On request reject
    │   └─► Type: 'rejected'
    │       Title: "Заявка [type] отклонена"
    │       Description: "[approver] отклонил заявку"
    │
    └─► On request complete
        └─► Type: 'completed'
            Title: "Заявка [type] выполнена"
            Description: "[approver] выполнил заявку"
    │
    ▼
Add to allNotifications array
    │
    ├─► unshift (add to start)
    │
    └─► Properties:
        ├─ id: unique number
        ├─ type: 'pending' | 'approved' | 'rejected' | 'completed'
        ├─ title: string
        ├─ description: string
        ├─ time: "X минут назад"
        ├─ requestId: string (link to request)
        └─ read: boolean (false by default)
    │
    ▼
Visible in multiple places:
    │
    ├─► Header bell badge
    │   └─ Count: allNotifications.filter(n => !n.read).length
    │
    ├─► HomePage recent activity
    │   └─ Show: allNotifications.slice(0, 3)
    │
    └─► Notification panel (slide-in)
        └─ Show: all allNotifications
            │
            └─► Click notification:
                ├─ Mark as read
                └─ Navigate to request
```

---

## 📊 Charts & Visualization

```
CEODashboard
    │
    ├─► Data Processing (useMemo)
    │   │
    │   ├─► Filter by period
    │   │   └─► filteredRequests
    │   │
    │   ├─► Calculate department stats
    │   │   └─► departmentStats[]
    │   │
    │   └─► Calculate overall stats
    │       └─► overallStats[]
    │
    └─► Render Charts
        │
        ├─► Bar Charts (4 departments)
        │   │
        │   └─► Using Recharts library
        │       ├─ <BarChart data={[dept]}>
        │       ├─ <CartesianGrid />
        │       ├─ <XAxis />
        │       ├─ <YAxis />
        │       ├─ <Tooltip />
        │       └─ <Bar dataKey="total" />
        │           <Bar dataKey="inProgress" />
        │           <Bar dataKey="completed" />
        │
        ├─► Pie Chart (overall)
        │   │
        │   └─► Using Recharts library
        │       ├─ <PieChart>
        │       ├─ <Pie data={overallStats}>
        │       ├─ <Cell fill={color} />
        │       └─ <Tooltip />
        │
        └─► Progress Circle (custom SVG)
            │
            └─► SVG circle with:
                ├─ Background circle (gray)
                ├─ Progress circle (green)
                │   └─ strokeDasharray calculation
                │       strokeDashoffset based on %
                └─ Center text: percentage
```

---

## 🔄 Request Lifecycle

```
1. CREATED (Submitted by user)
   ├─ Status: 'pending'
   ├─ ApprovalHistory:
   │  ├─ [submitted] by Инициатор
   │  └─ [received] by First Approver
   └─ Notification: "На рассмотрении"
       │
       ▼
2. IN REVIEW (Received by approver)
   ├─ Approver views in MyRequestsPage
   ├─ Opens RequestDetailPage
   └─ Sees action buttons
       │
       ├─► APPROVE ✅
       │   ├─ Add [approved] step
       │   ├─ Check next approver
       │   │  ├─ Exists → Add [received] step
       │   │  │          Set status: 'pending'
       │   │  │          Notification: "Передана далее"
       │   │  │              │
       │   │  │              └─► Back to step 2 (new approver)
       │   │  │
       │   │  └─ Not exists → Set status: 'completed'
       │   │                  Notification: "Одобрена"
       │   │                      │
       │   │                      └─► Go to step 4
       │   │
       │   └─► REJECT ❌
       │       ├─ Add [rejected] step
       │       ├─ Set status: 'rejected'
       │       └─ Notification: "Отклонена"
       │           │
       │           └─► Go to step 5
       │
       └─► COMPLETE 🎉
           ├─ Add [completed] step
           ├─ Set status: 'completed'
           └─ Notification: "Выполнена"
               │
               └─► Go to step 4
       │
       ▼
3. APPROVED (Multiple levels)
   ├─ Each approver:
   │  ├─ Receives notification
   │  ├─ Reviews request
   │  └─ Approves or Rejects
   │      │
   │      └─► Loop until final approver
   │
   └─► Last approver completes
       │
       └─► Go to step 4
       │
       ▼
4. COMPLETED ✅
   ├─ Status: 'completed'
   ├─ All approval steps done
   ├─ Final notification sent
   └─ Visible in statistics
       │
       ▼
5. REJECTED ❌
   ├─ Status: 'rejected'
   ├─ Stopped at rejection step
   ├─ Rejection notification sent
   └─ Not counted as completed
```

---

## 🎯 Performance Optimizations

```
React Optimizations
    │
    ├─► useMemo (expensive calculations)
    │   ├─ filteredRequests (CEODashboard)
    │   ├─ departmentStats (CEODashboard)
    │   └─ overallStats (CEODashboard)
    │
    ├─► useCallback (function stability)
    │   ├─ handleSubmit callbacks
    │   ├─ handleClick callbacks
    │   └─ Event handlers
    │
    └─► Conditional rendering
        ├─ {isCEO && <StatisticsButton />}
        ├─ {selectedForm && <FormModal />}
        └─ {currentPage === 'home' && <HomePage />}

Data Optimizations
    │
    ├─► Filter early
    │   └─ getVisibleRequests(requests, userData)
    │       Filters before passing to components
    │
    ├─► Slice large arrays
    │   └─ recentNotifications.slice(0, 3)
    │       Only show what's needed
    │
    └─► LocalStorage caching
        └─ Save userData, language preference
            Load on mount (fast)

Rendering Optimizations
    │
    ├─► Lazy loading (future)
    │   ├─ Code splitting by route
    │   └─ Dynamic imports for heavy components
    │
    ├─► Virtualization (future)
    │   └─ For long lists (requests, notifications)
    │
    └─► Image optimization (future)
        ├─ Lazy load images
        ├─ Responsive images
        └─ WebP format
```

---

## 🧪 Testing Strategy

```
Unit Tests (future)
    │
    ├─► Components
    │   ├─ HomePage renders correctly
    │   ├─ CEODashboard calculates stats
    │   └─ ITSupportForm validates input
    │
    ├─► Utils
    │   ├─ getFirstApprover returns correct approver
    │   ├─ getNextApprover follows route
    │   └─ getVisibleRequests filters correctly
    │
    └─► Context
        └─ LanguageContext switches languages

Integration Tests (future)
    │
    ├─► User flows
    │   ├─ Login → Create Request → Submit
    │   ├─ View Request → Approve → Complete
    │   └─ CEO → View Statistics → Filter Period
    │
    └─► Data flow
        ├─ Request creation updates state
        ├─ Approval updates request & notifications
        └─ Language change updates all text

E2E Tests (future)
    │
    ├─► Critical paths
    │   ├─ CEO can view statistics
    │   ├─ User can create IT support request
    │   └─ IT specialist can complete request
    │
    └─► Cross-browser
        ├─ Chrome, Safari, Firefox
        └─ iOS Safari, Chrome Mobile
```

---

## 🔮 Future Enhancements

```
Backend Integration
    │
    ├─► REST API
    │   ├─ POST /api/requests (create)
    │   ├─ GET /api/requests (list)
    │   ├─ PUT /api/requests/:id (update)
    │   └─ DELETE /api/requests/:id (delete)
    │
    ├─► WebSocket (real-time)
    │   └─ Push notifications
    │       ├─ New request assigned
    │       ├─ Request approved/rejected
    │       └─ Request completed
    │
    └─► Database
        ├─ Users table
        ├─ Requests table
        ├─ Approvals table
        └─ Notifications table

Advanced Features
    │
    ├─► Search & Filter
    │   ├─ Full-text search
    │   ├─ Advanced filters
    │   └─ Saved filters
    │
    ├─► File Attachments
    │   ├─ Upload documents
    │   ├─ Image previews
    │   └─ Cloud storage
    │
    ├─► Comments System
    │   ├─ Thread comments
    │   ├─ @mentions
    │   └─ Rich text editor
    │
    ├─► Analytics Dashboard
    │   ├─ AI insights
    │   ├─ Predictive analytics
    │   └─ Export reports (PDF/Excel)
    │
    └─► Mobile Apps
        ├─ iOS (Swift/SwiftUI)
        ├─ Android (Kotlin)
        └─ React Native (shared codebase)

UX Improvements
    │
    ├─► Dark Mode
    │   └─ Toggle in profile
    │
    ├─► Keyboard Shortcuts
    │   ├─ Ctrl+N: New request
    │   ├─ Ctrl+/: Search
    │   └─ Esc: Close modal
    │
    ├─► Drag & Drop
    │   ├─ File uploads
    │   └─ Reorder priorities
    │
    └─► Offline Mode (PWA)
        ├─ Service Worker
        ├─ Cache requests
        └─ Sync when online
```

---

## 📚 Technology Stack

```
Frontend
    │
    ├─► React 18
    │   └─ Component-based UI
    │
    ├─► TypeScript
    │   └─ Type safety
    │
    ├─► Tailwind CSS 4.0
    │   └─ Utility-first styling
    │
    └─► Recharts
        └─ Data visualization

State Management
    │
    ├─► React useState
    │   └─ Local state
    │
    ├─► React Context
    │   └─ Global state (language)
    │
    └─► LocalStorage
        └─ Persistence

Libraries
    │
    ├─► lucide-react
    │   └─ Icons
    │
    ├─► date-fns (future)
    │   └─ Date formatting
    │
    └─► sonner (future)
        └─ Toast notifications

Development
    │
    ├─► Vite (build tool)
    │
    ├─► ESLint (linting)
    │
    └─ Prettier (formatting)
```

---

## 🎉 Summary

**Платформа полностью архитектурно продумана:**

✅ **Компонентная структура** - Модульная, расширяемая
✅ **Потоки данных** - Однонаправленные, предсказуемые
✅ **State management** - Простой, но эффективный
✅ **Styling** - CSS Variables + Tailwind
✅ **Permissions** - Role-based access control
✅ **i18n** - 3 языка из коробки
✅ **Responsive** - Mobile-first подход
✅ **Notifications** - Real-time система
✅ **Charts** - Интерактивная визуализация
✅ **Performance** - Оптимизирована

**Готова к масштабированию и развитию! 🚀**

---

**Дата:** 14 декабря 2025  
**Версия:** 1.0  
**Для:** Spectrum International School
