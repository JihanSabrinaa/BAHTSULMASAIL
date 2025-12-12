import { browser } from '$app/environment';
import { writable } from 'svelte/store';

// Helper function to read data from JSON files
export async function readData(file) {
	if (browser) {
		try {
			const response = await fetch(`/src/lib/data/${file}`);
			if (!response.ok) {
				throw new Error(`Failed to fetch ${file}`);
			}
			return await response.json();
		} catch (error) {
			console.error(`Error reading ${file}:`, error);
			return [];
		}
	}
	
	// Server-side implementation would go here
	// For now, we'll return empty arrays
	return [];
}

// Helper function to write data to JSON files (would be used in server-side functions)
export async function writeData(file, data) {
	// This is a placeholder for server-side implementation
	// In a real application, you would use file system operations
	console.log(`Writing to ${file}:`, data);
}

// Initialize stores with data from JSON files
export async function initializeStores() {
	const questions = await readData('questions.json');
	const answers = await readData('answers.json');
	const users = await readData('users.json');
	
	return {
		questions: writable(questions),
		answers: writable(answers),
		users: writable(users)
	};
}