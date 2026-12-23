CREATE TABLE `applications` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`neighborhood` text NOT NULL,
	`meals` text NOT NULL,
	`dinners` text NOT NULL,
	`interest` text NOT NULL,
	`reason` text NOT NULL,
	`availability` text DEFAULT '' NOT NULL,
	`cost_sharing` text NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `applications_email_unique` ON `applications` (`email`);