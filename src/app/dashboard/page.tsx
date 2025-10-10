"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  GraduationCap,
  Users,
  Calendar,
  BarChart3,
  LogOut,
  User,
  BookOpen,
  ClipboardList,
  Settings,
  Bell,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

interface DashboardModule {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: string;
}

function DashboardContent() {
  const router = useRouter();
  const [userName, setUserName] = useState<string>("Staff Member");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading user data
    setTimeout(() => {
      setUserName("John Smith"); // This would come from API
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/portal" });
  };

  const modules: DashboardModule[] = [
    {
      title: "Students",
      description: "Manage student records, enrollment, and academic progress",
      icon: <Users className="h-8 w-8" />,
      href: "/students",
      color: "text-blue-600",
    },
    {
      title: "Teachers",
      description: "Faculty management, schedules, and performance tracking",
      icon: <User className="h-8 w-8" />,
      href: "/teachers",
      color: "text-green-600",
    },
    {
      title: "Attendance",
      description: "Track student and staff attendance records",
      icon: <Calendar className="h-8 w-8" />,
      href: "/attendance",
      color: "text-purple-600",
    },
    {
      title: "Reports",
      description: "Generate comprehensive reports and analytics",
      icon: <BarChart3 className="h-8 w-8" />,
      href: "/reports",
      color: "text-orange-600",
    },
    {
      title: "Courses",
      description: "Manage curriculum, subjects, and course materials",
      icon: <BookOpen className="h-8 w-8" />,
      href: "/courses",
      color: "text-indigo-600",
    },
    {
      title: "Examinations",
      description: "Schedule and manage exams, grades, and results",
      icon: <ClipboardList className="h-8 w-8" />,
      href: "/examinations",
      color: "text-red-600",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
            <GraduationCap className="h-8 w-8 text-primary-foreground animate-pulse" />
          </div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <motion.header
        className="bg-card/50 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-xl font-bold font-poppins text-foreground">
                    EduManage Pro
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    School Management System
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Settings className="h-5 w-5" />
              </Button>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">
                    Welcome, {userName}
                  </p>
                  <p className="text-xs text-muted-foreground">Staff Member</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="rounded-xl"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <motion.div
          className="mb-8"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-3xl font-bold font-poppins text-foreground mb-2">
            Dashboard
          </h2>
          <p className="text-muted-foreground">
            Manage your school operations efficiently
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {modules.map((module, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover="hover"
              className="group cursor-pointer"
              onClick={() => router.push(module.href)}
            >
              <Card className="h-full rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm group-hover:bg-card/80">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`p-3 rounded-xl bg-muted/50 ${module.color}`}
                    >
                      {module.icon}
                    </div>
                    <div className="text-right">
                      <div className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-xl font-semibold font-poppins text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {module.title}
                  </CardTitle>
                  <p className="text-muted-foreground leading-relaxed">
                    {module.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[
            {
              title: "Total Students",
              value: "1,247",
              icon: <Users className="h-6 w-6" />,
              color: "text-blue-600",
            },
            {
              title: "Active Teachers",
              value: "89",
              icon: <User className="h-6 w-6" />,
              color: "text-green-600",
            },
            {
              title: "Courses Offered",
              value: "156",
              icon: <BookOpen className="h-6 w-6" />,
              color: "text-purple-600",
            },
            {
              title: "Attendance Rate",
              value: "94.2%",
              icon: <Calendar className="h-6 w-6" />,
              color: "text-orange-600",
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold font-poppins text-foreground">
                        {stat.value}
                      </p>
                    </div>
                    <div className={`p-3 rounded-xl bg-muted/50 ${stat.color}`}>
                      {stat.icon}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return <DashboardContent />;
}
