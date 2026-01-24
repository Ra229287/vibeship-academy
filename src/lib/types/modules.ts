export interface Module {
	id: string;
	number: number;
	title: string;
	shortTitle: string;
	description: string;
	duration: string;
	isOptional: boolean;
}

export interface ModuleProgress {
	moduleId: string;
	completed: boolean;
	progress: number; // 0-100
	startedAt?: string;
	completedAt?: string;
}

export const MODULES: Module[] = [
	{
		id: 'welcome',
		number: 1,
		title: 'Welcome & First Win',
		shortTitle: 'Welcome',
		description: 'Prove that vibe coding works and build confidence',
		duration: '5-10 min',
		isOptional: false
	},
	{
		id: 'cloud-setup',
		number: 2,
		title: 'Cloud Account Setup',
		shortTitle: 'Cloud Setup',
		description: 'Configure your cloud account for deployment',
		duration: '15-20 min',
		isOptional: false
	},
	{
		id: 'tools',
		number: 3,
		title: 'Choosing Your Tools',
		shortTitle: 'Tools',
		description: 'Understand the tool landscape and make informed choices',
		duration: '10-15 min',
		isOptional: false
	},
	{
		id: 'ide-config',
		number: 4,
		title: 'IDE Configuration',
		shortTitle: 'IDE Setup',
		description: 'Set up your AI-native development environment',
		duration: '20-25 min',
		isOptional: false
	},
	{
		id: 'terminal',
		number: 5,
		title: 'Terminal Fundamentals',
		shortTitle: 'Terminal',
		description: 'Master basic terminal operations',
		duration: '20-25 min',
		isOptional: false
	},
	{
		id: 'claude-code',
		number: 6,
		title: 'Claude Code Integration',
		shortTitle: 'Claude Code',
		description: 'Install and configure Claude Code CLI',
		duration: '25-30 min',
		isOptional: false
	},
	{
		id: 'prd',
		number: 7,
		title: 'Your First PRD',
		shortTitle: 'PRD Writing',
		description: 'Write a real PRD for your project idea',
		duration: '30-40 min',
		isOptional: false
	},
	{
		id: 'architecture',
		number: 8,
		title: 'Project Architecture',
		shortTitle: 'Architecture',
		description: 'Learn how to structure a project',
		duration: '25-30 min',
		isOptional: false
	},
	{
		id: 'deploy',
		number: 9,
		title: 'Build & Deploy',
		shortTitle: 'Deploy',
		description: 'Deploy your first live project',
		duration: '45-60 min',
		isOptional: false
	},
	{
		id: 'badge',
		number: 10,
		title: 'Earn Your Badge',
		shortTitle: 'Badge',
		description: 'Receive your Vibeship Academy certification',
		duration: '10 min',
		isOptional: false
	}
];

export const DEEP_DIVES: Module[] = [
	{
		id: 'clean-code',
		number: 11,
		title: 'Clean Code Principles',
		shortTitle: 'Clean Code',
		description: 'Internalize clean code practices',
		duration: '30-45 min',
		isOptional: true
	},
	{
		id: 'maintainable-code',
		number: 12,
		title: 'Maintainable Code',
		shortTitle: 'Maintainability',
		description: 'Write code that lasts',
		duration: '30-45 min',
		isOptional: true
	},
	{
		id: 'security',
		number: 13,
		title: 'Security Essentials',
		shortTitle: 'Security',
		description: 'Security basics for vibe coding',
		duration: '30-45 min',
		isOptional: true
	}
];
