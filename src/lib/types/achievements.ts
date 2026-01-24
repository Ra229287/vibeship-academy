export interface Achievement {
	id: string;
	title: string;
	description: string;
	icon: string;
	category: 'module' | 'special' | 'ultimate';
}

export const ACHIEVEMENTS: Achievement[] = [
	// Module Badges
	{ id: 'cloud-pioneer', title: 'Cloud Pioneer', description: 'Complete Cloud Account Setup', icon: '☁️', category: 'module' },
	{ id: 'tool-master', title: 'Tool Master', description: 'Complete Choosing Your Tools', icon: '🔧', category: 'module' },
	{ id: 'ide-ready', title: 'IDE Ready', description: 'Complete IDE Configuration', icon: '💻', category: 'module' },
	{ id: 'terminal-tamer', title: 'Terminal Tamer', description: 'Complete Terminal Fundamentals', icon: '⌨️', category: 'module' },
	{ id: 'claude-connected', title: 'Claude Connected', description: 'Complete Claude Code Integration', icon: '🤖', category: 'module' },
	{ id: 'prd-author', title: 'PRD Author', description: 'Complete Your First PRD', icon: '📄', category: 'module' },
	{ id: 'architect', title: 'Architect', description: 'Complete Project Architecture', icon: '🏗️', category: 'module' },
	{ id: 'deployed', title: 'Deployed', description: 'Complete Build & Deploy', icon: '🚀', category: 'module' },

	// Special Achievements
	{ id: 'speed-learner', title: 'Speed Learner', description: 'Complete a module in one session', icon: '⚡', category: 'special' },
	{ id: 'perfectionist', title: 'Perfectionist', description: '100% on all quizzes', icon: '💯', category: 'special' },
	{ id: 'explorer', title: 'Explorer', description: 'Complete all deep-dives', icon: '🗺️', category: 'special' },
	{ id: 'security-minded', title: 'Security Minded', description: 'Scan code with Vibeship Scanner', icon: '🔒', category: 'special' },

	// Ultimate Badge
	{ id: 'vibe-coder-certified', title: 'Vibe Coder Certified', description: 'Complete entire Academy', icon: '🏆', category: 'ultimate' }
];

export function getAchievement(id: string): Achievement | undefined {
	return ACHIEVEMENTS.find(a => a.id === id);
}

export function getAchievementsByCategory(category: Achievement['category']): Achievement[] {
	return ACHIEVEMENTS.filter(a => a.category === category);
}
