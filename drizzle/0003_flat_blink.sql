CREATE TABLE `directory_submissions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`listing_name` text NOT NULL,
	`kind` text NOT NULL,
	`category` text NOT NULL,
	`location` text NOT NULL,
	`url` text DEFAULT '' NOT NULL,
	`focus` text NOT NULL,
	`notes` text DEFAULT '' NOT NULL,
	`status` text DEFAULT 'community-suggested' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE `event_submissions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`title` text NOT NULL,
	`host` text NOT NULL,
	`format` text NOT NULL,
	`starts_at` text DEFAULT '' NOT NULL,
	`location` text NOT NULL,
	`url` text DEFAULT '' NOT NULL,
	`details` text NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
