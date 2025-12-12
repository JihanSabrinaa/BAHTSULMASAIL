import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';

// Categories for questions
export const categories = [
	{ id: 'ibadah', name: 'Ibadah', description: 'Masalah seputar ibadah dan ritual keagamaan' },
	{ id: 'muamalah', name: 'Muamalah', description: 'Masalah ekonomi, bisnis, dan transaksi' },
	{ id: 'keluarga', name: 'Keluarga', description: 'Masalah pernikahan, perceraian, dan keluarga' },
	{ id: 'waris', name: 'Waris', description: 'Masalah pembagian harta warisan' },
	{ id: 'akhlak', name: 'Akhlak', description: 'Masalah etika dan moral Islam' },
	{ id: 'fiqh', name: 'Fiqh', description: 'Masalah hukum Islam secara umum' },
	{ id: 'aqidah', name: 'Aqidah', description: 'Masalah keyakinan dan tauhid' },
	{ id: 'sirah', name: 'Sirah', description: 'Masalah sejarah dan biografi Nabi' },
	{ id: 'tafsir', name: 'Tafsir', description: 'Masalah interpretasi Al-Quran' },
	{ id: 'hadits', name: 'Hadits', description: 'Masalah hadits dan sunnah' }
];

// User roles
export const USER_ROLES = {
	GUEST: 'guest',
	USER: 'user',
	MODERATOR: 'moderator',
	ADMIN: 'admin'
};

// Current user store
export const currentUser = writable(null);

// Users store - now loaded from JSON
export const usersStore = writable([]);

// Authentication functions
export const login = (email, password) => {
	// Simple mock authentication - in real app, this would be API call
	usersStore.subscribe(users => {
		const user = users.find(u => u.email === email);
		if (user) {
			currentUser.set(user);
			if (browser) {
				localStorage.setItem('currentUser', JSON.stringify(user));
			}
			return user;
		}
		return null;
	})();
};

export const logout = () => {
	currentUser.set(null);
	if (browser) {
		localStorage.removeItem('currentUser');
	}
};

export const register = (userData) => {
	usersStore.update(users => {
		const newUser = {
			id: Math.max(...users.map(u => u.id)) + 1,
			...userData,
			role: USER_ROLES.USER,
			createdAt: new Date(),
			avatar: null
		};
		return [...users, newUser];
	});
};

// Initialize user from localStorage
if (browser) {
	const storedUser = localStorage.getItem('currentUser');
	if (storedUser) {
		currentUser.set(JSON.parse(storedUser));
	}
}

// Create writable stores - now loaded from JSON
export const questionsStore = writable([]);
export const answersStore = writable([]);

// Additional stores for new features
export const bookmarksStore = writable([]);
export const notificationsStore = writable([]);
export const searchQuery = writable('');
export const selectedCategory = writable('all');
export const sortBy = writable('newest'); // newest, popular, votes

// User preferences
export const userPreferences = writable({
	language: 'id',
	notifications: true,
	privacy: 'public'
});

// Notification store
export const addNotification = (notification) => {
	notificationsStore.update(notifications => [
		{
			id: Date.now(),
			...notification,
			createdAt: new Date(),
			read: false
		},
		...notifications
	]);
};

export const markNotificationAsRead = (id) => {
	notificationsStore.update(notifications =>
		notifications.map(n => n.id === id ? { ...n, read: true } : n)
	);
};

// Get notifications for current user
export const getUserNotifications = derived(
	[notificationsStore, currentUser],
	([$notificationsStore, $currentUser]) => {
		if (!$currentUser) return [];
		return $notificationsStore.filter(n => n.userId === $currentUser.id);
	}
);

// Counter for generating unique IDs
let questionIdCounter = 3; // Start from 3 since we have 2 initial questions
let answerIdCounter = 4; // Start from 4 since we have 3 initial answers

// Helper functions to manage questions
export const addQuestion = (title, description, author, authorId, category, tags) => {
	const newQuestion = {
		id: Date.now(),
		title,
		description,
		author,
		authorId,
		createdAt: new Date(),
		summary: description.length > 100 ? description.substring(0, 100) + '...' : description,
		category: category || 'fiqh',
		tags: tags || [],
		status: 'open',
		views: 0,
		votes: 0,
		bookmarks: [],
		bestAnswerId: null
	};
	
	questionsStore.update(questions => [...questions, newQuestion]);
	
	// Add notification for new question (to all users except the author)
	usersStore.subscribe(users => {
		users.forEach(user => {
			if (user.id !== authorId) {
				addNotification({
					type: 'new_question',
					title: 'Pertanyaan Baru',
					message: `${author} mengajukan pertanyaan baru: "${title}"`,
					userId: user.id,
					link: `/${newQuestion.id}`
				});
			}
		});
	})();
	
	return newQuestion.id;
};

export const getQuestionById = (id, questions) => {
	return questions.find(q => q.id === parseInt(id));
};

// Helper functions to manage answers
export const addAnswer = (questionId, content, author, authorId) => {
	const newAnswer = {
		id: Date.now() + Math.random(),
		questionId: parseInt(questionId),
		content,
		author,
		authorId,
		createdAt: new Date(),
		votes: 0,
		comments: [],
		status: 'approved',
		isBest: false
	};
	
	answersStore.update(answers => [...answers, newAnswer]);
	
	// Add notification to question author
	questionsStore.subscribe(questions => {
		const question = questions.find(q => q.id === parseInt(questionId));
		if (question && question.authorId !== authorId) {
			addNotification({
				type: 'answer',
				title: 'Jawaban Baru',
				message: `${author} menjawab pertanyaan "${question.title}"`,
				userId: question.authorId,
				link: `/${questionId}`
			});
		}
	})();
	
	return newAnswer.id;
};

export const getAnswersByQuestionId = (questionId, answers) => {
	return answers.filter(a => a.questionId === parseInt(questionId));
};

// Voting functions
export const voteAnswer = (answerId, userId, voteType) => {
	answersStore.update(answers => 
		answers.map(answer => {
			if (answer.id === answerId) {
				return {
					...answer,
					votes: voteType === 'up' ? answer.votes + 1 : answer.votes - 1
				};
			}
			return answer;
		})
	);
};

export const voteQuestion = (questionId, userId, voteType) => {
	questionsStore.update(questions => 
		questions.map(question => {
			if (question.id === questionId) {
				return {
					...question,
					votes: voteType === 'up' ? question.votes + 1 : question.votes - 1
				};
			}
			return question;
		})
	);
};

// Bookmark functions
export const toggleBookmark = (questionId, userId) => {
	bookmarksStore.update(bookmarks => {
		const existing = bookmarks.find(b => b.questionId === questionId && b.userId === userId);
		if (existing) {
			return bookmarks.filter(b => !(b.questionId === questionId && b.userId === userId));
		} else {
			return [...bookmarks, { questionId, userId, createdAt: new Date() }];
		}
	});
};

export const getUserBookmarks = (userId, bookmarks, questions) => {
	const userBookmarkIds = bookmarks.filter(b => b.userId === userId).map(b => b.questionId);
	return questions.filter(q => userBookmarkIds.includes(q.id));
};

// Search and filter functions
export const searchQuestions = (questions, query, category, sortBy) => {
	let filtered = questions;
	
	// Filter by search query
	if (query) {
		filtered = filtered.filter(q => 
			q.title.toLowerCase().includes(query.toLowerCase()) ||
			q.description.toLowerCase().includes(query.toLowerCase()) ||
			q.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
		);
	}
	
	// Filter by category
	if (category && category !== 'all') {
		filtered = filtered.filter(q => q.category === category);
	}
	
	// Sort results
	switch (sortBy) {
		case 'popular':
			filtered.sort((a, b) => b.views - a.views);
			break;
		case 'votes':
			filtered.sort((a, b) => b.votes - a.votes);
			break;
		case 'newest':
		default:
			filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
			break;
	}
	
	return filtered;
};

// Mark best answer
export const markBestAnswer = (questionId, answerId, userId) => {
	// First check if user is question author or has moderator/admin role
	currentUser.subscribe(user => {
		questionsStore.subscribe(questions => {
			const question = questions.find(q => q.id === questionId);
			if (question && (question.authorId === userId || ['admin', 'moderator'].includes(user?.role))) {
				// Update question with best answer
				questionsStore.update(qs => 
					qs.map(q => q.id === questionId ? { ...q, bestAnswerId: answerId } : q)
				);
				
				// Update answers to mark the best one
				answersStore.update(answers => 
					answers.map(a => ({
						...a,
						isBest: a.questionId === questionId ? a.id === answerId : a.isBest
					}))
				);
				
				// Add notification to answer author
				answersStore.subscribe(allAnswers => {
					const answer = allAnswers.find(a => a.id === answerId);
					if (answer && answer.authorId !== userId) {
						addNotification({
							type: 'best_answer',
							title: 'Jawaban Terbaik',
							message: `Jawaban Anda untuk pertanyaan "${question.title}" ditandai sebagai jawaban terbaik`,
							userId: answer.authorId,
							link: `/${questionId}`
						});
					}
				})();
			}
		})()
	})()
};

// Increment question views
export const incrementQuestionViews = (questionId) => {
	questionsStore.update(questions => 
		questions.map(q => 
			q.id === questionId ? { ...q, views: q.views + 1 } : q
		)
	);
};

// Derived store to get questions with answer counts
export const questionsWithCounts = writable([]);

// Update questions with answer counts whenever stores change
questionsStore.subscribe(questions => {
	answersStore.subscribe(answers => {
		const questionsWithAnswerCounts = questions.map(question => ({
			...question,
			answerCount: answers.filter(answer => answer.questionId === question.id).length
		}));
		questionsWithCounts.set(questionsWithAnswerCounts);
	});;
});