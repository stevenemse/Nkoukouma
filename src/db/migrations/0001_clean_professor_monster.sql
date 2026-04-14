PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`phone` text,
	`address` text,
	`password_hash` text,
	`google_uid` text,
	`role` text DEFAULT 'client' NOT NULL,
	`created_at` integer
);
--> statement-breakpoint
INSERT INTO `__new_users`("id", "name", "email", "phone", "address", "password_hash", "google_uid", "role", "created_at") SELECT "id", "name", "email", "phone", "address", "password_hash", "google_uid", "role", "created_at" FROM `users`;--> statement-breakpoint
DROP TABLE `users`;--> statement-breakpoint
ALTER TABLE `__new_users` RENAME TO `users`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);