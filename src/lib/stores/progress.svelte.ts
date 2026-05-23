``` 
import { browser } from '$app/environment';
import type { ModuleProgress } from '$lib/types/modules';

const STORAGE_KEY = 'vibeship-academy-progress';

interface ProgressState {
	modules: Map<string, ModuleProgress>;
	xp: number;
	level: number;
	achievements: string[];
	assessmentComplete: boolean;
	assessmentAnswers: {
		motivation?: string;
		experience?: string;
		goal?: string;
	};
}

interface StoredState {
	modules: Record<string, ModuleProgress>;
	xp: number;
	level: number;
	achievements: string[];
	assessmentComplete: boolean;
	assessmentAnswers: {
		motivation?: string;
		experience?: string;
		goal?: string;
	};
}

// XP rewards
export const XP_REWARDS = {
	completeSection: 25,
	passQuiz: 50,
	completeChallenge: 40,
	completeModule: 100,
	deployProject: 250,
	completeAcademy: 500
} as const;

// Level thresholds
export const LEVELS = [
	{ level: 1, title: 'Observer', minXp: 0 },
	{ level: 2, title: 'Explorer', minXp: 250 },
	{ level: 3, title: 'Builder', minXp: 750 },
	{ level: 4, title: 'Creator', minXp: 1500 },
	{ level: 5, title: 'Vibe Coder', minXp: 2250 }
] as const;

function loadFromStorage(): ProgressState {
	if (!browser) {
		return createInitialState();
	}

	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored) {
			const parsed: StoredState = JSON.parse(stored);
			return {
				...parsed,
				modules: new Map(Object.entries(parsed.modules))
			};
		}
	} catch (e) {
		console.error('Failed to load progress from localStorage:', e);
	}

	return createInitialState();
}

function createInitialState(): ProgressState {
	return {
		modules: new Map(),
		xp: 0,
		level: 1,
		achievements: [],
		assessmentComplete: false,
		assessmentAnswers: {}
	};
}

function saveToStorage(state: ProgressState): void {
	if (!browser) return;

	try {
		const toStore: StoredState = {
			...state,
			modules: Object.fromEntries(state.modules)
		};
		localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
	} catch (e) {
		console.error('Failed to save progress to localStorage:', e);
	}
}

function calculateLevel(xp: number): number {
	for (let i = LEVELS.length - 1; i >= 0; i--) {
		if (xp >= LEVELS[i].minXp) {
			return LEVELS[i].level;
		}
	}
	return 1;
}

function createProgressStore() {
	let state = $state<ProgressState>(loadFromStorage());

	return {
		get modules() {
			return state.modules;
		},

		get xp() {
			return state.xp;
		},

		get level() {
			return state.level;
		},

		get levelInfo() {
			return LEVELS.find(l => l.level === state.level) ?? LEVELS[0];
		},

		get nextLevelInfo() {
			return LEVELS.find(l => l.level === state.level + 1);
		},

		get xpToNextLevel() {
			const next = LEVELS.find(l => l.level === state.level + 1);
			return next ? next.minXp - state.xp : 0;
		},

		get achievements() {
			return state.achievements;
		},

		get assessmentComplete() {
			return state.assessmentComplete;
		},

		get assessmentAnswers() {
			return state.assessmentAnswers;
		},

		get totalCompletedModules() {
			return Array.from(state.modules.values()).filter(m => m.completed).length;
		},

		getModuleProgress(moduleId: string): ModuleProgress | undefined {
			return state.modules.get(moduleId);
		},

		isModuleCompleted(moduleId: string): boolean {
			return state.modules.get(moduleId)?.completed ?? false;
		},

		startModule(moduleId: string): void {
			const existing = state.modules.get(moduleId);
			if (!existing) {
				state.modules.set(moduleId, {
					moduleId,
					completed: false,
					progress: 0,
					startedAt: new Date().toISOString()
				});
				saveToStorage(state);
			}
		},

		updateModuleProgress(moduleId: string, progress: number): void {
			const existing = state.modules.get(moduleId);
			if (existing) {
				state.modules.set(moduleId, {
					...existing,
					progress: Math.min(100, Math.max(0, progress))
				});
			} else {
				state.modules.set(moduleId, {
					moduleId,
					completed: false,
					progress: Math.min(100, Math.max(0, progress)),
					startedAt: new Date().toISOString()
				});
			}
			saveToStorage(state);
		},

		completeModule(moduleId: string): void {
			const existing = state.modules.get(moduleId);
			state.modules.set(moduleId, {
				moduleId,
				completed: true,
				progress: 100,
				startedAt: existing?.startedAt ?? new Date().toISOString(),
				completedAt: new Date().toISOString()
			});
			this.addXp(XP_REWARDS.completeModule);
			saveToStorage(state);
		},

		completeSection(moduleId: string, sectionId: string): void {
			const key = `${moduleId}:${sectionId}`;
			if (!state.achievements.includes(key)) {
				state.achievements = [...state.achievements, key];
				this.addXp(XP_REWARDS.completeSection);
			}
		},

		addXp(amount: number): void {
			state.xp += amount;
			state.level = calculateLevel(state.xp);
			saveToStorage(state);
		},

		unlockAchievement(achievementId: string): boolean {
			if (!state.achievements.includes(achievementId)) {
				state.achievements = [...state.achievements, achievementId];
				saveToStorage(state);
				return true;
			}
			return false;
		},

		hasAchievement(achievementId: string): boolean {
			return state.achievements.includes(achievementId);
		},

		completeAssessment(answers: { motivation: string; experience: string; goal: string }): void {
			state.assessmentComplete = true;
			state.assessmentAnswers = answers;
			saveToStorage(state);
		},

		reset(): void {
			state = createInitialState();
			if (browser) {
				localStorage.removeItem(STORAGE_KEY);
			}
		}
	};
}

export const progressStore = createProgressStore();
```