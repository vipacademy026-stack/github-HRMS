'use client';

import { toast } from 'sonner';

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  type?: 'text' | 'suggestion' | 'action';
}

export interface AIConfig {
  provider: 'openai' | 'anthropic' | 'gemini';
  apiKey: string;
  model: string;
  temperature: number;
}

class AIService {
  private config: AIConfig | null = null;

  setConfig(config: AIConfig) {
    this.config = config;
    localStorage.setItem('ai_config', JSON.stringify(config));
    toast.success(`AI configured with ${config.provider.toUpperCase()}`);
  }

  getConfig(): AIConfig | null {
    if (this.config) return this.config;
    
    const stored = localStorage.getItem('ai_config');
    if (stored) {
      this.config = JSON.parse(stored);
      return this.config;
    }
    
    return null;
  }

  isConfigured(): boolean {
    return this.getConfig() !== null;
  }

  async sendMessage(message: string, userRole: string, context?: any): Promise<string> {
    const config = this.getConfig();
    
    if (!config) {
      throw new Error('AI not configured. Please set up your API key first.');
    }

    try {
      // Simulate AI response based on user role and context
      const response = await this.generateResponse(message, userRole, context);
      return response;
    } catch (error) {
      console.error('AI Service Error:', error);
      throw new Error('Failed to get AI response. Please check your API key and try again.');
    }
  }

  private async generateResponse(message: string, userRole: string, context?: any): Promise<string> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const responses = this.getRoleBasedResponses(userRole);
    const messageLower = message.toLowerCase();

    // Find matching response based on keywords
    for (const [keywords, response] of Object.entries(responses)) {
      if (keywords.split(',').some(keyword => messageLower.includes(keyword.trim()))) {
        return response;
      }
    }

    // Default responses by role
    const defaultResponses = {
      employee: "I can help you with leave requests, goal tracking, performance reviews, learning recommendations, and general HR questions. What specific task would you like assistance with?",
      manager: "I can assist with team management, performance reviews, leave approvals, goal setting, team analytics, and leadership insights. How can I help you manage your team more effectively?",
      hr: "I can help with recruitment, candidate screening, policy management, workforce analytics, compliance tracking, and organizational insights. What HR task would you like me to assist with?"
    };

    return defaultResponses[userRole as keyof typeof defaultResponses] || "I'm here to help! What can I assist you with today?";
  }

  private getRoleBasedResponses(userRole: string): Record<string, string> {
    const responses = {
      employee: {
        'leave,vacation,time off,holiday': "I can help you request time off! Based on your leave balance, you have 18 days of annual leave remaining. Would you like me to start a leave request form for specific dates?",
        'goal,objective,target,performance': "Looking at your current goals, you're at 75% completion overall. Your React Native Migration project is at 85% - great progress! Would you like to update the milestones or add a new goal?",
        'review,feedback,assessment': "Your performance summary shows strong results this quarter: 92% goal achievement rate, positive feedback from 3 team members, and completion of 2 major projects. Would you like me to generate a detailed self-assessment?",
        'schedule,calendar,meeting,team': "This week your team has: Monday - Sprint Planning (9 AM), Wednesday - Code Review (2 PM), Friday - Team Retrospective (3 PM). Sarah and Alex are available for collaboration sessions.",
        'learning,training,course,skill': "Based on your current role and goals, I recommend: 1) Advanced TypeScript (matches your React work), 2) System Design Fundamentals (career growth), 3) Leadership Skills (team collaboration). Which interests you most?",
        'salary,payroll,payslip,compensation': "Your latest payslip shows: Gross: $8,500, Net: $6,800, YTD Gross: $102,000. Your next pay date is January 5th. Would you like me to explain any deductions or generate a tax summary?"
      },
      manager: {
        'team,performance,overview': "Your team performance overview: Average performance score is 87%, 3 pending leave approvals, 2 team members ahead on quarterly goals. David Kim may need additional support on his DevOps certification goal.",
        'meeting,schedule,calendar': "I can help schedule your team meeting! Based on everyone's calendar, the best times this week are: Tuesday 10 AM, Wednesday 2 PM, or Thursday 11 AM. Should I send out calendar invites?",
        'report,analytics,summary': "Generating team report... Your team has completed 8 projects this quarter, with 89% on-time delivery. Key highlights: Sarah's React migration ahead of schedule, Alex's e-commerce platform launched successfully. 2 team members ready for promotion consideration.",
        'approval,leave,request': "You have 3 pending approvals: Sarah's annual leave (Dec 23-Jan 2), Alex's training budget request ($2,500), and Maria's remote work extension. Would you like to review these now?",
        'goal,objective,okr': "Team goal status: Q4 Product Launch (85% complete), Team Skill Development (60% complete), Customer Satisfaction (40% - needs attention). The customer satisfaction goal may need revised strategy.",
        'feedback,review,1on1': "Upcoming feedback sessions: Sarah (overdue), Alex (due this week), Maria (scheduled for Friday). I can help you prepare talking points or generate performance summaries for each team member."
      },
      hr: {
        'attrition,turnover,retention': "Current attrition analysis: 3.2% turnover rate (below industry average), highest in Engineering department. Key factors: career growth opportunities (40%), compensation (30%), work-life balance (20%). Recommend retention strategies for top performers.",
        'job,posting,recruitment,hiring': "I can generate a comprehensive job description! What role are you hiring for? I'll include responsibilities, requirements, skills, and compensation based on current market data and your company standards.",
        'analytics,workforce,metrics': "Workforce insights: 1,247 employees across 5 locations, 23 open positions, 156 applications this month. Diversity metrics improving: 45% female hires, 60% underrepresented groups. Training completion rate at 94%.",
        'policy,compliance,training': "Policy recommendations based on trends: 1) Hybrid work policy update needed (78% remote work requests), 2) Mental health benefits expansion, 3) Skills development budget increase (high demand for AI/ML training).",
        'candidate,interview,screening': "Current recruitment pipeline: 156 applications, 42 in screening, 18 interviews scheduled, 8 offers pending. Top candidates: Alex Johnson (92% match), Sarah Chen (88% match). Would you like me to prioritize any specific roles?",
        'employee,onboarding,lifecycle': "Employee lifecycle status: 8 new hires in onboarding, 55 in notice period, 1,184 active employees. Onboarding completion rate: 94%. Recent feedback suggests improving IT setup process (avg 3.2 days)."
      }
    };

    return responses[userRole as keyof typeof responses] || {};
  }

  async generateJobDescription(role: string, requirements: string[]): Promise<string> {
    if (!this.isConfigured()) {
      throw new Error('AI not configured');
    }

    await new Promise(resolve => setTimeout(resolve, 2000));

    return `
**${role}**

We are seeking a talented ${role} to join our dynamic team. This role offers an exciting opportunity to work with cutting-edge technologies and contribute to innovative projects.

**Key Responsibilities:**
• Design and develop scalable software solutions
• Collaborate with cross-functional teams to deliver high-quality products
• Participate in code reviews and maintain coding standards
• Contribute to technical documentation and best practices

**Requirements:**
${requirements.map(req => `• ${req}`).join('\n')}

**What We Offer:**
• Competitive salary and benefits package
• Flexible work arrangements and remote options
• Professional development opportunities
• Collaborative and inclusive work environment

Join us in building the future of technology!
    `.trim();
  }

  async analyzeResume(resumeText: string, jobRequirements: string[]): Promise<{
    matchScore: number;
    strengths: string[];
    gaps: string[];
    recommendation: string;
  }> {
    if (!this.isConfigured()) {
      throw new Error('AI not configured');
    }

    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simulate AI analysis
    const matchScore = Math.floor(Math.random() * 30) + 70; // 70-100%
    
    return {
      matchScore,
      strengths: [
        'Strong technical background in required technologies',
        'Relevant industry experience',
        'Good educational background',
        'Leadership experience demonstrated'
      ],
      gaps: [
        'Limited experience with cloud platforms',
        'Could benefit from more team leadership experience',
        'Certification in required technology stack would be beneficial'
      ],
      recommendation: matchScore >= 85 
        ? 'Strong candidate - recommend moving to interview stage'
        : matchScore >= 75 
        ? 'Good candidate - consider for phone screening'
        : 'Candidate needs further evaluation - may not be the best fit'
    };
  }

  async generatePerformanceInsights(employeeData: any): Promise<{
    overallAssessment: string;
    strengths: string[];
    improvementAreas: string[];
    recommendations: string[];
  }> {
    if (!this.isConfigured()) {
      throw new Error('AI not configured');
    }

    await new Promise(resolve => setTimeout(resolve, 1800));

    return {
      overallAssessment: "Strong performer with consistent delivery and positive team collaboration. Shows initiative in taking on challenging projects and mentoring junior team members.",
      strengths: [
        "Excellent technical skills and problem-solving ability",
        "Strong communication and collaboration with team members",
        "Proactive in identifying and addressing potential issues",
        "Demonstrates leadership potential in project management"
      ],
      improvementAreas: [
        "Could benefit from more strategic thinking in project planning",
        "Time management during peak workload periods",
        "Public speaking and presentation skills for stakeholder meetings"
      ],
      recommendations: [
        "Consider enrollment in leadership development program",
        "Assign mentorship role for junior developers",
        "Provide opportunities for cross-functional project leadership",
        "Recommend advanced system design training"
      ]
    };
  }
}

export const aiService = new AIService();