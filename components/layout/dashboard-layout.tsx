'use client';

import { useAuth } from '@/hooks/use-auth';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Home, Users, Calendar, Target, BookOpen, Briefcase, 
  MessageSquare, BarChart3, FileText, Bot, Settings, 
  LogOut, Menu, X, Bell, Search, User, Moon, Sun,
  ChevronDown, Building2, UserCheck, Clock, DollarSign
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface MenuItem {
  icon: any;
  label: string;
  href: string;
  badge?: number;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  userRole: 'employee' | 'manager' | 'hr' | 'recruiter';
}

const menuItems: Record<string, MenuItem[]> = {
  employee: [
    { icon: Home, label: 'Dashboard', href: '/dashboard/employee' },
    { icon: Calendar, label: 'Leave & Time', href: '/dashboard/employee/leave' },
    { icon: Target, label: 'Goals & Reviews', href: '/dashboard/employee/goals' },
    { icon: BookOpen, label: 'Learning', href: '/dashboard/employee/learning' },
    { icon: MessageSquare, label: 'Feedback', href: '/dashboard/employee/feedback' },
    { icon: Clock, label: 'Attendance', href: '/dashboard/employee/attendance' },
    { icon: Users, label: 'Employee Directory', href: '/dashboard/employee/directory' },
    { icon: DollarSign, label: 'Payslips', href: '/payroll/payslips' },
    { icon: Bot, label: 'AI Assistant', href: '/dashboard/employee/ai-assistant' },
  ],
  manager: [
    { icon: Home, label: 'Dashboard', href: '/dashboard/manager' },
    { icon: User, label: 'My Profile', href: '/dashboard/manager/profile' },
    { icon: Users, label: 'Team Overview', href: '/dashboard/manager/team' },
    { icon: Users, label: 'My Team', href: '/dashboard/manager/my-team' },
    { icon: Calendar, label: 'Leave Approvals', href: '/dashboard/manager/approvals', badge: 3 },
    { icon: Target, label: 'Performance', href: '/dashboard/manager/performance' },
    { icon: MessageSquare, label: 'Team Feedback', href: '/dashboard/manager/feedback' },
    { icon: Clock, label: 'Attendance', href: '/dashboard/manager/attendance' },
    { icon: Users, label: 'Employee Directory', href: '/dashboard/manager/directory' },
    { icon: Target, label: 'Goals', href: '/dashboard/manager/goals' },
    { icon: DollarSign, label: 'Payroll', href: '/payroll' },
    { icon: Bot, label: 'AI Summaries', href: '/dashboard/manager/ai-summaries' },
    { icon: Bot, label: 'AI Assistant', href: '/dashboard/manager/ai-assistant' },
  ],
  hr: [
    { icon: Home, label: 'Dashboard', href: '/dashboard/hr' },
    { icon: User, label: 'My Profile', href: '/dashboard/hr/profile' },
    { icon: Briefcase, label: 'Job Postings', href: '/dashboard/hr/job-postings' },
    { icon: Users, label: 'Candidates', href: '/dashboard/hr/candidates' },
    { icon: Calendar, label: 'Interviews', href: '/dashboard/hr/interviews' },
    { icon: Briefcase, label: 'Recruitment', href: '/dashboard/hr/recruitment' },
    { icon: FileText, label: 'Policies & Compliance', href: '/dashboard/hr/policies-compliance' },
    { icon: BarChart3, label: 'Workforce Analytics', href: '/dashboard/hr/workforce-analytics' },
    { icon: FileText, label: 'Reports Builder', href: '/dashboard/hr/reports-builder' },
    { icon: FileText, label: 'Document Center', href: '/dashboard/hr/document-center' },
    { icon: UserCheck, label: 'Role Management', href: '/dashboard/hr/role-management' },
    { icon: DollarSign, label: 'Payroll', href: '/payroll' },
    { icon: Settings, label: 'Workflows', href: '/dashboard/hr/workflows' },
    { icon: Settings, label: 'System Settings', href: '/dashboard/hr/settings' },
    { icon: Bot, label: 'AI Tools', href: '/dashboard/hr/ai-tools' },
  ],
  recruiter: [
    { icon: Home, label: 'Dashboard', href: '/dashboard/recruiter' },
    { icon: Briefcase, label: 'Job Postings', href: '/dashboard/recruiter/jobs' },
    { icon: Users, label: 'Candidates', href: '/dashboard/recruiter/candidates' },
    { icon: Calendar, label: 'Interviews', href: '/dashboard/recruiter/interviews', badge: 2 },
    { icon: BarChart3, label: 'Hiring Analytics', href: '/dashboard/recruiter/analytics' },
    { icon: Bot, label: 'AI Matching', href: '/dashboard/recruiter/ai-matching' },
  ]
};

export function DashboardLayout({ children, userRole }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  
  const currentMenuItems = menuItems[userRole] || [];
  
  const currentUser = user || {
    name: 'User',
    role: 'Employee',
    avatar: 'U'
  };

  const displayUser = {
    name: user ? `${user.first_name} ${user.last_name}` : currentUser.name,
    role: user?.position || currentUser.role,
    avatar: user ? `${user.first_name?.[0] || ''}${user.last_name?.[0] || ''}` : currentUser.avatar
  };

  const handleLogout = () => {
    signOut();
    router.push('/');
  };

  const handleProfileClick = () => {
    const profileRoutes = {
      employee: '/dashboard/employee/profile',
      manager: '/dashboard/manager/profile', 
      hr: '/dashboard/hr/profile'
    };
    router.push(profileRoutes[userRole]);
  };

  const handlePreferencesClick = () => {
    toast.info('Preferences panel coming soon');
  };

  const handleNotificationClick = () => {
    toast.info('You have 3 new notifications');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const query = formData.get('search') as string;
    if (query.trim()) {
      toast.success(`Searching for: ${query}`);
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900 dark:text-white">HRMS 2030</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{userRole} Portal</p>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {currentMenuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                  pathname === item.href
                    ? "bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                )}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.label}
                {item.badge && (
                  <Badge variant="destructive" className="ml-auto text-xs">
                    {item.badge}
                  </Badge>
                )}
              </Link>
            ))}
          </nav>

          {/* User Profile Section */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-700">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="w-full justify-start p-3 h-auto">
                  <Avatar className="w-8 h-8 mr-3">
                    <AvatarImage src="" alt={displayUser.name} />
                    <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white text-sm">
                      {displayUser.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{displayUser.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{displayUser.role}</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={handleProfileClick}>
                  <User className="w-4 h-4 mr-2" />
                  Profile Settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handlePreferencesClick}>
                  <Settings className="w-4 h-4 mr-2" />
                  Preferences
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Top Header */}
        <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-40">
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <Menu className="w-5 h-5" />
              </button>
              
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <form onSubmit={handleSearchSubmit}>
                  <Input
                    name="search"
                    placeholder="Search employees, policies, documents..."
                    className="w-80 pl-10"
                  />
                </form>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
              
              <Button 
                variant="ghost" 
                size="sm" 
                className="p-2 relative"
                onClick={handleNotificationClick}
              >
                <Bell className="w-4 h-4" />
                <Badge variant="destructive" className="absolute -top-1 -right-1 w-5 h-5 text-xs p-0 flex items-center justify-center">
                  3
                </Badge>
              </Button>
              
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600 dark:text-slate-300">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}